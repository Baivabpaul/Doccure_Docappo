import React, { useState } from "react";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  account,
  storage,
  databases,
  APP_BUCKET_ID,
  DATABASE_ID,
  USER_COLLECTION_ID,
  Permission,
  Role,
} from "../../../lib/serverconfig";
import { ID } from "appwrite";
import { Toaster, toast } from "sonner";
import { useRouter } from "next/router";
import Header from "@/layout/header/header";
import Footer from "@/layout/footer/footer";

import {
  Box,
  Button,
  TextField,
  Typography,
  InputAdornment,
  IconButton,
  Avatar,
  Stack,
  Card,
  CardContent,
} from "@mui/material";
import {
  Visibility,
  VisibilityOff,
  Person,
  Email,
  Lock,
  Phone,
  LocationOn,
  AddAPhoto,
} from "@mui/icons-material";

type FormValue = {
  First_name: string;
  Last_name: string;
  address: string;
  email: string;
  Password: string;
  confirmPassword: string;
  phone_no: string;
};

const schema = yup.object().shape({
  First_name: yup.string().required("Enter your First name"),
  Last_name: yup.string().required("Enter your Last name"),
  address: yup.string().required("Enter your current address"),
  email: yup.string().email("Invalid Email").required("Enter your Email address"),
  Password: yup
    .string()
    .min(8, "Password must have at least 8 characters")
    .required("Enter your Password"),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("Password")], "Passwords must match")
    .required("Confirm your password"),
  phone_no: yup
    .string()
    .min(10, "Phone number must be at least 10 digits")
    .max(10, "Phone number should not have more than 10 digits")
    .required("Enter your contact number"),
});

