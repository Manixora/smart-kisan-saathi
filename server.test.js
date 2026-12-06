const { describe, it, after } = require("node:test");
const assert = require("node:assert/strict");
const { generateKeyPairSync, sign } = require("node:crypto");
const { server, normalizeCropHealth } = require("../server.js");

const { privateKey: neonTestPrivateKey, publicKey: neonTestPublicKey } = generateKeyPairSync("ed25519");
const neonTestJwk = {
    ...neonTestPublicKey.export({ format: "jwk" }),
    alg: "EdDSA",
    kid: "test-neon-key",
    use: "sig"
};

function makeNeonToken(claims = {}) {
    const header = Buffer.from(JSON.stringify({ alg: "EdDSA", kid: "test-neon-key", typ: "JWT" })).toString("base64url");
    const payload = Buffer.from(JSON.stringify({
        sub: "test-user",
        role: "authenticated",
        iat: Math.floor(Date.now() / 1000),
        exp: Math.floor(Date.now() / 1000) + 300,
        ...claims
    })).toString("base64url");
    const signingInput = `${header}.${payload}`;
    const signature = sign(null, Buffer.from(signingInput), neonTestPrivateKey).toString("base64url");
    return `${signingInput}.${signature}`;
}

const testUserToken = makeNeonToken();

function mockedNeonJwksResponse(url) {
    if (!new URL(url).pathname.endsWith("/.well-known/jwks.json")) return null;
    return new Response(JSON.stringify({ keys: [neonTestJwk] }), {
        status: 200,
        headers: { "Content-Type": "application/json" }
    });
}

describe("normalizeCropHealth", () => {
    it("returns null when result is missing", () => {
        assert.equal(normalizeCropHealth({}), null);
    });

    it("detects non-plant images", () => {
        const out = normalizeCropHealth({ result: { is_plant: { binary: false } } });
        assert.deepEqual(out, { notPlant: true });
    });

    it("handles empty disease suggestions", () => {
        const out = normalizeCropHealth({ result: { is_plant: { binary: true }, disease: { suggestions: [] } } });
        assert.deepEqual(out, { notPlant: false, empty: true });
    });

    it("normalizes healthy and diseased responses", () => {
        const healthy = normalizeCropHealth({
            result: { disease: { suggestions: [{ name: "Healthy plant", probability: 0.92 }] } }
        });
        assert.equal(healthy.healthy, true);

        const sick = normalizeCropHealth({
            result: {
                crop: { suggestions: [{ name: "Wheat", probability: 0.95 }] },
                disease: {
                    suggestions: [{
                        name: "Yellow Rust",
                        scientific_name: "Puccinia striiformis",
                        probability: 0.88,
                        details: {
                            description: "Fungal rust disease",
                            treatment: { biological: ["Neem extract"], chemical: ["Propiconazole"] }
                        }
                    }]
                }
            }
        });
        assert.equal(sick.healthy, false);
        assert.equal(sick.cropDetected.name, "Wheat");
        assert.equal(sick.disease.name, "Yellow Rust");
        assert.deepEqual(sick.disease.organic, ["Neem extract"]);
    });
});

