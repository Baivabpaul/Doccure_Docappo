import { storage, APP_BUCKET_ID } from './serverconfig';

/**
 * Fix profile picture file permissions
 */
export async function fixProfilePicturePermissions(fileId: string): Promise<boolean> {
  try {
    console.log('Fixing permissions for file:', fileId);

    // Update file permissions to allow public read access
    const updatedFile = await storage.updateFile(
      APP_BUCKET_ID,
      fileId,
      undefined, // keep current name
      ['read("any")'] // allow anyone to read
    );

    console.log('File permissions updated successfully:', updatedFile.$permissions);
    return true;
  } catch (error: unknown) {
    if (error instanceof Error) {
      console.error('Failed to update file permissions:', error.message);
    } else {
      console.error('Failed to update file permissions with non-Error:', error);
    }
    return false;
  }
}

/**
 * Fix current user's profile picture permissions
 */
export async function fixCurrentUserProfilePicture(profilePicUrl: string): Promise<string | null> {
  if (!profilePicUrl || !profilePicUrl.includes('/files/')) {
    return profilePicUrl;
  }

  try {
    // Extract file ID from URL
    const match = profilePicUrl.match(/\/files\/([^\/]+)\//);
    if (!match || !match[1]) {
      console.warn('Could not extract file ID from URL:', profilePicUrl);
      return profilePicUrl;
    }

    const fileId = match[1];
    const success = await fixProfilePicturePermissions(fileId);

    if (success) {
      // Generate fresh URL
      const newUrl = storage.getFilePreview(APP_BUCKET_ID, fileId, 150, 150).toString();
      console.log('✅ Generated new URL with fixed permissions:', newUrl);
      return newUrl;
    }

    return profilePicUrl;
  } catch (error) {
    console.error('Error fixing profile picture permissions:', error);
    return profilePicUrl;
  }
}