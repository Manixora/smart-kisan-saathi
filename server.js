const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");

const ROOT = __dirname;
const MIME_TYPES = {
    ".css": "text/css; charset=utf-8",
    ".html": "text/html; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".svg": "image/svg+xml"
};
const STATIC_FILES = new Set([
    "/",
    "/index.html",
    "/style.css",
    "/script.js",
    "/sw.js",
    "/manifest.json",
    "/icon.svg"
]);
const requestCounts = new Map();
const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const RATE_LIMIT_MAX = 20;

function loadEnvFile() {
    const envPath = path.join(ROOT, ".env");
    if (!fs.existsSync(envPath)) return;

    for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
        const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/);
        if (!match || match[1] in process.env) continue;
        const value = match[2].replace(/^(['"])(.*)\1$/, "$2");
        process.env[match[1]] = value;
    }
}

function sendJson(res, status, body) {
    res.writeHead(status, {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff"
    });
    res.end(JSON.stringify(body));
}

function allowRequest(req, res) {
    const now = Date.now();
    const ip = req.socket.remoteAddress || "unknown";
    const entry = requestCounts.get(ip);
    if (entry && now - entry.start < RATE_LIMIT_WINDOW_MS && entry.count >= RATE_LIMIT_MAX) {
        sendJson(res, 429, { message: "Too many API requests. Please wait a minute and try again." });
        return false;
    }

    if (!entry || now - entry.start >= RATE_LIMIT_WINDOW_MS) {
        requestCounts.set(ip, { start: now, count: 1 });
    } else {
        entry.count++;
    }
    if (requestCounts.size > 5000) {
        for (const [key, value] of requestCounts) {
            if (now - value.start >= RATE_LIMIT_WINDOW_MS) requestCounts.delete(key);
        }
    }
    return true;
}

async function readJsonBody(req, maxBytes) {
    const chunks = [];
    let size = 0;
    for await (const chunk of req) {
        size += chunk.length;
        if (size > maxBytes) throw Object.assign(new Error("Request body is too large"), { status: 413 });
        chunks.push(chunk);
    }
    try {
        return JSON.parse(Buffer.concat(chunks).toString("utf8"));
    } catch {
        throw Object.assign(new Error("Invalid JSON body"), { status: 400 });
    }
}

async function proxyMandiRates(res) {
    const apiKey = process.env.DATA_GOV_IN_API_KEY;
    if (!apiKey) return sendJson(res, 503, { message: "Mandi API is not configured on the server." });

    const upstreamUrl = new URL("https://api.data.gov.in/resource/9ef84268-d588-465a-a308-a864a43d0070");
    upstreamUrl.searchParams.set("api-key", apiKey);
    upstreamUrl.searchParams.set("format", "json");
    upstreamUrl.searchParams.set("limit", "5000");

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 25000);
    try {
        const upstream = await fetch(upstreamUrl, {
            headers: { Accept: "application/json" },
            signal: controller.signal
        });
        const body = await upstream.text();
        res.writeHead(upstream.status, {
            "Content-Type": upstream.headers.get("content-type") || "application/json; charset=utf-8",
            "Cache-Control": "no-store",
            "X-Content-Type-Options": "nosniff"
        });
        res.end(body);
    } catch (error) {
        sendJson(res, error.name === "AbortError" ? 504 : 502, {
            message: error.name === "AbortError" ? "Mandi API request timed out." : "Mandi API request failed."
        });
    } finally {
        clearTimeout(timeout);
    }
}

async function proxyPlantHealth(req, res) {
    const apiKey = process.env.PLANT_ID_API_KEY;
    if (!apiKey) return sendJson(res, 503, { message: "Crop diagnosis API is not configured on the server." });

    const payload = await readJsonBody(req, 12 * 1024 * 1024);
    if (!Array.isArray(payload.images) || payload.images.length !== 1 ||
        typeof payload.images[0] !== "string" ||
        !/^[A-Za-z0-9+/]+={0,2}$/.test(payload.images[0])) {
        return sendJson(res, 400, { message: "A single base64-encoded crop image is required." });
    }
    const upstreamUrl = new URL("https://plant.id/api/v3/health_assessment");
    upstreamUrl.searchParams.set("details", "treatment,common_names,description");

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30000);
    try {
        const upstream = await fetch(upstreamUrl, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Api-Key": apiKey
            },
            body: JSON.stringify(payload),
            signal: controller.signal
        });
        const body = await upstream.text();
        res.writeHead(upstream.status, {
            "Content-Type": upstream.headers.get("content-type") || "application/json; charset=utf-8",
            "Cache-Control": "no-store",
            "X-Content-Type-Options": "nosniff"
        });
        res.end(body);
    } catch (error) {
        sendJson(res, error.name === "AbortError" ? 504 : 502, {
            message: error.name === "AbortError" ? "Crop diagnosis request timed out." : "Crop diagnosis request failed."
        });
    } finally {
        clearTimeout(timeout);
    }
}

loadEnvFile();

const server = http.createServer(async (req, res) => {
    const requestUrl = new URL(req.url, `http://${req.headers.host || "localhost"}`);
    try {
        if (requestUrl.pathname === "/api/mandi-rates" && req.method === "GET") {
            if (!allowRequest(req, res)) return;
            return await proxyMandiRates(res);
        }
        if (requestUrl.pathname === "/api/plant-health" && req.method === "POST") {
            if (!allowRequest(req, res)) return;
            return await proxyPlantHealth(req, res);
        }
        if (requestUrl.pathname.startsWith("/api/")) {
            return sendJson(res, 404, { message: "API route not found." });
        }
        if (req.method !== "GET" || !STATIC_FILES.has(requestUrl.pathname)) {
            res.writeHead(404);
            return res.end("Not found");
        }

        const filePath = path.join(ROOT, requestUrl.pathname === "/" ? "index.html" : requestUrl.pathname.slice(1));
        const content = await fs.promises.readFile(filePath);
        res.writeHead(200, {
            "Content-Type": MIME_TYPES[path.extname(filePath)] || "application/octet-stream",
            "X-Content-Type-Options": "nosniff"
        });
        res.end(content);
    } catch (error) {
        console.error("Request failed:", error);
        sendJson(res, error.status || 500, { message: error.status ? error.message : "Internal server error." });
    }
});

server.listen(Number(process.env.PORT) || 4173, "0.0.0.0", () => {
    console.log(`Smart Kisan Saathi running at http://127.0.0.1:${server.address().port}`);
});
