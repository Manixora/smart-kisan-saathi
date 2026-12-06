import "./neon-auth-loader.js";

const pageMode = document.body.dataset.authMode === "signup" ? "signup" : "login";
const params = new URLSearchParams(window.location.search);
const emailInput = document.getElementById("authEmailInput");
const passwordInput = document.getElementById("authPasswordInput");
const passwordGroup = document.getElementById("authPasswordGroup");
const form = document.getElementById("authForm");
const submitButton = document.getElementById("authSubmit");
const statusMessage = document.getElementById("authStatus");
const verificationActions = document.getElementById("authVerificationActions");
const pendingEmailKey = "neonPendingVerificationEmail";
let authClient = null;
let mode = params.has("token") || params.get("error") === "INVALID_TOKEN" ? "reset" : pageMode;
let pendingEmail = "";
let verificationMode = false;

function showStatus(message) {
    statusMessage.textContent = message;
}

function getAppUrl() {
    return new URL("index.html", window.location.href).href;
}

function setVerificationMode(enabled, email = "") {
    verificationMode = enabled;
    if (email) pendingEmail = email;
    if (enabled && pendingEmail) {
        try {
            sessionStorage.setItem(pendingEmailKey, pendingEmail);
        } catch (error) {
            console.warn("Could not save pending email verification:", error.message);
        }
    } else if (!enabled) {
        pendingEmail = "";
        try {
            sessionStorage.removeItem(pendingEmailKey);
        } catch (error) {
            console.warn("Could not clear pending email verification:", error.message);
        }
    }

    emailInput.value = pendingEmail || emailInput.value;
    emailInput.readOnly = enabled;
    passwordGroup.hidden = enabled;
    passwordInput.required = !enabled && mode !== "forgot" && mode !== "reset";
    document.querySelector(".auth-tabs").hidden = enabled || mode === "forgot" || mode === "reset";
    document.getElementById("authSubmit").hidden = enabled;
    verificationActions.hidden = !enabled;
    document.getElementById("authGoogleSignIn").hidden = enabled || mode === "forgot" || mode === "reset";
    document.querySelector(".auth-divider").hidden = enabled || mode === "forgot" || mode === "reset";
    document.getElementById("guestContinue").hidden = enabled || mode === "forgot" || mode === "reset";
    document.getElementById("authSecurityNote").hidden = enabled || mode === "forgot" || mode === "reset";
}

function updateForm() {
    const recovery = mode === "forgot" || mode === "reset";
    document.getElementById("authTitle").textContent = mode === "signup"
        ? "Create your account"
        : mode === "forgot"
            ? "Reset your password"
            : mode === "reset"
                ? "Choose a new password"
                : "Welcome back, farmer";
    document.getElementById("authSubtitle").textContent = mode === "signup"
        ? "Create an account to save your profile and access online services."
        : mode === "forgot"
            ? "We will send you a link to reset your password."
            : mode === "reset"
                ? "Choose a new password for your account."
                : "Sign in to save your profile, or continue as a guest.";
    submitButton.textContent = mode === "signup"
        ? "Create account"
        : mode === "forgot"
            ? "Send reset link"
            : mode === "reset"
                ? "Update password"
                : "Login";

    document.getElementById("authEmailGroup").hidden = mode === "reset";
    emailInput.required = mode !== "reset";
    passwordGroup.hidden = recovery || verificationMode;
    passwordInput.required = !recovery && !verificationMode;
    passwordInput.autocomplete = mode === "signup" ? "new-password" : "current-password";
    document.getElementById("authResetPasswordFields").hidden = mode !== "reset";
    document.getElementById("authNewPasswordInput").required = mode === "reset";
    document.getElementById("authConfirmPasswordInput").required = mode === "reset";
    document.querySelector(".auth-tabs").hidden = recovery || verificationMode;
    document.querySelector(".auth-divider").hidden = recovery || verificationMode;
    document.getElementById("authGoogleSignIn").hidden = recovery || verificationMode;
    document.getElementById("guestContinue").hidden = recovery || verificationMode;
    document.getElementById("authSecurityNote").hidden = recovery || verificationMode;
    document.getElementById("authForgotLink").hidden = mode !== "login" || verificationMode;
    document.getElementById("authBackToLogin").hidden = !recovery;
    submitButton.hidden = verificationMode;
    form.setAttribute("aria-labelledby", recovery ? "authTitle" : pageMode === "signup" ? "signupTab" : "loginTab");
}

