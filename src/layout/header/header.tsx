import React, { useState, useEffect, useCallback, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/router";
import {
  AppBar,
  Toolbar,
  IconButton,
  Box,
  Button,
  Container,
  useMediaQuery,
  useTheme,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Divider,
  Typography,
  Avatar,
  Menu,
  MenuItem,
  Skeleton,
  Fade,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import PersonIcon from "@mui/icons-material/Person";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import LogoutIcon from "@mui/icons-material/Logout";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { toast } from "sonner";
import { account, databases, DATABASE_ID, USER_COLLECTION_ID } from "../../../lib/serverconfig";
import { Query } from "appwrite";
import { getProfilePictureUrl, getInitials } from "../../../lib/profilePictureUtils";
import { getCurrentUser, clearAuth } from "../../../lib/authUtils";


// Types
interface NavigationItem {
  label: string;
  path: string;
  external?: boolean;
}

interface HeaderProps {
  className?: string;
}

interface UserData {
  $id: string;
  email: string;
  name: string;
  profile_pic?: string | null;
  firstName?: string;
  lastName?: string;
}

// Constants
const NAVIGATION_ITEMS: NavigationItem[] = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "Departments", path: "/departments" },
  { label: "Contact Us", path: "/contact" },
];

const LOGO_CONFIG = {
  src: "/images/logo.png",
  alt: "Doccure Medical Platform",
  desktop: { width: 185, height: 30 },
  mobile: { width: 140, height: 40 },
};

const DRAWER_WIDTH = 280;

