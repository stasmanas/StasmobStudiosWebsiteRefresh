/**
 * Sandboxed preview frames and strict privacy modes can make document.cookie
 * throw a SecurityError. Callers use this to skip cookie-backed features
 * instead of stopping the app before it renders.
 */
export const canUseCookies = (): boolean => {
  if (typeof document === "undefined") return false;
  try {
    return typeof document.cookie === "string";
  } catch {
    return false;
  }
};