function readPendingEmail() {
    try {
        return sessionStorage.getItem(pendingEmailKey) || "";
    } catch (error) {
        console.warn("Could not restore pending email verification:", error.message);
        return "";
    }
}

async function getVerifiedUser() {
    const result = await authClient.getSession();
    const session = result?.data?.session;
    const user = session?.user || result?.data?.user || null;
    return user?.emailVerified === true ? user : null;
}

function enterApp(asGuest = false) {
    try {
        if (asGuest) sessionStorage.setItem("kisanGuestMode", "true");
        else {
            sessionStorage.removeItem("kisanGuestMode");
            sessionStorage.removeItem(pendingEmailKey);
        }
    } catch (error) {
        console.warn("Could not save sign-in state for this tab:", error.message);
    }
    window.location.replace(getAppUrl());
}

async function initializeAuth() {
    const config = window.NEON_AUTH_CONFIG;
    if (typeof config?.authUrl !== "string" || !config.authUrl.trim()) {
        throw new Error("Neon login is unavailable. Check the Neon Auth URL and internet connection.");
    }
    const authUrl = new URL(config.authUrl, window.location.origin);
    const isSameOriginProxy = authUrl.origin === window.location.origin && authUrl.pathname.startsWith("/api/auth");
    const isNeonEndpoint = authUrl.protocol === "https:" && authUrl.hostname.endsWith(".neon.tech");
    if (!isSameOriginProxy && !isNeonEndpoint) {
        throw new Error("Neon Auth URL must be the same-origin /api/auth proxy or an HTTPS Neon endpoint.");
    }
    if (window.neonAuthSdkError) throw window.neonAuthSdkError;
    if (typeof window.createNeonAuthClient !== "function") {
        throw new Error("Neon Auth SDK did not load.");
    }
    authClient = window.createNeonAuthClient(authUrl.href.replace(/\/+$/, ""));

    if (await getVerifiedUser()) {
        enterApp(false);
        return;
    }

    try {
        const notice = sessionStorage.getItem("kisanLoginNotice");
        if (notice) {
            showStatus(notice);
            sessionStorage.removeItem("kisanLoginNotice");
        }
    } catch (error) {
        console.warn("Could not read the sign-in notice:", error.message);
    }

    pendingEmail = readPendingEmail();
    if (pendingEmail && !params.has("token")) setVerificationMode(true, pendingEmail);
    else updateForm();
    if (params.get("error") === "INVALID_TOKEN") {
        showStatus("This password reset link is invalid or has expired.");
    }
}

document.getElementById("authForgotPassword").addEventListener("click", () => {
    mode = "forgot";
    updateForm();
    showStatus("");
});

document.getElementById("authBackToLogin").addEventListener("click", () => {
    mode = pageMode;
    verificationMode = false;
    document.getElementById("authNewPasswordInput").value = "";
    document.getElementById("authConfirmPasswordInput").value = "";
    setVerificationMode(false);
    updateForm();
    showStatus("");
});

document.getElementById("guestContinue").addEventListener("click", () => enterApp(true));

document.getElementById("authGoogleSignIn").addEventListener("click", async event => {
    const button = event.currentTarget;
    button.disabled = true;
    showStatus("Connecting to Google…");
    try {
        const result = await authClient.signIn.social({
            provider: "google",
            callbackURL: getAppUrl()
        });
        if (result?.error) throw new Error(result.error.message || "Google sign-in failed.");
    } catch (error) {
        console.error("Neon Google sign-in failed:", error);
        showStatus(error.message || "Could not connect to Google.");
        button.disabled = false;
    }
});