const Header: React.FC<HeaderProps> = ({ className }) => {
  const router = useRouter();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [user, setUser] = useState<UserData | null>(null);
  const [userMenuAnchor, setUserMenuAnchor] = useState<null | HTMLElement>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [avatarError, setAvatarError] = useState(false);

  const handleDrawerToggle = useCallback((open: boolean) => {
    setDrawerOpen(open);
  }, []);

  const handleDrawerClose = useCallback(() => {
    setDrawerOpen(false);
  }, []);

  const isActivePage = useCallback(
    (path: string): boolean => {
      return router.pathname === path || (path !== "/" && !!router.pathname && !!router.pathname.startsWith(path));
    },
    [router.pathname]
  );

  // Check authentication and fetch user data
  const checkAuthAndFetchUser = useCallback(async () => {
    try {
      setIsLoading(true);

      // Get current user (returns null if not authenticated)
      const res = await getCurrentUser();
      if (!res) {
        setUser(null);
        clearAuth(); // Clear any stale auth data
        return;
      }

      // Verify session is still valid
      try {
        await account.getSession('current');
      } catch (sessionError) {
        console.warn('Session expired:', sessionError);
        clearAuth();
        setUser(null);
        return;
      }

      // Fetch user profile from database
      const profileDoc = await databases.listDocuments(
        DATABASE_ID,
        USER_COLLECTION_ID,
        [Query.equal("user_id", res.$id)]
      );

      if (!profileDoc.documents.length) {
        console.warn('User profile not found in database');
        clearAuth();
        setUser(null);
        return;
      }

      const profile = profileDoc.documents[0];
      let profilePicUrl = getProfilePictureUrl(profile?.profile_pic);
      // Append cache-busting timestamp when presenting in header to force reloads after updates
      if (profilePicUrl) {
        const sep = profilePicUrl.includes('?') ? '&' : '?';
        profilePicUrl = `${profilePicUrl}${sep}ts=${Date.now()}`;
      }

      const userData: UserData = {
        $id: res.$id,
        email: res.email,
        name: profile?.First_name && profile?.Last_name
          ? `${profile.First_name} ${profile.Last_name}`.trim()
          : res.name || res.email?.split('@')[0] || 'User',
        profile_pic: profilePicUrl,
        firstName: profile?.First_name,
        lastName: profile?.Last_name,
      };

      setUser(userData);
      setAvatarError(false);

    } catch (error) {
      console.error('Error fetching user data:', error);
      clearAuth(); // Clear auth data on any error
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    // Initial auth check
    checkAuthAndFetchUser();

    // Set up periodic checks (every 5 minutes)
    const intervalId = setInterval(checkAuthAndFetchUser, 5 * 60 * 1000);

    // Check on route changes
    const handleRouteChange = () => checkAuthAndFetchUser();
    router.events.on("routeChangeComplete", handleRouteChange);

    // Check on visibility change (when user returns to tab)
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        checkAuthAndFetchUser();
      }
    };
    // Listen for profile updates from other pages (upload/registration)
    const handleProfileUpdated = () => {
      checkAuthAndFetchUser();
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('profileUpdated', handleProfileUpdated);

    // Cleanup
    return () => {
      clearInterval(intervalId);
      router.events.off("routeChangeComplete", handleRouteChange);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('profileUpdated', handleProfileUpdated);
    };
  }, [router.events, checkAuthAndFetchUser]);


  // Handle avatar loading errors
  const handleAvatarError = useCallback(
    (event: React.SyntheticEvent<HTMLImageElement, Event>) => {
      const failedSrc = event.currentTarget.src || '';
      console.warn('Profile picture failed to load:', failedSrc, {
        user: user?.email,
        issue: 'File exists but has restrictive permissions that override bucket permissions.',
        fileId: '68b69b7b0010544b58b3',
        fileName: 'images.jpg',
        solution: 'Fix file permissions in Appwrite Console: Storage → Bucket → File → Permissions → Add "read(any)" permission.'
      });
      setAvatarError(true);
    },
    [user]
  );


  // Memoized avatar component for better performance
  const UserAvatar = useMemo(() => {
    if (!user) return null;

    const avatarSrc = !avatarError && user.profile_pic ? user.profile_pic : null;
    const fallbackText = getInitials(user.name, user.email);


    return (
      <Avatar
        sx={{
          width: 28,
          height: 28,
          mr: 1,
          background: avatarSrc ? "transparent" : "linear-gradient(135deg, #4CAF50 0%, #2E7D32 100%)",
          fontSize: "0.8rem",
          fontWeight: 600,
          border: avatarSrc ? "2px solid rgba(255,255,255,0.8)" : "none",
          boxShadow: avatarSrc ? "0 2px 8px rgba(0,0,0,0.15)" : "none",
        }}
        src={avatarSrc || undefined}
        onError={handleAvatarError}
        slotProps={{
          img: {
            style: { objectFit: 'cover' },
            crossOrigin: 'anonymous'
          }
        }}
      >
        {!avatarSrc && fallbackText}
      </Avatar>
    );
  }, [user, avatarError, handleAvatarError]);

  const handleLogout = async () => {
    try {
      setUserMenuAnchor(null);
      handleDrawerClose();

      await account.deleteSession("current");
      clearAuth();

      setUser(null);
      setAvatarError(false);

      toast.success("Logged out successfully");
      router.push("/");
    } catch (error) {
      console.error('Logout error:', error);
      toast.error("Error logging out");
    }
  };

  const handleBookAppointment = useCallback((e: React.MouseEvent) => {
    e.preventDefault(); // Prevent default behavior
    e.stopPropagation(); // Stop event propagation

    if (!user) {
      toast.warning("Please login to continue", {
        description: "You need to be logged in to book an appointment",
        action: {
          label: "Login",
          onClick: () => router.push("/login"),
        },
        duration: 5000,
      });
    } else {
      router.push("/appoint");
    }
  }, [user, router]);

  const renderNavigationButton = (item: NavigationItem) => {
    const isActive = isActivePage(item.path);

    return (
      <Button
        key={item.label}
        component={Link}
        href={item.path}
        sx={{
          position: "relative",
          color: isActive ? "primary.main" : "text.secondary",
          fontWeight: isActive ? 700 : 500,
          textTransform: "none",
          fontSize: "0.95rem",
          px: 2.5,
          py: 1,
          borderRadius: 2,
          transition: "all 0.25s ease-in-out",
          "&:hover": {
            color: "primary.main",
            backgroundColor: "rgba(25,118,210,0.06)",
            transform: "translateY(-2px)",
          },
          "&::after": {
            content: '""',
            position: "absolute",
            bottom: -3,
            left: "50%",
            transform: "translateX(-50%)",
            width: isActive ? "70%" : "0%",
            height: "3px",
            borderRadius: "2px",
            background: "linear-gradient(90deg, #1976d2, #42a5f5)",
            transition: "width 0.3s ease",
          },
          "&:hover::after": {
            width: "70%",
          },
        }}
      >
        {item.label}
      </Button>
    );
  };

  const renderActionButtons = () => (
    <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
      <Button
        onClick={handleBookAppointment}
        variant="contained"
        size="medium"
        sx={{
          borderRadius: "",
          textTransform: "none",
          fontWeight: 600,
          px: 3,
          py: 1,
          fontSize: "0.875rem",
          background: "linear-gradient(135deg, #4CAF50 0%, #2E7D32 100%)",
          boxShadow: "0 2px 8px rgba(76, 175, 80, 0.3)",
          "&:hover": {
            background: "linear-gradient(135deg, #45a049 0%, #1B5E20 100%)",
            boxShadow: "0 4px 12px rgba(76, 175, 80, 0.4)",
            transform: "translateY(-1px)",
          },
          transition: "all 0.2s ease-in-out",
        }}
      >
        Book Appointment
      </Button>

      {isLoading ? (
        <Skeleton
          variant="rectangular"
          width={120}
          height={40}
          sx={{ borderRadius: 2 }}
        />
      ) : user ? (
        <Fade in={true} timeout={300}>
          <Button
            onClick={(e) => setUserMenuAnchor(e.currentTarget)}
            endIcon={<KeyboardArrowDownIcon />}
            sx={{
              color: "primary.main",
              textTransform: "none",
              fontWeight: 600,
              px: 2,
              py: 1,
              borderRadius: 2,
              border: "1px solid rgba(0, 0, 0, 0.12)",
              "&:hover": {
                backgroundColor: "rgba(25, 118, 210, 0.04)",
                transform: "translateY(-1px)",
              },
              transition: "all 0.2s ease-in-out",
            }}
          >
            {UserAvatar}
            {user.name || "User"}
          </Button>
        </Fade>
      ) : (
        <Fade in={true} timeout={300}>
          <Box sx={{ display: "flex", gap: 1.5 }}>
            <Button
              component={Link}
              href="/login"
              variant="outlined"
              size="medium"
              sx={{
                borderRadius: 2,
                textTransform: "none",
                fontWeight: 600,
                px: 3,
                py: 1,
                fontSize: "0.875rem",
                borderWidth: "1.5px",
                borderColor: "primary.main",
                color: "primary.main",
                "&:hover": {
                  borderWidth: "1.5px",
                  backgroundColor: "rgba(25, 118, 210, 0.04)",
                  transform: "translateY(-1px)",
                },
                transition: "all 0.2s ease-in-out",
              }}
            >
              Login
            </Button>
            <Button
              component={Link}
              href="/register"
              variant="contained"
              size="medium"
              sx={{
                borderRadius: 2,
                textTransform: "none",
                fontWeight: 600,
                px: 3,
                py: 1,
                fontSize: "0.875rem",
                background: "linear-gradient(135deg, #1976d2 0%, #0d47a1 100%)",
                boxShadow: "0 2px 8px rgba(25, 118, 210, 0.3)",
                "&:hover": {
                  background: "linear-gradient(135deg, #1565c0 0%, #0a3b8c 100%)",
                  boxShadow: "0 4px 12px rgba(25, 118, 210, 0.4)",
                  transform: "translateY(-1px)",
                },
                transition: "all 0.2s ease-in-out",
              }}
            >
              Register
            </Button>
          </Box>
        </Fade>
      )}

      {/* Enhanced User Menu */}
      <Menu
        anchorEl={userMenuAnchor}
        open={Boolean(userMenuAnchor)}
        onClose={() => setUserMenuAnchor(null)}
        PaperProps={{
          elevation: 8,
          sx: {
            mt: 1,
            borderRadius: 2,
            minWidth: 200,
            boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
            border: "1px solid rgba(0,0,0,0.08)",
          },
        }}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
      >
        {user && [
          <Box key="user-info" sx={{ px: 2, py: 1.5, borderBottom: "1px solid rgba(0,0,0,0.08)" }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
              {UserAvatar}
              <Box>
                <Typography variant="body2" fontWeight={600} color="text.primary">
                  {user.name}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {user.email}
                </Typography>
              </Box>
            </Box>
          </Box>,

          <MenuItem
            key="profile"
            onClick={() => {
              setUserMenuAnchor(null);
              router.push("/profile");
            }}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              py: 1.5,
              fontSize: "0.9rem",
              "&:hover": { backgroundColor: "rgba(25, 118, 210, 0.04)" }
            }}
          >
            <PersonIcon fontSize="small" color="primary" />
            Profile Settings
          </MenuItem>,

          <MenuItem
            key="appointments"
            onClick={() => {
              setUserMenuAnchor(null);
              router.push("/appointmentpage");
            }}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              py: 1.5,
              fontSize: "0.9rem",
              "&:hover": { backgroundColor: "rgba(25, 118, 210, 0.04)" }
            }}
          >
            <CalendarMonthIcon fontSize="small" color="primary" />
            My Appointments
          </MenuItem>,

          <Divider key="divider" />,

          <MenuItem
            key="logout"
            onClick={handleLogout}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              py: 1.5,
              fontSize: "0.9rem",
              color: "error.main",
              "&:hover": { backgroundColor: "rgba(211, 47, 47, 0.04)" }
            }}
          >
            <LogoutIcon fontSize="small" />
            Sign Out
          </MenuItem>
        ]}
      </Menu>
    </Box>
  );

  const renderMobileDrawer = () => (
    <Drawer
      anchor="left"
      open={drawerOpen}
      onClose={handleDrawerClose}
      sx={{ "& .MuiDrawer-paper": { width: DRAWER_WIDTH, boxShadow: "0 8px 32px rgba(0, 0, 0, 0.12)" } }}
    >
      <Box sx={{ display: "flex", flexDirection: "column", height: "100%" }}>
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", p: 2, borderBottom: "1px solid", borderColor: "divider" }}>
          <Image
            src={LOGO_CONFIG.src}
            alt={LOGO_CONFIG.alt}
            width={isMobile ? LOGO_CONFIG.mobile.width : LOGO_CONFIG.desktop.width}
            height={isMobile ? LOGO_CONFIG.mobile.height : LOGO_CONFIG.desktop.height}
            priority
            style={{
              width: isMobile ? LOGO_CONFIG.mobile.width : LOGO_CONFIG.desktop.width,
              height: "auto",
            }}
          />

          <IconButton onClick={handleDrawerClose} size="small" sx={{ color: "text.secondary" }}>
            <CloseIcon />
          </IconButton>
        </Box>

        <List sx={{ flex: 1, py: 2 }}>
          {NAVIGATION_ITEMS.map((item) => {
            const isActive = isActivePage(item.path);
            return (
              <ListItem key={item.label} disablePadding sx={{ mb: 0.5 }}>
                <ListItemButton
                  component={Link}
                  href={item.path}
                  onClick={handleDrawerClose}
                  selected={isActive}
                  sx={{
                    mx: 1,
                    borderRadius: 1,
                    "&.Mui-selected": {
                      backgroundColor: "rgba(25, 118, 210, 0.08)",
                      "&:hover": { backgroundColor: "rgba(25, 118, 210, 0.12)" },
                    },
                  }}
                >
                  <ListItemText
                    primary={item.label}
                    primaryTypographyProps={{
                      fontFamily: "'Inter', 'Roboto', sans-serif",
                      fontWeight: isActive ? 600 : 500,
                      color: isActive ? "primary.main" : "text.primary",
                      fontSize: "0.9rem",
                    }}
                  />
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>

        <Divider />

        <Box sx={{ p: 2 }}>
          <Button
            fullWidth
            onClick={(e) => {
              handleDrawerClose();
              handleBookAppointment(e);
            }}
            variant="contained"
            sx={{
              mb: 1.5,
              borderRadius: 2,
              textTransform: "none",
              fontWeight: 600,
              py: 1.2,
              background: "linear-gradient(135deg, #4CAF50 0%, #2E7D32 100%)",
              boxShadow: "0 2px 8px rgba(76, 175, 80, 0.3)",
              "&:hover": {
                background: "linear-gradient(135deg, #45a049 0%, #1B5E20 100%)",
                boxShadow: "0 4px 12px rgba(76, 175, 80, 0.4)",
              },
            }}
          >
            Book Appointment
          </Button>

          {isLoading ? (
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2, p: 1 }}>
              <Skeleton variant="rectangular" width="100%" height={60} sx={{ borderRadius: 2 }} />
              <Skeleton variant="rectangular" width="100%" height={40} sx={{ borderRadius: 2 }} />
            </Box>
          ) : user ? (
            <>
              <MenuItem
                onClick={() => {
                  handleDrawerClose();
                  router.push("/profile");
                }}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1.5,
                  py: 1.5,
                  fontSize: "0.9rem",
                  mx: 1,
                  borderRadius: 1,
                  "&:hover": { backgroundColor: "rgba(25, 118, 210, 0.04)" }
                }}
              >
                <PersonIcon fontSize="small" color="primary" />
                Profile Settings
              </MenuItem>

              <MenuItem
                onClick={() => {
                  handleDrawerClose();
                  router.push("/appointmentpage");
                }}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1.5,
                  py: 1.5,
                  fontSize: "0.9rem",
                  mx: 1,
                  borderRadius: 1,
                  "&:hover": { backgroundColor: "rgba(25, 118, 210, 0.04)" }
                }}
              >
                <CalendarMonthIcon fontSize="small" color="primary" />
                My Appointments
              </MenuItem>

              <Divider sx={{ my: 1 }} />

              <Box sx={{ display: "flex", alignItems: "center", mb: 2, gap: 1.5, p: 1, borderRadius: 2, backgroundColor: "rgba(25, 118, 210, 0.04)" }}>
                <Avatar
                  sx={{
                    background: (!avatarError && user.profile_pic) ? "transparent" : "linear-gradient(135deg, #4CAF50 0%, #2E7D32 100%)",
                    width: 40,
                    height: 40,
                    border: (!avatarError && user.profile_pic) ? "2px solid rgba(255,255,255,0.8)" : "none",
                    boxShadow: (!avatarError && user.profile_pic) ? "0 2px 8px rgba(0,0,0,0.15)" : "none",
                  }}
                  src={(!avatarError && user.profile_pic) ? user.profile_pic : undefined}
                  onError={handleAvatarError}
                  slotProps={{
                    img: {
                      style: { objectFit: 'cover' },
                      crossOrigin: 'anonymous'
                    }
                  }}
                >
                  {(!user.profile_pic || avatarError) && getInitials(user.name, user.email)}
                </Avatar>
                <Box>
                  <Typography variant="body1" fontWeight={600} color="text.primary">
                    {user.name || "User"}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {user.email}
                  </Typography>
                </Box>
              </Box>

              <Button
                fullWidth
                variant="outlined"
                onClick={handleLogout}
                startIcon={<LogoutIcon />}
                sx={{
                  borderRadius: 2,
                  textTransform: "none",
                  fontWeight: 600,
                  py: 1.2,
                  borderWidth: "1.5px",
                  color: "error.main",
                  borderColor: "error.main",
                  "&:hover": {
                    borderWidth: "1.5px",
                    backgroundColor: "rgba(211, 47, 47, 0.04)",
                    borderColor: "error.main",
                  }
                }}
              >
                Sign Out
              </Button>
            </>
          ) : (
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              <Button
                fullWidth
                component={Link}
                href="/login"
                variant="outlined"
                onClick={handleDrawerClose}
                sx={{
                  borderRadius: 2,
                  textTransform: "none",
                  fontWeight: 600,
                  py: 1.2,
                  borderWidth: "1.5px",
                  "&:hover": { borderWidth: "1.5px" }
                }}
              >
                Login
              </Button>
              <Button
                fullWidth
                component={Link}
                href="/register"
                variant="contained"
                onClick={handleDrawerClose}
                sx={{
                  borderRadius: 2,
                  textTransform: "none",
                  fontWeight: 600,
                  py: 1.2,
                  background: "linear-gradient(135deg, #1976d2 0%, #0d47a1 100%)",
                  boxShadow: "0 2px 8px rgba(25, 118, 210, 0.3)"
                }}
              >
                Register
              </Button>
            </Box>
          )}
        </Box>
      </Box>
    </Drawer>
  );

  return (
    <>
      <AppBar position="fixed" className={className} sx={{ backgroundColor: "background.paper", boxShadow: "0 1px 3px rgba(0,0,0,0.1),0 1px 2px rgba(0,0,0,0.06)", borderBottom: "1px solid", borderColor: "divider", backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)" }}>
        <Container maxWidth="xl">
          <Toolbar disableGutters sx={{ minHeight: { xs: 60, md: 70 }, display: "flex", justifyContent: "space-between", alignItems: "center", py: { xs: 1, md: 1.5 } }}>
            <Box sx={{ display: "flex", alignItems: "center", flexShrink: 0 }}>
              <Link href="/" style={{ display: "flex", alignItems: "center", textDecoration: "none" }}>
                <Image
                  src={LOGO_CONFIG.src}
                  alt={LOGO_CONFIG.alt}
                  width={isMobile ? LOGO_CONFIG.mobile.width : LOGO_CONFIG.desktop.width}
                  height={isMobile ? LOGO_CONFIG.mobile.height : LOGO_CONFIG.desktop.height}
                  priority
                  style={{
                    width: isMobile ? LOGO_CONFIG.mobile.width : LOGO_CONFIG.desktop.width,
                    height: "auto",
                  }}
                />
              </Link>
            </Box>

            {!isMobile && <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, flex: 1, justifyContent: "center", mx: 4 }}>{NAVIGATION_ITEMS.map(renderNavigationButton)}</Box>}

            {!isMobile && renderActionButtons()}

            {isMobile && (
              <IconButton size="large" edge="end" color="primary" aria-label="open navigation menu" onClick={() => handleDrawerToggle(true)} sx={{ "&:hover": { backgroundColor: "rgba(25, 118, 210, 0.04)" } }}>
                <MenuIcon />
              </IconButton>
            )}
          </Toolbar>
        </Container>
      </AppBar>

      {renderMobileDrawer()}

      {/* <Toolbar sx={{ minHeight: { xs: 44, md: 29 } }} /> */}
      <Toolbar />
    </>
  );
};

export default Header;










