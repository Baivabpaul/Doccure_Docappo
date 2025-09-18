import { databases, DATABASE_ID, USER_COLLECTION_ID, storage, APP_BUCKET_ID } from './serverconfig';
import { getCurrentUser } from './authUtils';
import { Query } from 'appwrite';

/**
 * Switch current user's profile picture from preview URL to view URL
 */
export async function switchToViewUrl(): Promise<boolean> {
  try {
    console.log(' Switching profile picture to view URL...');

    // Get current user
    const currentUser = await getCurrentUser();
    if (!currentUser) {
      console.error('No current user found');
      return false;
    }

    // Get user document
    const userDocs = await databases.listDocuments(
      DATABASE_ID,
      USER_COLLECTION_ID,
      [Query.equal('email', currentUser.email)]
    );

    if (userDocs.documents.length === 0) {
      console.error('User document not found');
      return false;
    }

    const userDoc = userDocs.documents[0];
    const currentProfilePic = userDoc.profile_pic;

    if (!currentProfilePic || !currentProfilePic.includes('/preview?')) {
      console.log('Profile picture is not a preview URL, no change needed');
      return true;
    }

    // Extract file ID from preview URL
    const match = currentProfilePic.match(/\/files\/([^\/]+)\/preview/);
    if (!match || !match[1]) {
      console.error('Could not extract file ID from URL:', currentProfilePic);
      return false;
    }

    const fileId = match[1];
    console.log('Extracted file ID:', fileId);

    // Generate view URL
    const viewUrl = storage.getFileView(APP_BUCKET_ID, fileId).toString();
    console.log('New view URL:', viewUrl);

    // Update user document
    await databases.updateDocument(
      DATABASE_ID,
      USER_COLLECTION_ID,
      userDoc.$id,
      { profile_pic: viewUrl }
    );

    console.log('✅ Successfully switched to view URL');
    return true;

  } catch (error: unknown) {
    console.error('Failed to switch to view URL:', (error as Error)?.message ?? error);
    return false;
  }

}

// Auto-run in browser
if (typeof window !== 'undefined') {
  console.log('🚀 View URL switcher available');
  console.log('Run switchToViewUrl() to switch from preview to view URL');
}