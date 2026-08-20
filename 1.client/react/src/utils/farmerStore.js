const PROFILE_KEY = "agrilink_farmer_profile";
const PRODUCTS_KEY = "agrilink_farmer_products";
const NOTIFICATIONS_KEY = "agrilink_farmer_notifications";
const PUBLIC_PRODUCTS_KEY = "agrilink_public_products";
const ACTIVE_ACCOUNT_KEY = "agrilink_active_account_email";
const PROFILE_EVENT = "agrilink-profile-updated";
const PRODUCTS_EVENT = "agrilink-products-updated";
const NOTIFICATIONS_EVENT = "agrilink-notifications-updated";
const PUBLIC_PRODUCTS_EVENT = "agrilink-public-products-updated";

function normalizeEmail(email) {
  return String(email || "").trim().toLowerCase();
}

function getScopedKey(baseKey, email = getCurrentAccountEmail()) {
  const cleanEmail = normalizeEmail(email || getFarmerProfile()?.email);
  if (!cleanEmail) return baseKey;
  const safeEmail = cleanEmail.replace(/[^a-z0-9]/gi, "_");
  return `${baseKey}_${safeEmail}`;
}

export function getCurrentAccountEmail() {
  try {
    return normalizeEmail(localStorage.getItem(ACTIVE_ACCOUNT_KEY));
  } catch {
    return "";
  }
}

export function setCurrentAccountEmail(email) {
  const cleanEmail = normalizeEmail(email);
  if (!cleanEmail) return "";

  try {
    localStorage.setItem(ACTIVE_ACCOUNT_KEY, cleanEmail);
  } catch {
    // ignore storage issues
  }

  return cleanEmail;
}

export function getFarmerProfile() {
  try {
    const email = getCurrentAccountEmail();
    if (!email) return null;
    return JSON.parse(localStorage.getItem(getScopedKey(PROFILE_KEY, email))) || null;
  } catch {
    return null;
  }
}

export function saveFarmerProfile(profile) {
  const email = normalizeEmail(profile?.email || getCurrentAccountEmail());
  if (!email) return profile;

  setCurrentAccountEmail(email);
  localStorage.setItem(getScopedKey(PROFILE_KEY, email), JSON.stringify(profile));
  window.dispatchEvent(new Event(PROFILE_EVENT));
  return profile;
}

export function clearFarmerProfile() {
  localStorage.removeItem(ACTIVE_ACCOUNT_KEY);
  localStorage.removeItem("authToken");
  window.dispatchEvent(new Event(PROFILE_EVENT));
}

export function getFarmerProducts() {
  try {
    const email = getCurrentAccountEmail();
    if (!email) return [];
    return JSON.parse(localStorage.getItem(getScopedKey(PRODUCTS_KEY, email))) || [];
  } catch {
    return [];
  }
}

export function saveFarmerProducts(products) {
  const email = getCurrentAccountEmail();
  if (!email) return products;

  localStorage.setItem(getScopedKey(PRODUCTS_KEY, email), JSON.stringify(products));
  window.dispatchEvent(new Event(PRODUCTS_EVENT));
  return products;
}

export function addFarmerProduct(product) {
  const id = typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  const products = [{ ...product, id }, ...getFarmerProducts()];
  saveFarmerProducts(products);
  return products;
}

export function getPublicMarketplaceProducts() {
  try {
    return JSON.parse(localStorage.getItem(PUBLIC_PRODUCTS_KEY)) || [];
  } catch {
    return [];
  }
}

export function savePublicMarketplaceProducts(products) {
  localStorage.setItem(PUBLIC_PRODUCTS_KEY, JSON.stringify(products));
  window.dispatchEvent(new Event(PUBLIC_PRODUCTS_EVENT));
  return products;
}

export function addPublicMarketplaceProduct(product) {
  const id = typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  const products = [{ ...product, id }, ...getPublicMarketplaceProducts()];
  savePublicMarketplaceProducts(products);
  return products;
}

export function getFarmerNotifications() {
  try {
    const email = getCurrentAccountEmail();
    if (!email) return [];
    return JSON.parse(localStorage.getItem(getScopedKey(NOTIFICATIONS_KEY, email))) || [];
  } catch {
    return [];
  }
}

export function addFarmerNotification(notification) {
  const notifications = [{
    ...notification,
    id: `${Date.now()}`,
    date: new Date().toISOString(),
    read: false,
  }, ...getFarmerNotifications()];
  const email = getCurrentAccountEmail();
  if (!email) return notifications;

  localStorage.setItem(getScopedKey(NOTIFICATIONS_KEY, email), JSON.stringify(notifications));
  window.dispatchEvent(new Event(NOTIFICATIONS_EVENT));
  return notifications;
}

export function markFarmerNotificationsRead() {
  const email = getCurrentAccountEmail();
  if (!email) return;

  const notifications = getFarmerNotifications().map((notification) => ({ ...notification, read: true }));
  localStorage.setItem(getScopedKey(NOTIFICATIONS_KEY, email), JSON.stringify(notifications));
  window.dispatchEvent(new Event(NOTIFICATIONS_EVENT));
}

export function subscribeToFarmerData(onChange) {
  window.addEventListener(PROFILE_EVENT, onChange);
  window.addEventListener(PRODUCTS_EVENT, onChange);
  window.addEventListener(NOTIFICATIONS_EVENT, onChange);
  window.addEventListener(PUBLIC_PRODUCTS_EVENT, onChange);
  return () => {
    window.removeEventListener(PROFILE_EVENT, onChange);
    window.removeEventListener(PRODUCTS_EVENT, onChange);
    window.removeEventListener(NOTIFICATIONS_EVENT, onChange);
    window.removeEventListener(PUBLIC_PRODUCTS_EVENT, onChange);
  };
}

export const farmerStorageKeys = { PROFILE_KEY, PRODUCTS_KEY, NOTIFICATIONS_KEY, PUBLIC_PRODUCTS_KEY, ACTIVE_ACCOUNT_KEY };
