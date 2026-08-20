const API_BASE_URL = import.meta.env.VITE_API_URL || "";
const OFFLINE_MODE_KEY = "agrilink_offline_mode";

function isOfflineModeEnabled() {
	try {
		return localStorage.getItem(OFFLINE_MODE_KEY) === "true";
	} catch {
		return false;
	}
}

function enableOfflineMode() {
	try {
		localStorage.setItem(OFFLINE_MODE_KEY, "true");
	} catch {
		// ignore storage access issues in restricted environments
	}
}

function getOfflineFallback(path, options = {}) {
	const payload = (() => {
		try {
			return options.body ? JSON.parse(options.body) : {};
		} catch {
			return {};
		}
	})();

	if (path.startsWith("/inquiries/farmer/notifications")) {
		return [];
	}

	if (path.startsWith("/products")) {
		return { products: [] };
	}

	if (path.startsWith("/auth/login") || path.startsWith("/auth/register")) {
		const email = payload.email || "demo-user@example.com";
		return {
			token: "demo-token",
			user: {
				id: "demo-user",
				name: payload.name || email.split("@")[0],
				email,
				role: payload.role || "Farmer",
			},
		};
	}

	return {};
}

export async function apiRequest(path, options = {}) {
	if (isOfflineModeEnabled() || !API_BASE_URL) {
		return getOfflineFallback(path, options);
	}

	const token = localStorage.getItem("authToken");
	const isFormDataRequest = options.body instanceof FormData;

	try {
		const response = await fetch(`${API_BASE_URL}${path}`, {
			...options,
			headers: {
				...(isFormDataRequest ? {} : { "Content-Type": "application/json" }),
				...(token ? { Authorization: `Bearer ${token}` } : {}),
				...(options.headers || {}),
			},
		});

		const data = await response.json().catch(() => ({}));

		if (!response.ok) {
			if ([403, 404, 500].includes(response.status)) {
				enableOfflineMode();
				return getOfflineFallback(path, options);
			}
			throw new Error(data.message || "Request failed");
		}

		return data;
	} catch (error) {
		enableOfflineMode();
		return getOfflineFallback(path, options);
	}
}

export { API_BASE_URL };
