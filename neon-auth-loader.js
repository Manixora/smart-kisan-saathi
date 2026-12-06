try {
    const { createAuthClient } = await import("https://esm.sh/@neon/neon-js@0.10.2/auth?bundle");
    window.createNeonAuthClient = createAuthClient;
    window.dispatchEvent(new Event("neon-auth-sdk-ready"));
} catch (error) {
    console.error("Could not load Neon Auth SDK:", error);
    window.neonAuthSdkError = error;
    window.dispatchEvent(new Event("neon-auth-sdk-ready"));
}
