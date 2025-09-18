import { account } from './serverconfig';
import nookies from 'nookies';

/**
 * Checking if user is authenticated by checking session cookies and validating the session
 */
export async function isAuthenticated(): Promise<boolean> {
  const cookies = nookies.get();
  if (!cookies.token_id) {
    return false;
  }

  try {
    // Verify session is still valid
    const session = await account.getSession('current');

    // If session is about to expire (less than 1 day remaining), refresh it
    const expiresIn = new Date(session.expire).getTime() - Date.now();
    if (expiresIn < 24 * 60 * 60 * 1000) { // less than 1 day
      try {
        await account.updateSession('current');

        // Update the cookie expiration time
        nookies.set(null, "token_id", session.$id, {
          path: "/",
          maxAge: 30 * 24 * 60 * 60,
          sameSite: "lax",
          secure: process.env.NODE_ENV === "production",
        });
      } catch (refreshError) {
        console.warn('Failed to refresh session:', refreshError);
      }
    }
    return true;
  } catch (error) {
    console.error("Auth check failed:", error);
    clearAuth();
    return false;
  }
}

/*
 * Get current user with authentication check
 * Returns null if not authenticated
 */
export async function getCurrentUser() {
  try {
    const isValid = await isAuthenticated();
    if (!isValid) {
      return null;
    }

    const user = await account.get();
    if (!user) {
      clearAuth();
      return null;
    }

    return user;
  } catch (error) {
    console.error("ERROR : ",error)
    clearAuth();
    return null;
  }
}

/**
 * Clear authentication data
 */
export function clearAuth() {
  try {
    // Try to delete the current session from Appwrite
    account.deleteSession('current').catch(console.error);
  } catch (error) {
    console.warn('Failed to delete session:', error);
  }

  // Clear cookies
  nookies.destroy(null, "token_id", { path: '/' });
  nookies.destroy(null, "user_data", { path: '/' });

  // Clear any localStorage items if they exist
  if (typeof window !== 'undefined') {
    localStorage.removeItem('lastSessionCheck');
  }
}