document.getElementById("authResendVerification").addEventListener("click", async () => {
    if (!authClient || !pendingEmail) {
        showStatus("Enter a valid email address first.");
        return;
    }
    try {
        await authClient.sendVerificationEmail({ email: pendingEmail, callbackURL: getAppUrl() });
        showStatus("Verification code sent.");
    } catch (error) {
        console.error("Could not resend Neon verification code:", error);
        showStatus(error.message || "Could not resend the verification code.");
    }
});

document.getElementById("authVerifyCode").addEventListener("click", async event => {
    const code = document.getElementById("authVerificationCode").value.trim();
    if (!authClient || !pendingEmail || !code) {
        showStatus("Enter the verification code from your email.");
        return;
    }
    const button = event.currentTarget;
    button.disabled = true;
    try {
        await authClient.emailOtp.verifyEmail({ email: pendingEmail, otp: code });
        const user = await getVerifiedUser();
        if (user) {
            enterApp(false);
            return;
        }
        setVerificationMode(false);
        mode = "login";
        updateForm();
        showStatus("Email verified. Sign in with your password.");
    } catch (error) {
        console.error("Neon email verification failed:", error);
        showStatus(error.message || "Email verification failed.");
    } finally {
        button.disabled = false;
    }
});

form.addEventListener("submit", async event => {
    event.preventDefault();
    if (!authClient) {
        showStatus("Neon login is unavailable. Check the Neon Auth URL and internet connection.");
        return;
    }
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    submitButton.disabled = true;
    showStatus("Please wait…");
    try {
        if (mode === "forgot") {
            const result = await authClient.requestPasswordReset({
                email,
                redirectTo: `${window.location.origin}${window.location.pathname}`
            });
            if (result?.error) throw new Error(result.error.message || "Could not send the reset link.");
            mode = pageMode;
            updateForm();
            showStatus("Password reset link sent. Check your email.");
            return;
        }
        if (mode === "reset") {
            const token = params.get("token");
            const newPassword = document.getElementById("authNewPasswordInput").value;
            const confirmPassword = document.getElementById("authConfirmPasswordInput").value;
            if (!token) throw new Error("This password reset link is invalid or has expired.");
            if (newPassword !== confirmPassword) throw new Error("Passwords do not match.");
            if (newPassword.length < 8) throw new Error("Password must be at least 8 characters.");
            const result = await authClient.resetPassword({ newPassword, token });
            if (result?.error) throw new Error(result.error.message || "Could not update the password.");
            params.delete("token");
            params.delete("error");
            window.history.replaceState(null, "", `${window.location.pathname}${params.toString() ? `?${params}` : ""}`);
            mode = "login";
            updateForm();
            showStatus("Password updated. Please log in.");
            return;
        }
        if (mode === "signup") {
            const result = await authClient.signUp.email({
                name: email.split("@")[0] || "Farmer",
                email,
                password
            });
            if (result?.error) throw new Error(result.error.message || "Could not create the account.");
            if (result?.data?.user?.emailVerified === true && result?.data?.session && await getVerifiedUser()) {
                enterApp(false);
                return;
            }
            setVerificationMode(true, email);
            passwordInput.value = "";
            showStatus("Check your email for a verification code.");
            updateForm();
        } else {
            const result = await authClient.signIn.email({ email, password });
            if (result?.error) throw new Error(result.error.message || "Could not sign in.");
            if (await getVerifiedUser()) {
                enterApp(false);
                return;
            }
            setVerificationMode(true, email);
            showStatus("Verify your email before signing in.");
        }
    } catch (error) {
        console.error("Authentication request failed:", error);
        showStatus(error.message || "Authentication failed. Please try again.");
    } finally {
        submitButton.disabled = false;
    }
});

updateForm();
initializeAuth().catch(error => {
    console.error("Neon authentication setup failed:", error);
    showStatus(error.message || "Neon authentication could not be initialized.");
});
