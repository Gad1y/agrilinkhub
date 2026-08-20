/**
 * Authentication Service
 * Handles all authentication API calls
 */

import { apiRequest } from "../../../services/api";

/**
 * Login user with email and password
 * @param {string} email - User email
 * @param {string} password - User password
 * @returns {Promise<Object>} Auth token and user data
 */
export async function loginUser(email, password) {
  return apiRequest("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) });
}

/**
 * Register new user
 * @param {Object} userData - User data
 * @returns {Promise<Object>} Auth token and user data
 */
export async function registerUser(userData) {
  return apiRequest("/auth/register", { method: "POST", body: JSON.stringify(userData) });
}

/**
 * Logout user
 * @returns {Promise<void>}
 */
export async function logoutUser() {
  await apiRequest("/auth/logout", { method: "POST" });
}

/**
 * Get current user info
 * @returns {Promise<Object>} Current user data
 */
export async function getCurrentUser() {
  const data = await apiRequest("/auth/profile");
  return data.user;
}

export async function updateCurrentUser(userData) {
  return apiRequest("/auth/profile", { method: "PATCH", body: JSON.stringify(userData) });
}