describe("HTTP server endpoints", () => {
    let baseUrl;
    const originalNeonAuthUrl = process.env.NEON_AUTH_URL;
    const originalTrustProxy = process.env.TRUST_PROXY;

    it("starts on an ephemeral port and serves static files + API status codes", async () => {
        process.env.NEON_AUTH_URL = "https://test-project.neonauth.us-east-2.aws.neon.tech/neondb/auth";
        process.env.TRUST_PROXY = "1";
        await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
        baseUrl = `http://127.0.0.1:${server.address().port}`;

        const home = await fetch(`${baseUrl}/`, { headers: { "x-forwarded-proto": "https" } });
        assert.equal(home.status, 200);
        assert.equal(home.headers.get("strict-transport-security"), "max-age=31536000");
        const contentSecurityPolicy = home.headers.get("content-security-policy");
        assert.match(contentSecurityPolicy, /default-src 'self'/);
        assert.match(contentSecurityPolicy, /script-src 'self' https:\/\/esm\.sh/);
        assert.match(contentSecurityPolicy, /object-src 'none'/);
        assert.doesNotMatch(contentSecurityPolicy, /script-src[^;]*'unsafe-inline'/);

        const toolsJs = await fetch(`${baseUrl}/js/kisan-tools.js`);
        assert.equal(toolsJs.status, 200);

        const iconSvg = await fetch(`${baseUrl}/icon.svg`);
        assert.equal(iconSvg.status, 200);
        assert.equal(iconSvg.headers.get("content-type"), "image/svg+xml");

        const loginImage = await fetch(`${baseUrl}/login-field.png`);
        assert.equal(loginImage.status, 200);
        assert.equal(loginImage.headers.get("content-type"), "image/png");

        const neonConfig = await fetch(`${baseUrl}/neon-config.js`);
        assert.equal(neonConfig.status, 200);
        const authPageScript = await fetch(`${baseUrl}/auth-page.js`);
        assert.equal(authPageScript.status, 200);
        assert.match(authPageScript.headers.get("content-type"), /javascript/);
        const authDesign = await fetch(`${baseUrl}/auth-design.css`);
        assert.equal(authDesign.status, 200);
        assert.match(authDesign.headers.get("content-type"), /text\/css/);

        const pageFiles = ["index.html", "login.html", "signup.html"];
        for (const page of pageFiles) {
            const response = await fetch(`${baseUrl}/${page}`);
            assert.equal(response.status, 200, `${page} should be served`);
            assert.match(response.headers.get("content-type"), /text\/html/);
        }

        const homeMarkup = await home.text();
        for (const section of [
            "dashboard-section", "finance-section", "crops-section", "weather-section",
            "mandi-section", "doctor-section", "schemes-section", "ai-section",
            "reminders-section", "profit-section", "tools-section", "profile-section", "settings-section"
        ]) {
            assert.match(homeMarkup, new RegExp(`id="${section}"`), `${section} should be in index.html`);
        }
        assert.match(homeMarkup, /id="sidebarToggle"/);
        assert.match(homeMarkup, /id="mainSidebar"/);
        const loginPage = await (await fetch(`${baseUrl}/login.html`)).text();
        const signupPage = await (await fetch(`${baseUrl}/signup.html`)).text();
        assert.match(loginPage, /data-auth-mode="login"/);
        assert.match(loginPage, /id="authForm"/);
        assert.match(loginPage, /class="auth-shell auth-design"/);
        assert.match(loginPage, /href="auth-design\.css"/);
        assert.match(loginPage, /src="logo\.png"/);
        assert.match(signupPage, /data-auth-mode="signup"/);
        assert.match(signupPage, /id="authForm"/);
        assert.match(signupPage, /class="auth-shell auth-design"/);
        for (const control of ["authEmailInput", "authPasswordInput", "authSubmit", "authGoogleSignIn", "guestContinue"]) {
            assert.match(loginPage, new RegExp(`id="${control}"`), `${control} should remain on the login page`);
            assert.match(signupPage, new RegExp(`id="${control}"`), `${control} should remain on the signup page`);
        }

        const methodNotAllowed = await fetch(`${baseUrl}/api/ai-chat`);
        assert.equal(methodNotAllowed.status, 405);

        for (const origin of ["http://localhost:5500", "http://127.0.0.1:5500"]) {
            const preflight = await fetch(`${baseUrl}/api/ai-chat`, {
                method: "OPTIONS",
                headers: { Origin: origin, "Access-Control-Request-Method": "POST" }
            });
            assert.equal(preflight.status, 204);
            assert.equal(preflight.headers.get("access-control-allow-origin"), origin);
        }

        const unauthorized = await fetch(`${baseUrl}/api/ai-chat`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ query: "unauthenticated request" })
        });
        assert.equal(unauthorized.status, 401);

        const originalFetch = global.fetch;
        delete process.env.NEON_AUTH_URL;
        const unconfiguredAuth = await originalFetch(`${baseUrl}/api/ai-chat`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${testUserToken}`
            },
            body: JSON.stringify({ query: "unconfigured auth" })
        });
        assert.equal(unconfiguredAuth.status, 503);
        process.env.NEON_AUTH_URL = "https://test-project.neonauth.us-east-2.aws.neon.tech/neondb/auth";

        const invalidSession = await originalFetch(`${baseUrl}/api/ai-chat`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer invalid-user-token"
            },
            body: JSON.stringify({ query: "invalid session" })
        });
        assert.equal(invalidSession.status, 401);

        global.fetch = async (url) => {
            const jwks = mockedNeonJwksResponse(url);
            assert.ok(jwks, "expected the Neon JWKS request");
            return jwks;
        };
        try {
            const expiredSession = await originalFetch(`${baseUrl}/api/ai-chat`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${makeNeonToken({ exp: Math.floor(Date.now() / 1000) - 60 })}`
                },
                body: JSON.stringify({ query: "expired session" })
            });
            assert.equal(expiredSession.status, 401);
        } finally {
            global.fetch = originalFetch;
        }

        global.fetch = async (url) => {
            const jwks = mockedNeonJwksResponse(url);
            assert.ok(jwks, "expected the Neon JWKS request");
            return jwks;
        };
        try {
            const unverifiedSession = await originalFetch(`${baseUrl}/api/ai-chat`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${makeNeonToken({ role: "anon" })}`
                },
                body: JSON.stringify({ query: "unverified session" })
            });
            assert.equal(unverifiedSession.status, 401);
        } finally {
            global.fetch = originalFetch;
        }

        const createGuestTrial = (feature, visitorId) => originalFetch(`${baseUrl}/api/guest-trial`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ feature, visitorId })
        });
        const guestAiTrialResponse = await createGuestTrial("ai");
        assert.equal(guestAiTrialResponse.status, 200);
        const guestAiTrial = await guestAiTrialResponse.json();
        assert.equal(guestAiTrial.feature, "ai");
        assert.ok(guestAiTrial.expiresAt > Date.now());
        assert.ok(guestAiTrial.expiresAt <= Date.now() + 10 * 60 * 1000);

        const changedVisitorAiTrial = await (await createGuestTrial("ai", "b".repeat(64))).json();
        assert.equal(changedVisitorAiTrial.token, guestAiTrial.token);
        assert.equal(changedVisitorAiTrial.expiresAt, guestAiTrial.expiresAt);

        const guestMandiTrialResponse = await createGuestTrial("mandi", "a".repeat(64));
        assert.equal(guestMandiTrialResponse.status, 200);
        const guestMandiTrial = await guestMandiTrialResponse.json();
        assert.notEqual(guestMandiTrial.token, guestAiTrial.token);

        const wrongFeatureToken = await originalFetch(`${baseUrl}/api/mandi-rates`, {
            headers: { Authorization: `Bearer ${guestAiTrial.token}` }
        });
        assert.equal(wrongFeatureToken.status, 401);
        assert.equal((await wrongFeatureToken.json()).code, "GUEST_TRIAL_INVALID");

        const invalidGuestTrial = await originalFetch(`${baseUrl}/api/guest-trial`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ feature: "unknown" })
        });
        assert.equal(invalidGuestTrial.status, 400);

        const originalGroqKey = process.env.GROQ_API_KEY;
        const originalGroqModel = process.env.GROQ_MODEL;
        process.env.GROQ_API_KEY = "test-groq-key";
        process.env.GROQ_MODEL = "test-model";
        global.fetch = async (url, options) => {
            const authResponse = mockedNeonJwksResponse(url);
            if (authResponse) return authResponse;
            assert.equal(url, "https://api.groq.com/openai/v1/chat/completions");
            assert.equal(options.headers.Authorization, "Bearer test-groq-key");
            const body = JSON.parse(options.body);
            assert.equal(body.model, "test-model");
            assert.equal(body.messages[0].role, "user");
            assert.match(body.messages[0].content, /What should I plant\?/);
            return new Response(JSON.stringify({
                choices: [{ message: { content: "Check your local season and soil." } }]
            }), { status: 200, headers: { "Content-Type": "application/json" } });
        };
        try {
            const groqResponse = await originalFetch(`${baseUrl}/api/ai-chat`, {
                method: "POST",
                headers: { "Content-Type": "application/json", Authorization: `Bearer ${testUserToken}` },
                body: JSON.stringify({ query: "What should I plant?" })
            });
            assert.equal(groqResponse.status, 200);
            assert.deepEqual(await groqResponse.json(), { text: "Check your local season and soil." });

            const guestGroqResponse = await originalFetch(`${baseUrl}/api/ai-chat`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${guestAiTrial.token}`
                },
                body: JSON.stringify({ query: "What should I plant?" })
            });
            assert.equal(guestGroqResponse.status, 200);
            assert.deepEqual(await guestGroqResponse.json(), { text: "Check your local season and soil." });
        } finally {
            global.fetch = originalFetch;
            if (originalGroqKey === undefined) delete process.env.GROQ_API_KEY;
            else process.env.GROQ_API_KEY = originalGroqKey;
            if (originalGroqModel === undefined) delete process.env.GROQ_MODEL;
            else process.env.GROQ_MODEL = originalGroqModel;
        }

        const originalDataGovKey = process.env.DATA_GOV_IN_API_KEY;
        process.env.DATA_GOV_IN_API_KEY = "test-data-gov-key";
        global.fetch = async url => {
            const upstreamUrl = new URL(url);
            assert.equal(upstreamUrl.hostname, "api.data.gov.in");
            assert.equal(upstreamUrl.searchParams.get("api-key"), "test-data-gov-key");
            return new Response(JSON.stringify({
                total: 1,
                records: [{
                    commodity: "Wheat",
                    market: "Test Mandi",
                    district: "Test District",
                    state: "Bihar",
                    arrival_date: "2026-12-04",
                    min_price: "2000",
                    max_price: "2200",
                    modal_price: "2100"
                }]
            }), { status: 200, headers: { "Content-Type": "application/json" } });
        };
        try {
            const guestMandiResponse = await originalFetch(`${baseUrl}/api/mandi-rates`, {
                headers: { Authorization: `Bearer ${guestMandiTrial.token}` }
            });
            assert.equal(guestMandiResponse.status, 200);
            const guestMandiData = await guestMandiResponse.json();
            assert.equal(guestMandiData.records.length, 1);
            assert.equal(guestMandiData.records[0].market, "Test Mandi");
        } finally {
            global.fetch = originalFetch;
            if (originalDataGovKey === undefined) delete process.env.DATA_GOV_IN_API_KEY;
            else process.env.DATA_GOV_IN_API_KEY = originalDataGovKey;
        }

        const originalDateNow = Date.now;
        Date.now = () => originalDateNow() + 11 * 60 * 1000;
        try {
            const expiredTrial = await createGuestTrial("ai");
            assert.equal(expiredTrial.status, 401);
            assert.equal((await expiredTrial.json()).code, "GUEST_TRIAL_EXPIRED");

            const expiredGuestRequest = await originalFetch(`${baseUrl}/api/ai-chat`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${guestAiTrial.token}`
                },
                body: JSON.stringify({ query: "Can I still use the preview?" })
            });
            assert.equal(expiredGuestRequest.status, 401);
            assert.equal((await expiredGuestRequest.json()).code, "GUEST_TRIAL_EXPIRED");
        } finally {
            Date.now = originalDateNow;
        }

        const originalGroqVisionModel = process.env.GROQ_VISION_MODEL;
        const originalVisionGroqKey = process.env.GROQ_API_KEY;
        process.env.GROQ_API_KEY = "test-groq-key";
        process.env.GROQ_VISION_MODEL = "test-vision-model";
        global.fetch = async (url, options) => {
            const authResponse = mockedNeonJwksResponse(url);
            if (authResponse) return authResponse;
            assert.equal(url, "https://api.groq.com/openai/v1/chat/completions");
            assert.equal(options.headers.Authorization, "Bearer test-groq-key");
            const body = JSON.parse(options.body);
            assert.equal(body.model, "test-vision-model");
            assert.equal(body.max_completion_tokens, 2048);
            assert.equal(body.messages[0].content[0].text.includes("What is wrong with these leaves?"), true);
            assert.equal(
                body.messages[0].content[1].image_url.url,
                "data:image/jpeg;base64,dGVzdA=="
            );
            return new Response(JSON.stringify({
                choices: [{ message: { content: "The image shows possible leaf damage." } }]
            }), { status: 200, headers: { "Content-Type": "application/json" } });
        };
        try {
            const visionResponse = await originalFetch(`${baseUrl}/api/ai-chat`, {
                method: "POST",
                headers: { "Content-Type": "application/json", Authorization: `Bearer ${testUserToken}` },
                body: JSON.stringify({
                    query: "What is wrong with these leaves?",
                    image: "dGVzdA=="
                })
            });
            assert.equal(visionResponse.status, 200);
            assert.deepEqual(await visionResponse.json(), { text: "The image shows possible leaf damage." });

            const invalidImageResponse = await originalFetch(`${baseUrl}/api/ai-chat`, {
                method: "POST",
                headers: { "Content-Type": "application/json", Authorization: `Bearer ${testUserToken}` },
                body: JSON.stringify({ query: "Check this", image: "bad" })
            });
            assert.equal(invalidImageResponse.status, 400);
        } finally {
            global.fetch = originalFetch;
            if (originalVisionGroqKey === undefined) delete process.env.GROQ_API_KEY;
            else process.env.GROQ_API_KEY = originalVisionGroqKey;
            if (originalGroqVisionModel === undefined) delete process.env.GROQ_VISION_MODEL;
            else process.env.GROQ_VISION_MODEL = originalGroqVisionModel;
        }

        const originalPlantIdKey = process.env.PLANT_ID_API_KEY;
        process.env.PLANT_ID_API_KEY = "test-plant-id-key";
        global.fetch = async (url, options) => {
            const authResponse = mockedNeonJwksResponse(url);
            if (authResponse) return authResponse;
            assert.equal(new URL(url).hostname, "plant.id");
            assert.equal(options.headers["Api-Key"], "test-plant-id-key");
            return new Response(JSON.stringify({ message: "Unauthorized" }), {
                status: 401,
                headers: { "Content-Type": "application/json" }
            });
        };
        try {
            const plantResponse = await originalFetch(`${baseUrl}/api/plant-health`, {
                method: "POST",
                headers: { "Content-Type": "application/json", Authorization: `Bearer ${testUserToken}` },
                body: JSON.stringify({ images: ["dGVzdA=="] })
            });
            assert.equal(plantResponse.status, 503);
            assert.deepEqual(await plantResponse.json(), {
                message: "Plant.id rejected its configured API key. Check PLANT_ID_API_KEY on the server."
            });
        } finally {
            global.fetch = originalFetch;
            if (originalPlantIdKey === undefined) delete process.env.PLANT_ID_API_KEY;
            else process.env.PLANT_ID_API_KEY = originalPlantIdKey;
        }

        const originalInsectKey = process.env.INSECT_API_KEY;
        process.env.INSECT_API_KEY = "test-insect-key";
        global.fetch = async (url, options) => {
            const authResponse = mockedNeonJwksResponse(url);
            if (authResponse) return authResponse;
            const upstreamUrl = new URL(url);
            assert.equal(upstreamUrl.href.startsWith("https://insect.kindwise.com/api/v1/identification?"), true);
            assert.equal(upstreamUrl.searchParams.get("language"), "hi");
            assert.equal(options.headers["Api-Key"], "test-insect-key");
            assert.deepEqual(JSON.parse(options.body), { images: ["dGVzdA=="], similar_images: false });
            return new Response(JSON.stringify({
                result: {
                    is_insect: { binary: true },
                    classification: { suggestions: [{ name: "Ladybird", probability: 0.9 }] }
                }
            }), { status: 201, headers: { "Content-Type": "application/json" } });
        };
        try {
            const insectResponse = await originalFetch(`${baseUrl}/api/insect-identification`, {
                method: "POST",
                headers: { "Content-Type": "application/json", Authorization: `Bearer ${testUserToken}` },
                body: JSON.stringify({ image: "dGVzdA==", lang: "hi" })
            });
            assert.equal(insectResponse.status, 201);
            assert.equal((await insectResponse.json()).result.is_insect.binary, true);

            const invalidInsectResponse = await originalFetch(`${baseUrl}/api/insect-identification`, {
                method: "POST",
                headers: { "Content-Type": "application/json", Authorization: `Bearer ${testUserToken}` },
                body: JSON.stringify({ image: "bad" })
            });
            assert.equal(invalidInsectResponse.status, 400);
        } finally {
            global.fetch = originalFetch;
            if (originalInsectKey === undefined) delete process.env.INSECT_API_KEY;
            else process.env.INSECT_API_KEY = originalInsectKey;
        }

        const originalCropHealthKey = process.env.CROP_HEALTH_API_KEY;
        process.env.CROP_HEALTH_API_KEY = "test-crop-health-key";
        global.fetch = async (url, options) => {
            const authResponse = mockedNeonJwksResponse(url);
            if (authResponse) return authResponse;
            assert.equal(new URL(url).origin, "https://crop.kindwise.com");
            assert.equal(new URL(url).pathname, "/api/v1/identification");
            assert.equal(options.headers["Api-Key"], "test-crop-health-key");
            assert.deepEqual(JSON.parse(options.body), { images: ["dGVzdA=="] });
            return new Response(JSON.stringify({
                result: {
                    is_plant: { binary: true },
                    disease: { suggestions: [{ name: "Healthy plant", probability: 0.95 }] }
                }
            }), { status: 200, headers: { "Content-Type": "application/json" } });
        };
        try {
            const cropHealthResponse = await originalFetch(`${baseUrl}/api/crop-doctor`, {
                method: "POST",
                headers: { "Content-Type": "application/json", Authorization: `Bearer ${testUserToken}` },
                body: JSON.stringify({ image: "dGVzdA==", lang: "en" })
            });
            assert.equal(cropHealthResponse.status, 200);
            assert.equal((await cropHealthResponse.json()).healthy, true);
        } finally {
            global.fetch = originalFetch;
            if (originalCropHealthKey === undefined) delete process.env.CROP_HEALTH_API_KEY;
            else process.env.CROP_HEALTH_API_KEY = originalCropHealthKey;
        }

        const invalidRange = await fetch(`${baseUrl}/splash-intro.mp4`, {
            headers: { Range: "bytes=500-100" }
        });
        assert.ok([404, 416].includes(invalidRange.status));

        const authMethodNotAllowed = await fetch(`${baseUrl}/api/auth/get-session`, { method: "HEAD" });
        assert.equal(authMethodNotAllowed.status, 405);

        const prevNeonAuthUrl = process.env.NEON_AUTH_URL;
        delete process.env.NEON_AUTH_URL;
        const authUnconfigured = await fetch(`${baseUrl}/api/auth/get-session`);
        assert.equal(authUnconfigured.status, 503);
        if (prevNeonAuthUrl !== undefined) process.env.NEON_AUTH_URL = prevNeonAuthUrl;

        const notFound = await fetch(`${baseUrl}/api/non-existent`);
        assert.equal(notFound.status, 404);
        assert.equal(notFound.headers.get("x-frame-options"), "SAMEORIGIN");
        assert.equal(notFound.headers.get("referrer-policy"), "strict-origin-when-cross-origin");
    });

    after(() => {
        server.close();
        if (originalNeonAuthUrl === undefined) delete process.env.NEON_AUTH_URL;
        else process.env.NEON_AUTH_URL = originalNeonAuthUrl;
        if (originalTrustProxy === undefined) delete process.env.TRUST_PROXY;
        else process.env.TRUST_PROXY = originalTrustProxy;
    });
});
