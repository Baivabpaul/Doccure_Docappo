import React, { useState } from "react";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { account, databases, DATABASE_ID, USER_COLLECTION_ID } from "../../../lib/serverconfig";
import { Query } from "appwrite";
import { Toaster, toast } from "sonner";
import { useRouter } from "next/router";
import Link from "next/link";
import nookies from "nookies";

import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  InputAdornment,
  IconButton,
  Divider,
} from "@mui/material";
import { Visibility, VisibilityOff, Email, Lock } from "@mui/icons-material";
import Header from "@/layout/header/header";
import Footer from "@/layout/footer/footer";

type FormValue = {
  email: string;
  password: string;
};

const schema = yup.object().shape({
  email: yup.string().email("Invalid Email").required("Enter your Email address"),
  password: yup
    .string()
    .min(8, "Password must have at least 8 characters")
    .required("Enter your Password"),
});

export default function Login() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormValue>({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data: FormValue) => {
    setIsLoading(true);
    try {
      // 1. Try to create a new session
      let session;
      try {
        session = await account.createEmailPasswordSession(data.email, data.password);
      } catch (error: unknown) {
        const err = error as { code?: number; type?: string; message?: string };
        if (err.type === "user_invalid_credentials") {
          toast.error("Invalid email or password. Please try again.");
        } else if (err.code === 429) {
          toast.error("Too many login attempts. Please wait a few minutes and try again.");
        } else {
          console.error("Login error:", err);
          toast.error(err.message || "Login failed. Please try again later.");
        }
        setIsLoading(false);
        return;
      }
      const userAccount = await account.get();
      const userData = await databases.listDocuments(
        DATABASE_ID,
        USER_COLLECTION_ID,
        [Query.equal("user_id", userAccount.$id)]
      );
      if (userData.documents.length === 0) {
        throw new Error("User details not found. Please contact support.");
      }
      const user = userData.documents[0];
      // Set cookies with proper options for cross-browser compatibility
      nookies.set(null, "token_id", session.$id, {
        path: "/",
        maxAge: 30 * 24 * 60 * 60,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
      });
      nookies.set(null, "user_data", JSON.stringify({
        userId: user.user_id,
        email: user.email,
        firstName: user.First_name,
        lastName: user.Last_name,
        profile_pic: user.profile_pic || null // Use null instead of empty string
      }), {
        path: "/",
        maxAge: 30 * 24 * 60 * 60,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
      });
      toast.success("Login successful!");
      router.push("/");
      reset();
    } catch (error: unknown) {
      const err = error as { code?: number; type?: string; message?: string };
      if (err.code === 429) {
        toast.error("Too many login attempts. Please wait a few minutes and try again.", {
          duration: 8000,
        });
      } else if (err.type === "user_invalid_credentials") {
        toast.error("Invalid email or password. Please try again.");
      } else if (err.code === 401) {
        toast.error("Authentication failed. Please check your credentials.");
      } else {
        toast.error(err.message || "Login failed. Please try again.");
      }
    }
    finally {
      setIsLoading(false);
    }
  };

  const handleClickShowPassword = () => {
    setShowPassword((prev) => !prev);
  };

  return (
    <>
      <Toaster />
      <Header />
      <Box sx={{
        minHeight: "80vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: 2,
        py: 6,
        backgroundColor:"white"
      }}>
        <Box sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: "center",
          justifyContent: "center",
          maxWidth: "1100px",
          width: "100%",
          gap: 4,
        }}>
          {/* Left side image */}
          <Box
            component="img"
            src="/images/registraton.png"
            alt="Login Illustration"
            sx={{
              width: { xs: "80%", sm: "60%", md: "50%" },
              maxWidth: 500,
              height: "auto",
              mx: "auto",
            }}
          />
          <Paper elevation={8} sx={{ p: { xs: 3, md: 5 }, borderRadius: 2 }}>
            <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <Typography
                component="h1"
                variant="h4"
                gutterBottom
                sx={{
                  fontWeight: 700,
                  fontFamily: "'Roboto', sans-serif",
                  color: "#030303ff",
                  textAlign: "center",
                  letterSpacing: 0.5,
                  mb: 1,
                }}
              >
                LOGIN
              </Typography>

              <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
                Sign in to your account to continue
              </Typography>

              {/* Form */}
              <Box
                component="form"
                onSubmit={handleSubmit(onSubmit)}
                sx={{
                  width: "100%",
                  display: "flex",
                  flexDirection: "column",
                  gap: 3,
                }}
              >
                {/* Email */}
                <Box>
                  <TextField
                    required
                    fullWidth
                    id="email"
                    label="Email Address"
                    autoComplete="off"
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
                </Box>

                {/* Password */}
                <Box>
                  <TextField
                    required
                    fullWidth
                    label="Password"
                    type={showPassword ? "text" : "password"}
                    id="password"
                    autoComplete="new-password"
                    {...register("password")}
                    error={!!errors.password}
                    helperText={errors.password?.message}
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
                            onClick={handleClickShowPassword}
                            edge="end"
                          >
                            {showPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                  />
                </Box>

                {/* Forgot Password */}
                <Box sx={{ textAlign: "right", mt: -1 }}>
                  <Button
                    variant="text"
                    size="small"
                    component={Link}
                    href="/forgot-password"
                  >
                    Forgot Password?
                  </Button>
                </Box>

                {/* Sign In Button */}
                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  size="large"
                  disabled={isLoading}
                  sx={{
                    mt: 2,
                    py: 1.5,
                    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                    ":hover": {
                      background: "linear-gradient(135deg, #5a67d8 0%, #6b46c1 100%)",
                    },
                  }}
                >
                  {isLoading ? "Signing in..." : "Sign In"}
                </Button>

                <Divider sx={{ my: 3 }}>
                  <Typography variant="body2" color="text.secondary">
                    Or continue with
                  </Typography>
                </Divider>

                {/* Register Link */}
                <Box sx={{ textAlign: "center" }}>
                  <Typography variant="body2" color="text.secondary">
                    Don&apos;t have an account?{" "}
                    <Button
                      variant="text"
                      size="small"
                      component={Link}
                      href="/register"
                    >
                      Sign up
                    </Button>
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Paper>
        </Box>
      </Box>


      <Footer />
    </>
  );
}











