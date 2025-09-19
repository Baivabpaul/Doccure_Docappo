import React, { useEffect, useState } from "react";
import { Box, Button, TextField, Typography, Paper, CircularProgress, Alert, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Container, Card, CardContent, Divider, InputAdornment, useTheme, alpha, Fade, IconButton } from "@mui/material";
import { AccountCircle, Email, Home, Phone, Save, Edit, Close, Person, LocationOn, ContactPhone, PhotoCamera, Delete } from "@mui/icons-material";
import { databases, } from "../../../lib/serverconfig";
import { DATABASE_ID, USER_COLLECTION_ID } from "../../../lib/serverconfig";
import { getProfilePictureUrl, uploadProfilePicture } from "../../../lib/profilePictureUtils";
import ProfileAvatar from "../../components/ProfileAvatar";
import { getCurrentUser } from "../../../lib/authUtils";
import { switchToViewUrl } from "../../../lib/switchToViewUrl";
import { Query } from "appwrite";
import Header from "@/layout/header/header";
import Footer from "@/layout/footer/footer";

export default function ProfilePage() {
  const theme = useTheme();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [userDocId, setUserDocId] = useState<string | null>(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [editMode, setEditMode] = useState(false);

  // Profile fields
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [phoneNo, setPhoneNo] = useState("");
  const [profilePic, setProfilePic] = useState<string | null>(null);
  const [profilePicFile, setProfilePicFile] = useState<File | null>(null);
  const [uploadingPic, setUploadingPic] = useState(false);
  const [switchingUrl, setSwitchingUrl] = useState(false);

  // Fetch logged-in user + their profile document
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        setError(null);

        // Get current authenticated user
        const user = await getCurrentUser();
        if (!user) {
          setError("Please login to access your profile.");
          setLoading(false);
          return;
        }

        // Fetch corresponding user document from collection
        const res = await databases.listDocuments(
          DATABASE_ID,
          USER_COLLECTION_ID,
          [Query.equal("user_id", user.$id)]
        );

        if (res.total > 0) {
          const doc = res.documents[0];
          setUserDocId(doc.$id);
          setFirstName(doc.First_name || "");
          setLastName(doc.Last_name || "");
          setEmail(doc.email || "");
          setAddress(doc.address || "");
          setPhoneNo(doc.phone_no || "");

          // Enhanced profile picture URL processing
          const profilePicUrl = getProfilePictureUrl(doc.profile_pic);
          console.log('Raw profile_pic from DB:', doc.profile_pic);
          console.log('Processed profile_pic URL:', profilePicUrl);
          setProfilePic(profilePicUrl);
        } else {
          setError("User profile not found in collection.");
        }
      } catch (err: unknown) {
        if (err instanceof Error) {
          setError(err.message);
        } else if (typeof err === "object" && err !== null && "code" in err) {
          // For Appwrite's error objects that may have `code`
          const e = err as { code?: number; message?: string };
          if (e.code === 401) {
            setError("Session expired. Please login again.");
          } else {
            setError(e.message ?? "An unexpected error occurred");
          }
        } else {
          setError("An unexpected error occurred");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  // Open confirmation dialog
  const handleSaveClick = () => {
    setOpenDialog(true);
  };

  // Close confirmation dialog
  const handleDialogClose = () => {
    setOpenDialog(false);
  };

  // Handle profile picture file selection
  const handleProfilePicChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Validate file type
      if (!file.type || !file.type.startsWith('image/')) {
        setError('Please select a valid image file');
        return;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setError('Image size must be less than 5MB');
        return;
      }

      setProfilePicFile(file);
      // Create preview URL
      const previewUrl = URL.createObjectURL(file);
      setProfilePic(previewUrl);
    }
  };

  // Remove profile picture
  const handleRemoveProfilePic = () => {
    setProfilePic(null);
    setProfilePicFile(null);
    // Clear the file input
    const fileInput = document.getElementById('profile-pic-input') as HTMLInputElement;
    if (fileInput) {
      fileInput.value = '';
    }
  };

  // Switch to view URL (more reliable than preview URL)
  const handleSwitchToViewUrl = async () => {
    setSwitchingUrl(true);
    setError(null);
    try {
      const success = await switchToViewUrl();
      if (success) {
        // Refresh user data to get the new URL
        const user = await getCurrentUser();
        if (user) {
          const res = await databases.listDocuments(
            DATABASE_ID,
            USER_COLLECTION_ID,
            [Query.equal("user_id", user.$id)]
          );
          if (res.total > 0) {
            const doc = res.documents[0];
            setProfilePic(getProfilePictureUrl(doc.profile_pic));
          }
        }
        setSuccess(true);
        console.log(' Successfully switched to view URL');
      } else {
        setError('Failed to switch to view URL');
      }
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(`Failed to switch URL: ${err.message}`);
        console.error("Failed to switch to view URL:", err);
      } else {
        setError("Failed to switch to view URL");
        console.error("Failed to switch to view URL:", err);
      }
    } finally {
      setSwitchingUrl(false);
    }
  };

  // Update user profile after confirmation
  const handleConfirmSave = async () => {
    setOpenDialog(false);
    if (!userDocId) return;

    try {
      setSaving(true);
      setError(null);
      setSuccess(false);

      let finalProfilePicUrl = profilePic;

      // Upload new profile picture if selected
      if (profilePicFile) {
        try {
          setUploadingPic(true);
          const user = await getCurrentUser();
          if (!user) {
            throw new Error('User not authenticated');
          }
          finalProfilePicUrl = await uploadProfilePicture(profilePicFile, user.$id);
        } catch (uploadError) {
          console.error('Profile picture upload failed:', uploadError);
          setError('Failed to upload profile picture. Other changes will still be saved.');
          // Preserve the existing profile_pic from the database instead of storing the local blob preview
          try {
            const existingDoc = await databases.getDocument(DATABASE_ID, USER_COLLECTION_ID, userDocId!);
            finalProfilePicUrl = existingDoc.profile_pic || null;
          } catch (fetchErr) {
            console.warn('Could not fetch existing user document to preserve profile_pic:', fetchErr);
            finalProfilePicUrl = null;
          }
        } finally {
          setUploadingPic(false);
        }
      }

      await databases.updateDocument(
        DATABASE_ID,
        USER_COLLECTION_ID,
        userDocId,
        {
          First_name: firstName,
          Last_name: lastName,
          address: address,
          phone_no: phoneNo,
          profile_pic: finalProfilePicUrl || null,
        }
      );

      // Update local state with final URL
      setProfilePic(finalProfilePicUrl);
      setProfilePicFile(null);
      setSuccess(true);
      setEditMode(false);
      // Notify other parts of app to refresh profile avatars
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new Event('profileUpdated'));
      }
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Failed to update profile");
      }
    } finally {
      setSaving(false);
      setUploadingPic(false);
    }
  };

  const toggleEditMode = () => {
    setEditMode(!editMode);
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh" sx={{ background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`, color: 'white' }}>
        <Box textAlign="center">
          <CircularProgress size={60} thickness={4} sx={{ color: 'white', mb: 2 }} />
          <Typography variant="h6" fontWeight="300">
            Loading your profile...
          </Typography>
        </Box>
      </Box>
    );
  }

  return (
    <>
      <Header />
      <Box sx={{ minHeight: '100vh', background: `linear-gradient(135deg, ${alpha(theme.palette.background.default, 0.98)} 0%, ${alpha(theme.palette.grey[50], 0.95)} 100%)`, py: 6, px: 2 }}>
        <Container maxWidth="lg">
          <Fade in={true} timeout={800}>
            <Box>
              <Typography variant="h4" component="h1" fontWeight="500" textAlign="center" color="text.primary" gutterBottom sx={{ mb: 4, letterSpacing: '-0.5px' }}>
                Profile Management
              </Typography>
              <Typography variant="body1" textAlign="center" color="text.secondary" sx={{ mb: 6 }}>
                View and manage your personal information
              </Typography>

              <Box display="flex" flexDirection={{ xs: 'column', md: 'row' }} justifyContent="center" gap={4}>
                {/* Profile Card */}
                <Box width={{ xs: '100%', md: '35%' }} maxWidth={400}>
                  <Card elevation={2} sx={{ borderRadius: 2, overflow: 'hidden', background: theme.palette.background.paper, border: `1px solid ${alpha(theme.palette.divider, 0.1)}`, transition: 'all 0.3s ease', '&:hover': { boxShadow: theme.shadows[4] } }}>
                    <Box sx={{ height: 100, background: `linear-gradient(90deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)` }} />
                    <Box display="flex" justifyContent="center" mt={-7}>
                      <Box position="relative">
                        <ProfileAvatar profilePic={profilePic} firstName={firstName} lastName={lastName} email={email} size={100} sx={{ border: `4px solid ${theme.palette.background.paper}`, boxShadow: theme.shadows[3] }} />
                        {editMode && (
                          <Box sx={{ position: 'absolute', bottom: -5, right: -5, display: 'flex', gap: 0.5 }}>
                            <input id="profile-pic-input" type="file" accept="image/*" style={{ display: 'none' }} onChange={handleProfilePicChange} />
                            <label htmlFor="profile-pic-input">
                              <IconButton component="span" size="small" sx={{ backgroundColor: theme.palette.primary.main, color: 'white', '&:hover': { backgroundColor: theme.palette.primary.dark, }, boxShadow: theme.shadows[2] }}>
                                <PhotoCamera fontSize="small" />
                              </IconButton>
                            </label>
                            {profilePic && (
                              <IconButton size="small" onClick={handleRemoveProfilePic} sx={{ backgroundColor: theme.palette.error.main, color: 'white', '&:hover': { backgroundColor: theme.palette.error.dark, }, boxShadow: theme.shadows[2] }}>
                                <Delete fontSize="small" />
                              </IconButton>
                            )}
                          </Box>
                        )}
                        {uploadingPic && (
                          <Box sx={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.5)', borderRadius: '50%' }}>
                            <CircularProgress size={30} sx={{ color: 'white' }} />
                          </Box>
                        )}
                      </Box>
                    </Box>
                    <CardContent sx={{ textAlign: 'center', mt: 2, px: 3 }}>
                      <Typography variant="h6" fontWeight="500" gutterBottom>
                        {firstName} {lastName}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" paragraph sx={{ mb: 3 }}>
                        {email}
                      </Typography>
                      <Box mt={3}>
                        <Button variant={editMode ? "outlined" : "contained"} color="primary" startIcon={editMode ? <Close /> : <Edit />} onClick={toggleEditMode} fullWidth sx={{ mb: 2, borderRadius: 2, py: 1, textTransform: 'none', fontWeight: 500 }}>
                          {editMode ? "Discard Changes" : "Edit Profile"}
                        </Button>
                        {editMode && (
                          <Button variant="contained" color="secondary" startIcon={saving ? <CircularProgress size={16} /> : <Save />} onClick={handleSaveClick} disabled={saving} fullWidth sx={{ borderRadius: 2, py: 1, textTransform: 'none', fontWeight: 500, mb: 1 }}>
                            {saving ? "Saving..." : "Save Changes"}
                          </Button>
                        )}
                        {profilePic && (
                          <Button variant="outlined" color="info" startIcon={switchingUrl ? <CircularProgress size={16} /> : <PhotoCamera />} onClick={handleSwitchToViewUrl} disabled={switchingUrl} fullWidth sx={{ borderRadius: 2, py: 1, textTransform: 'none', fontWeight: 500 }}>
                            {switchingUrl ? "Switching..." : "Switch to View URL"}
                          </Button>
                        )}
                      </Box>
                    </CardContent>
                  </Card>
                </Box>

                {/* Profile Form */}
                <Box width={{ xs: '100%', md: '65%' }} flexGrow={1}>
                  <Paper elevation={0} sx={{ p: 4, borderRadius: 2, background: theme.palette.background.paper, border: `1px solid ${alpha(theme.palette.divider, 0.1)}` }}>
                    {error && (
                      <Alert severity="error" sx={{ mb: 3, borderRadius: 2, alignItems: 'center' }} onClose={() => setError(null)}>
                        {error}
                      </Alert>
                    )}
                    {success && (
                      <Alert severity="success" sx={{ mb: 3, borderRadius: 2, alignItems: 'center' }} onClose={() => setSuccess(false)}>
                        Profile updated successfully!
                      </Alert>
                    )}

                    <Box display="flex" alignItems="center" mb={3}>
                      <Person sx={{ mr: 1.5, color: 'primary.main', fontSize: 28 }} />
                      <Typography variant="h6" fontWeight="500" color="text.primary">
                        Personal Information
                      </Typography>
                    </Box>

                    <Box display="flex" flexDirection={{ xs: 'column', sm: 'row' }} gap={3} mb={4}>
                      <Box width={{ xs: '100%', sm: '50%' }}>
                        <TextField label="First Name" value={firstName} onChange={(e) => setFirstName(e.target.value)} margin="normal" fullWidth disabled={!editMode} InputProps={{ startAdornment: (<InputAdornment position="start"> <AccountCircle color={editMode ? "primary" : "disabled"} /> </InputAdornment>), }} sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2, transition: 'all 0.3s ease', } }} />
                      </Box>
                      <Box width={{ xs: '100%', sm: '50%' }}>
                        <TextField label="Last Name" value={lastName} onChange={(e) => setLastName(e.target.value)} margin="normal" fullWidth disabled={!editMode} InputProps={{ startAdornment: (<InputAdornment position="start"> <AccountCircle color={editMode ? "primary" : "disabled"} /> </InputAdornment>), }} sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2, transition: 'all 0.3s ease', } }} />
                      </Box>
                    </Box>

                    <Divider sx={{ my: 4 }} />

                    <Box display="flex" alignItems="center" mb={3}>
                      <ContactPhone sx={{ mr: 1.5, color: 'primary.main', fontSize: 28 }} />
                      <Typography variant="h6" fontWeight="500" color="text.primary">
                        Contact Information
                      </Typography>
                    </Box>

                    <TextField label="Email Address" value={email} margin="normal" fullWidth disabled InputProps={{ startAdornment: (<InputAdornment position="start"> <Email color="disabled" /> </InputAdornment>), }} sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2, }, mb: 3 }} />

                    <TextField label="Phone Number" value={phoneNo} onChange={(e) => setPhoneNo(e.target.value)} margin="normal" fullWidth disabled={!editMode} InputProps={{ startAdornment: (<InputAdornment position="start"> <Phone color={editMode ? "primary" : "disabled"} /> </InputAdornment>), }} sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2, }, mb: 3 }} />

                    <Box display="flex" alignItems="center" mb={2} mt={4}>
                      <LocationOn sx={{ mr: 1.5, color: 'primary.main', fontSize: 28 }} />
                      <Typography variant="h6" fontWeight="500" color="text.primary">
                        Address
                      </Typography>
                    </Box>

                    <TextField label="Full Address" value={address} onChange={(e) => setAddress(e.target.value)} margin="normal" fullWidth disabled={!editMode} multiline rows={3} InputProps={{ startAdornment: (<InputAdornment position="start"> <Home color={editMode ? "primary" : "disabled"} /> </InputAdornment>), }} sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2, display: "flex", alignItems: "start" } }} />
                  </Paper>
                </Box>
              </Box>
            </Box>
          </Fade>

          {/* Confirmation Dialog */}
          <Dialog open={openDialog} onClose={handleDialogClose} aria-labelledby="alert-dialog-title" aria-describedby="alert-dialog-description" PaperProps={{ sx: { borderRadius: 2, background: theme.palette.background.paper, border: `1px solid ${alpha(theme.palette.divider, 0.1)}`, maxWidth: '500px', width: '100%' } }}>
            <DialogTitle id="alert-dialog-title" sx={{ background: `linear-gradient(90deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`, color: 'white', fontWeight: '500', py: 2.5 }}>
              Confirm Changes
            </DialogTitle>
            <DialogContent sx={{ p: 3 }}>
              <DialogContentText id="alert-dialog-description" sx={{ fontSize: '1rem', color: 'text.secondary' }}>
                Are you sure you want to save these changes to your profile?
              </DialogContentText>
            </DialogContent>
            <DialogActions sx={{ p: 2, pt: 0 }}>
              <Button onClick={handleDialogClose} variant="outlined" sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 400, px: 3 }}>
                Cancel
              </Button>
              <Button onClick={handleConfirmSave} autoFocus variant="contained" color="primary" sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 500, px: 3 }}>
                Save Changes
              </Button>
            </DialogActions>
          </Dialog>
        </Container>
      </Box>
      <Footer />
    </>
  );
}