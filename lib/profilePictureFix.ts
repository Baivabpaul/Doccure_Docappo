import { storage, APP_BUCKET_ID, databases, DATABASE_ID, USER_COLLECTION_ID } from './serverconfig';

/**
 * Fix invalid profile picture URLs in the database
 */
export async function fixProfilePictureUrl(userId: string, currentUrl: string | null): Promise<string | null> {
  if (!currentUrl || !currentUrl.includes('/preview?')) {
    return currentUrl;
  }

  try {
    // Extract file ID from the URL
    const match = currentUrl.match(/\/files\/([^\/]+)\/preview/);
    if (!match || !match[1]) {
      console.warn('Could not extract file ID from URL:', currentUrl);
      return null;
    }

    const fileId = match[1];
    console.log('Extracted file ID:', fileId);

    // Try to get file info to see if it exists
    try {
      const file = await storage.getFile(APP_BUCKET_ID, fileId);
      console.log('File exists:', file.name);

      // Check and fix file permissions
      try {
        console.log('Current file permissions:', file.$permissions);

        // Update file permissions to allow read access
        const updatedFile = await storage.updateFile(
          APP_BUCKET_ID,
          fileId,
          undefined, // name - keep current
          ['read("any")']
        );
        console.log('Updated file permissions:', updatedFile.$permissions);
      } catch (permError: unknown) {
        if (permError instanceof Error) {
          console.warn('Could not update file permissions:', permError.message);
        } else {
          console.warn('Could not update file permissions:', permError);
        }
      }

      // Generate a fresh preview URL
      const newUrl = storage.getFilePreview(APP_BUCKET_ID, fileId, 150, 150).toString();
      console.log('Generated fresh URL:', newUrl);

      return newUrl;
    } catch (fileError: unknown) {
      if (fileError instanceof Error) {
        console.warn('File does not exist or is inaccessible:', fileError.message);
      } else {
        console.warn('File does not exist or is inaccessible:', fileError);
      }


      // File doesn't exist, clear the profile_pic in database
      try {
        const userDocs = await databases.listDocuments(
          DATABASE_ID,
          USER_COLLECTION_ID,
          [`user_id=${userId}`]
        );

        if (userDocs.documents.length > 0) {
          await databases.updateDocument(
            DATABASE_ID,
            USER_COLLECTION_ID,
            userDocs.documents[0].$id,
            { profile_pic: null }
          );
          console.log('Cleared invalid profile_pic from database');
        }
      } catch (updateError) {
        console.error('Failed to clear invalid profile_pic:', updateError);
      }

      return null;
    }
  } catch (error) {
    console.error('Error fixing profile picture URL:', error);
    return null;
  }
}

/**
 * Test if a profile picture URL is accessible
 */
export async function testProfilePictureAccess(url: string): Promise<boolean> {
  try {
    const response = await fetch(url, { method: 'HEAD' });
    return response.ok;
  } catch (error) {
    console.error("Error is accessing the profile picture",error)
    return false;
  }
}