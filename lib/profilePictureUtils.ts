import { storage, APP_BUCKET_ID, Permission, Role, ID } from './serverconfig';
import { fixProfilePictureUrl } from './profilePictureFix';

/**
 * Simple utility functions for profile picture handling
 */

/**
 * Converts profile picture value to usable URL
 */
export function getProfilePictureUrl(profilePic: string | null | undefined): string | null {
  if (!profilePic || profilePic.trim() === '') {
    return null;
  }

  try {
    // If it's a blob or data URL (local preview), return as-is
    if (profilePic && (profilePic.startsWith('blob:') || profilePic.startsWith('data:'))) {
      return profilePic; // Already a valid URL
    }

    // If it's already a complete HTTP URL, validate and return it
    if (profilePic && profilePic.startsWith('http')) {
      // Additional validation for Appwrite URLs
      if (profilePic.includes('/files/') && (profilePic.includes('/preview') || profilePic.includes('/view'))) {
        return profilePic;
      }
      // For other HTTP URLs, return as-is
      return profilePic;
    }

    // If it's a file ID (short string without protocol), generate view URL
    if (profilePic.length < 50 && !profilePic.includes('/')) {
      const url = storage.getFileView(APP_BUCKET_ID, profilePic).toString();
      // Append cache-busting timestamp
      const sep = url.includes('?') ? '&' : '?';
      return `${url}${sep}ts=${Date.now()}`;
    }

    // If it's a relative path or partial URL, try to construct full URL
    if (profilePic.includes('/files/')) {
      // Extract file ID from partial URL
      const match = profilePic.match(/\/files\/([^\/]+)/);
      if (match && match[1]) {
        const fileId = match[1];
        const url = storage.getFileView(APP_BUCKET_ID, fileId).toString();
        const sep = url.includes('?') ? '&' : '?';
        return `${url}${sep}ts=${Date.now()}`;
      }
    }

    // Fallback: try to use as file ID
  const url = storage.getFileView(APP_BUCKET_ID, profilePic).toString();
  const sep = url.includes('?') ? '&' : '?';
  return `${url}${sep}ts=${Date.now()}`;
  } catch (error) {
    console.warn('Error processing profile picture:', error);
    // Don't return null immediately, try one more fallback
    try {
      // Last attempt: if it looks like a file ID, try preview URL
      if (profilePic && profilePic.length < 50 && !profilePic.startsWith('http')) {
        // This is likely just a file ID, not a full URL
        return storage.getFilePreview(APP_BUCKET_ID, profilePic, 150, 150).toString();
      }
    } catch (fallbackError) {
      console.warn('Fallback URL generation also failed:', fallbackError);
    }
    return null;
  }
}

/**
 * Get profile picture URL with validation and fixing
 */
export async function getValidProfilePictureUrl(
  profilePic: string | null | undefined, 
  userId: string
): Promise<string | null> {
  if (!profilePic || profilePic.trim() === '') {
    return null;
  }

  try {
    // If it's a problematic preview URL, try to fix it
    if (profilePic.includes('/preview?')) {
      return await fixProfilePictureUrl(userId, profilePic);
    }

    // For other cases, use the regular function
    return getProfilePictureUrl(profilePic);
  } catch (error) {
    console.warn('Error validating profile picture:', error);
    return null;
  }
}

/**
 * Get alternative URL for profile picture (fallback)
 * Extracts file ID from preview URL and generates view URL
 */
export function getProfilePictureViewUrl(profilePic: string | null | undefined): string | null {
  if (!profilePic || profilePic.trim() === '') {
    return null;
  }

  try {
    // If it's already a view URL, return null (no fallback needed)
    if (profilePic.includes('/view?')) {
      return null;
    }

    // If it's a preview URL, extract file ID and generate view URL
    if (profilePic.includes('/preview?')) {
      const match = profilePic.match(/\/files\/([^\/]+)\/preview/);
      if (match && match[1]) {
        const fileId = match[1];
        return storage.getFileView(APP_BUCKET_ID, fileId).toString();
      }
    }

    // If it's a file ID, generate view URL
    if (profilePic.length < 50 && !profilePic.startsWith('http')) {
      return storage.getFileView(APP_BUCKET_ID, profilePic).toString();
    }

    return null;
  } catch (error) {
    console.warn('Error generating view URL:', error);
    return null;
  }
}

/**
 * Gets user initials for avatar fallback
 */
export function getInitials(name: string | null | undefined, email?: string): string {
  if (name && name.trim()) {
    const parts = name.trim().split(' ');
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
    }
    return parts[0][0].toUpperCase();
  }
  
  if (email) {
    return email[0].toUpperCase();
  }
  
  return 'U';
}

/**
 * Upload profile picture and return URL
 */
export async function uploadProfilePicture(file: File, userId: string): Promise<string> {
  try {
    const fileExtension = file.name.split('.').pop();
    // Use a unique id for filename to avoid collisions
    const fileName = fileExtension ? `${ID.unique()}.${fileExtension}` : ID.unique();

    const uploadedFile = await storage.createFile(
      APP_BUCKET_ID,
      fileName,
      file,
      [
        Permission.read(Role.any()),
        Permission.update(Role.user(userId)),
        Permission.delete(Role.user(userId)),
      ]
    );

  // Return view URL with a cache-busting timestamp so clients reload the new image
  const viewUrl = storage.getFileView(APP_BUCKET_ID, uploadedFile.$id).toString();
  const sep = viewUrl.includes('?') ? '&' : '?';
  return `${viewUrl}${sep}ts=${Date.now()}`;
  } catch (error) {
    console.error('Error uploading profile picture:', error);
    throw new Error('Failed to upload profile picture');
  }
}