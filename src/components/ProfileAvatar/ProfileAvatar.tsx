import React, { useState, useEffect } from 'react';
import { Avatar, Box, CircularProgress } from '@mui/material';
import { Person } from '@mui/icons-material';
import { getProfilePictureUrl, getProfilePictureViewUrl, getInitials } from '../../../lib/profilePictureUtils';
import type { SxProps, Theme } from '@mui/material/styles';

interface ProfileAvatarProps {
  profilePic?: string | null;
  firstName?: string;
  lastName?: string;
  email?: string;
  size?: number;
  sx?: SxProps<Theme>;
}

export default function ProfileAvatar({
  profilePic,
  firstName = '',
  lastName = '',
  email = '',
  size = 100,
  sx = {}
}: ProfileAvatarProps) {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [imageError, setImageError] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const processProfilePic = async () => {
      if (!profilePic) {
        setImageUrl(null);
        setImageError(false);
        return;
      }

      setLoading(true);
      setImageError(false);

      try {
        const processedUrl = getProfilePictureUrl(profilePic);
        console.log('ProfileAvatar - Raw:', profilePic);
        console.log('ProfileAvatar - Processed:', processedUrl);

        if (typeof processedUrl === 'string' && processedUrl.length > 0) {
          // Test if the URL is accessible
          const img = new Image();
          // For blob/data URLs do not set crossOrigin (not applicable)
           if (
            !processedUrl.startsWith('blob:') &&
            !processedUrl.startsWith('data:')
          ) {
            img.crossOrigin = 'anonymous';
          }


          let triedFallback = false;
          img.onload = () => {
            setImageUrl(processedUrl);
            setImageError(false);
            setLoading(false);
            console.log('ProfileAvatar - Image loaded successfully');
          };
          img.onerror = async () => {
            console.warn('ProfileAvatar - Image failed to load:', processedUrl);
            // Try to generate a view URL fallback (if input was a preview or partial URL)
            try {
              // If original profilePic was a blob or data URL, there's no meaningful fallback
              if (
                typeof profilePic === 'string' &&
                !profilePic.startsWith('blob:') &&
                !profilePic.startsWith('data:') &&
                !triedFallback
              ) {
                const fallback = getProfilePictureViewUrl(profilePic);
                if (fallback) {
                  triedFallback = true;
                  // append cache-buster
                  const sep = fallback.includes('?') ? '&' : '?';
                  const fb = `${fallback}${sep}ts=${Date.now()}`;
                  const img2 = new Image();
                  img2.crossOrigin = 'anonymous';
                  img2.onload = () => {
                    setImageUrl(fb);
                    setImageError(false);
                    setLoading(false);
                    console.log('ProfileAvatar - Fallback image loaded successfully');
                  };
                  img2.onerror = () => {
                    console.warn('ProfileAvatar - Fallback image also failed:', fb);
                    setImageUrl(null);
                    setImageError(true);
                    setLoading(false);
                  };
                  img2.src = fb;
                  return;
                }
              }
            } catch (err) {
              console.warn('ProfileAvatar - Error while attempting fallback:', err);
            }

            setImageUrl(null);
            setImageError(true);
            setLoading(false);
          };
          img.src = processedUrl;
        } else {
          setImageUrl(null);
          setImageError(true);
          setLoading(false);
        }
      } catch (error) {
        console.error('ProfileAvatar - Error processing profile picture:', error);
        setImageUrl(null);
        setImageError(true);
        setLoading(false);
      }
    };

    processProfilePic();
  }, [profilePic]);

  const fullName = `${firstName} ${lastName}`.trim();
  const initials = getInitials(fullName, email);

  if (loading) {
    return (
      <Box
        sx={{
          width: size,
          height: size,
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: 'grey.200',
          ...sx
        }}
      >
        <CircularProgress size={size * 0.4} />
      </Box>
    );
  }

  return (
    <Avatar
      sx={{
        width: size,
        height: size,
        fontSize: size * 0.25,
        fontWeight: 300,
        backgroundColor: imageUrl && !imageError ? 'transparent' : 'primary.main',
        ...sx
      }}
      src={imageUrl && !imageError ? imageUrl : undefined}
    >
      {
        (!imageUrl || imageError) &&
        (fullName ? initials : <Person sx={{ fontSize: size * 0.4 }} />)
      }
    </Avatar>
  );
}