export default function Register() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [profilePreview, setProfilePreview] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [avatarError, setAvatarError] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormValue>({
    resolver: yupResolver(schema),
  });

  const handleProfilePicChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setAvatarError(false);
      const reader = new FileReader();
      reader.onloadend = () => setProfilePreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const onSubmit = async (data: FormValue) => {
    try {
      // 1. Check if email already exists
      try {
        const session = await account.createEmailPasswordSession(data.email, data.Password);
        if (session) {
          await account.deleteSession('current');
          toast.error("Email already registered. Please login instead.");
          router.push('/login');
          return;
        }
      } catch (error: unknown) {
        if (typeof error === "object" && error !== null && "type" in error) {
          const e = error as { type?: string };
          if (e.type !== "user_invalid_credentials") {
            throw error;
          }
        } else {
          throw error;
        }
      }

      // 2. Create account
      const user = await account.create(
        ID.unique(),
        data.email,
        data.Password,
        `${data.First_name} ${data.Last_name}`
      );

      const authUserId = user.$id;

      // 3. Create temporary session for file upload
      await account.createEmailPasswordSession(data.email, data.Password);

      // 3. Upload profile picture (if any)
      let fileUrl: string | null = null;
      if (selectedFile) {
        try {
          const uploadedFile = await storage.createFile(
            APP_BUCKET_ID,
            ID.unique(),
            selectedFile,
            [
              Permission.read(Role.any()), // Allow anyone to read the profile picture
              Permission.update(Role.user(authUserId)),
              Permission.delete(Role.user(authUserId)),
            ]
          );
          fileUrl = storage.getFileView(APP_BUCKET_ID, uploadedFile.$id).toString();
        } catch (uploadError) {
          console.error("File upload failed:", uploadError);
          toast.error(
            "Failed to upload profile picture. Registration will continue without image."
          );
        }
      }

      // 4. Save user details in database
      const documentData = {
        user_id: authUserId,
        First_name: data.First_name,
        Last_name: data.Last_name,
        email: data.email,
        address: data.address,
        phone_no: data.phone_no,
        profile_pic: fileUrl || null,
      };

      await databases.createDocument(
        DATABASE_ID,
        USER_COLLECTION_ID,
        authUserId,
        documentData
      );

      // Notify app that a profile was created/updated so UI can refresh avatars
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new Event('profileUpdated'));
      }

      // 5. Log out (registration only)
      try {
        await account.deleteSession("current");
      } catch (logoutError) {
        console.log("No session to delete",logoutError);
      }

      toast.success("Registration successful! Please login.");
      router.push("/login");

      reset();
      setSelectedFile(null);
      setProfilePreview(null);
      setAvatarError(false);
    } catch (error: unknown) {
      console.error("Registration failed:", error);
      if (typeof error === "object" && error !== null) {
        const e = error as { code?: number; message?: string };
        if (e.code === 429) {
          toast.error(
            "Too many registration attempts. Please wait a few minutes and try again.",
            { duration: 8000 }
          );
        } else {
          toast.error(e.message ?? "Registration failed");
        }
      } else {
        toast.error("Registration failed");
      }
    }
  };

  return (
    <>
      <Header />
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          p: 2,
          background: "white",
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            alignItems: "center",
            justifyContent: "center",
            maxWidth: "1100px",
            width: "100%",
            gap: 4,
          }}
        >
          <Box
            component="img"
            src="/images/registraton.png"
            alt="Patient Register"
            sx={{
              width: { xs: "80%", sm: "60%", md: "50%" },
              maxWidth: 500,
              height: "auto",
              mx: "auto",
            }}
          />

          <Card
            sx={{
              flex: 1,
              maxWidth: 500,
              width: "100%",
              borderRadius: 4,
              boxShadow: "0 12px 30px rgba(0,0,0,0.12)",
              backdropFilter: "blur(10px)",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <CardContent sx={{ p: 4, display: "flex", flexDirection: "column" }}>
              <Toaster position="top-right" />
              <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                <Typography component="h1" variant="h5" fontWeight="bold" gutterBottom>
                  REGISTRATION
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                  Please fill in the details to create your account
                </Typography>

                <Box
                  component="form"
                  onSubmit={handleSubmit(onSubmit)}
                  sx={{
                    mt: 1,
                    width: "100%",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <Stack spacing={3}>
                    {/* Profile Picture Upload */}
                    <Box sx={{ display: "flex", justifyContent: "center" }}>
                      <Box sx={{ position: "relative", display: "inline-block" }}>
                        <Avatar
                          src={!avatarError && profilePreview ? profilePreview : undefined}
                          onError={() => setAvatarError(true)}
                          sx={{ width: 100, height: 100, border: "2px dashed #ccc" }}
                        >
                          <Person sx={{ fontSize: 40 }} />
                        </Avatar>
                        <label htmlFor="profile_pic">
                          <InputAdornment
                            position="end"
                            sx={{
                              position: "absolute",
                              bottom: 0,
                              right: 0,
                              cursor: "pointer",
                            }}
                          >
                            <IconButton component="span">
                              <AddAPhoto />
                            </IconButton>
                          </InputAdornment>
                        </label>
                        <input
                          id="profile_pic"
                          type="file"
                          accept="image/*"
                          style={{ display: "none" }}
                          onChange={handleProfilePicChange}
                        />
                      </Box>
                    </Box>

                    {/* Name Fields */}
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: { xs: "column", sm: "row" },
                        gap: 2,
                      }}
                    >
                      <TextField
                        required
                        fullWidth
                        id="First_name"
                        label="First Name"
                        autoComplete="given-name"
                        autoFocus
                        {...register("First_name")}
                        error={!!errors.First_name}
                        helperText={errors.First_name?.message}
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <Person />
                            </InputAdornment>
                          ),
                        }}
                      />
                      <TextField
                        required
                        fullWidth
                        id="Last_name"
                        label="Last Name"
                        autoComplete="family-name"
                        {...register("Last_name")}
                        error={!!errors.Last_name}
                        helperText={errors.Last_name?.message}
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <Person />
                            </InputAdornment>
                          ),
                        }}
                      />
                    </Box>

                    {/* Email */}
                    <TextField
                      required
                      fullWidth
                      id="email"
                      label="Email Address"
                      autoComplete="email"
                      {...register("email")}
                      error={!!errors.email}
                      helperText={errors.email?.message}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Email />
                          </InputAdornment>
                        ),
                      }}
                    />

                    {/* Address */}
                    <TextField
                      required
                      fullWidth
                      id="address"
                      label="Address"
                      autoComplete="street-address"
                      multiline
                      rows={2}
                      {...register("address")}
                      error={!!errors.address}
                      helperText={errors.address?.message}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <LocationOn />
                          </InputAdornment>
                        ),
                      }}
                    />

                    {/* Phone */}
                    <TextField
                      required
                      fullWidth
                      id="phone_no"
                      label="Phone Number"
                      autoComplete="tel"
                      {...register("phone_no")}
                      error={!!errors.phone_no}
                      helperText={errors.phone_no?.message}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Phone />
                          </InputAdornment>
                        ),
                      }}
                    />

                    {/* Passwords */}
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: { xs: "column", sm: "row" },
                        gap: 2,
                      }}
                    >
                      <TextField
                        required
                        fullWidth
                        label="Password"
                        type={showPassword ? "text" : "password"}
                        id="Password"
                        autoComplete="new-password"
                        {...register("Password")}
                        error={!!errors.Password}
                        helperText={errors.Password?.message}
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <Lock />
                            </InputAdornment>
                          ),
                          endAdornment: (
                            <InputAdornment position="end">
                              <IconButton
                                aria-label="toggle password visibility"
                                onClick={() => setShowPassword(!showPassword)}
                                edge="end"
                              >
                                {showPassword ? <VisibilityOff /> : <Visibility />}
                              </IconButton>
                            </InputAdornment>
                          ),
                        }}
                      />
                      <TextField
                        required
                        fullWidth
                        label="Confirm Password"
                        type={showConfirmPassword ? "text" : "password"}
                        id="confirmPassword"
                        autoComplete="new-password"
                        {...register("confirmPassword")}
                        error={!!errors.confirmPassword}
                        helperText={errors.confirmPassword?.message}
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <Lock />
                            </InputAdornment>
                          ),
                          endAdornment: (
                            <InputAdornment position="end">
                              <IconButton
                                aria-label="toggle confirm password visibility"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                edge="end"
                              >
                                {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                              </IconButton>
                            </InputAdornment>
                          ),
                        }}
                      />
                    </Box>

                    <Button
                      type="submit"
                      fullWidth
                      variant="contained"
                      size="large"
                      sx={{
                        mt: 2,
                        py: 1.3,
                        borderRadius: 3,
                        fontWeight: "bold",
                        textTransform: "none",
                        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                        ":hover": {
                          background: "linear-gradient(135deg, #5a67d8 0%, #6b46c1 100%)",
                        },
                      }}
                    >
                      Sign Up
                    </Button>

                    <Box sx={{ textAlign: "center" }}>
                      <Button
                        onClick={() => router.push("/login")}
                        sx={{ textTransform: "none" }}
                      >
                        Already have an account? Sign in
                      </Button>
                    </Box>
                  </Stack>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Box>
      </Box>
      <Footer />
    </>
  );
}








