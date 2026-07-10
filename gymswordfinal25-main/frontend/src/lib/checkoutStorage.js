const STORAGE_KEY = "gs_checkout_state";

export function saveCheckoutState(state) {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {}
}

export function loadCheckoutState() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function clearCheckoutState() {
  try {
    sessionStorage.removeItem(STORAGE_KEY);
  } catch {}
}
