import { storage, APP_BUCKET_ID } from './serverconfig';

export async function runProfilePictureDiagnostics() {
  const fileId = '68b69b7b0010544b58b3';
  
  console.log('Running Profile Picture Diagnostics...');
  console.log('File ID:', fileId);
  console.log('Bucket ID:', APP_BUCKET_ID);
  
  try {
    // Get file info
    console.log('\n Test 1: Getting file information...');
    const fileInfo = await storage.getFile(APP_BUCKET_ID, fileId);
    console.log('File exists:', {
      name: fileInfo.name,
      size: fileInfo.sizeOriginal,
      permissions: fileInfo.$permissions,
      bucketId: fileInfo.bucketId
    });
    
    // Generate different URL formats
    console.log('\n Test 2: Testing different URL formats...');
    
    const previewUrl = storage.getFilePreview(APP_BUCKET_ID, fileId, 150, 150);
    console.log('Preview URL:', previewUrl.toString());
    
    const downloadUrl = storage.getFileDownload(APP_BUCKET_ID, fileId);
    console.log('Download URL:', downloadUrl.toString());
    
    const viewUrl = storage.getFileView(APP_BUCKET_ID, fileId);
    console.log('View URL:', viewUrl.toString());
    
    // Try to fetch the preview URL directly
    console.log('\n Test 3: Testing direct fetch...');
    try {
      const response = await fetch(previewUrl.toString());
      console.log('Direct fetch status:', response.status);
      console.log('Direct fetch headers:', Object.fromEntries(response.headers.entries()));
      
      if (response.ok) {
        console.log('Direct fetch successful');
      } else {
        console.log('Direct fetch failed:', response.statusText);
      }
    } catch (fetchError) {
      console.log('Direct fetch error:', fetchError);
    }
    
    // Check current session
    console.log('\n Test 4: Checking current session...');
    try {
      const { account } = await import('./serverconfig');
      const session = await account.getSession('current');
      console.log('Active session found:', {
        userId: session.userId,
        provider: session.provider
      });
    } catch (sessionError) {
      console.log('No active session or session error:', sessionError);
    }
    
  } catch (error: unknown) {
    if (error instanceof Error) {
    console.error('Diagnostic failed:', error.message);
    console.error('Error details:', error);
  } else {
    console.error('Diagnostic failed with non-Error type:', error);
  }
  }
}

// Auto-run in browser
if (typeof window !== 'undefined') {
  console.log(' Profile picture diagnostics available');
  console.log('Run runProfilePictureDiagnostics() to start diagnostics');
}