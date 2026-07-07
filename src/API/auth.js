// api/auth.js
// Auth API service for the Student Management System (SMS) backend.
// Handles register, verify-email, login, token refresh, logout, and password reset.

const BASE_URL = "https://sms-express-app-1-production-a843.up.railway.app/api";

/* ---------------------------------------
   1. TOKEN STORAGE HELPERS
   We keep access + refresh tokens in localStorage so they survive page reloads.
--------------------------------------- */
export function saveTokens({ accessToken, refreshToken }) {
  localStorage.setItem("accessToken", accessToken);
  localStorage.setItem("refreshToken", refreshToken);
}

export function getAccessToken() {
  return localStorage.getItem("accessToken");
}

export function getRefreshToken() {
  return localStorage.getItem("refreshToken");
}

export function clearTokens() {
  localStorage.removeItem("accessToken");
  localStorage.removeItem("refreshToken");
}

export function isLoggedIn() {
  return Boolean(getAccessToken());
}

/* ---------------------------------------
   2. INTERNAL REQUEST HELPER
   Handles JSON headers + error parsing in one place so we don't repeat it
   in every function below.
--------------------------------------- */
async function request(path, { method = "GET", body, auth = false } = {}) {
  const headers = { "Content-Type": "application/json" };

  if (auth) {
    const token = getAccessToken();
    if (token) headers["Authorization"] = `Bearer ${token}`;
  }

  const response = await fetch(`${BASE_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    // Backend errors usually come back as { message: "..." }
    const message = data?.message || `Request failed with status ${response.status}`;
    throw new Error(message);
  }

  return data;
}

/* ---------------------------------------
   3. PUBLIC AUTH ENDPOINTS
--------------------------------------- */

// Step 1: Create account
export function registerStudent({ email, password }) {
  return request("/auth/register", {
    method: "POST",
    body: { email, password },
  });
}

// Step 2: Confirm email using the OTP sent to inbox
export function verifyEmail({ email, otp }) {
  return request("/auth/verify-email", {
    method: "POST",
    body: { email, otp },
  });
}

// If the OTP expired or never arrived
export function resendVerification({ email }) {
  return request("/auth/resend-verification", {
    method: "POST",
    body: { email },
  });
}

// Step 3: Log in — returns { accessToken, refreshToken, user }
export async function loginUser({ email, password }) {
  const data = await request("/auth/login", {
    method: "POST",
    body: { email, password },
  });

  if (data?.accessToken && data?.refreshToken) {
    saveTokens(data);
  }

  return data;
}

// Get a fresh access token when the old one expires
export async function refreshAccessToken() {
  const refreshToken = getRefreshToken();
  if (!refreshToken) throw new Error("Nta refresh token ihari — injira ukundi.");

  const data = await request("/auth/refresh-token", {
    method: "POST",
    body: { refreshToken },
  });

  if (data?.accessToken && data?.refreshToken) {
    saveTokens(data);
  }

  return data;
}

// Log out — invalidate refresh token on the server, then clear locally
export async function logoutUser() {
  const refreshToken = getRefreshToken();
  try {
    if (refreshToken) {
      await request("/auth/logout", {
        method: "POST",
        body: { refreshToken },
      });
    }
  } finally {
    clearTokens();
  }
}

export function forgotPassword({ email }) {
  return request("/auth/forgot-password", {
    method: "POST",
    body: { email },
  });
}

export function resetPassword({ email, otp, newPassword }) {
  return request("/auth/reset-password", {
    method: "POST",
    body: { email, otp, newPassword },
  });
}

/* 
   4. AUTHENTICATED REQUEST WRAPPER
   Use this for any protected endpoint (marks, attendance, courses, etc.)
   It auto-attaches the token and retries once after a refresh if the
   access token has expired (401).
*/
export async function apiRequest(path, options = {}) {
  try {
    return await request(path, { ...options, auth: true });
  } catch (err) {
    if (err.message.includes("401") || err.message.toLowerCase().includes("unauthorized")) {
      await refreshAccessToken();
      return request(path, { ...options, auth: true }); // retry once
    }
    throw err;
  }
}