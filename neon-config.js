// Uses the server's same-origin /api/auth proxy so users on any Wi-Fi/mobile DNS can sign in.
window.NEON_AUTH_CONFIG = {
    authUrl: `${window.location.origin}/api/auth`
};
