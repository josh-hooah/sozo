import React, { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  Paper,
  Stack,
  Container,
  Alert,
  InputAdornment,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import EmailIcon from "@mui/icons-material/Email";
import BusinessIcon from "@mui/icons-material/Business";
import LockIcon from "@mui/icons-material/Lock";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useNavigate } from "react-router-dom";

const PageWrapper = styled(Box)(() => ({
  minHeight: "100vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: "linear-gradient(180deg, var(--surface), var(--bg))",
  padding: "20px",
}));

const GlassCard = styled(Paper)(() => ({
  width: "100%",
  maxWidth: 450,
  padding: "36px",
  borderRadius: "24px",
  background: "var(--surface-elevated)",
  backdropFilter: "blur(14px)",
  border: "1px solid var(--border)",
  color: "var(--text)",
  boxShadow: "0 20px 60px rgba(0,0,0,0.08)",
}));

export default function Login() {
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    businessName: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = () => {
    const savedUser = JSON.parse(localStorage.getItem("sozo_user"));

    if (!savedUser) {
      setError("No account found. Please sign up first.");
      return;
    }

    const isValid =
      savedUser.businessName === form.businessName &&
      savedUser.email === form.email &&
      savedUser.password === form.password;

    if (isValid) {
      localStorage.setItem("sozo_logged_in", "true");
      navigate("/dashboard");
    } else {
      setError("Invalid credentials, Please check email or password");
    }
  };

  return (
    <PageWrapper>
      <Container maxWidth="sm">
        <GlassCard elevation={0}>
          <Typography variant="h4" fontWeight={800} textAlign="center">
            SOZO
          </Typography>

          <Typography textAlign="center" color="var(--text-muted)" mt={1} mb={3}>
            Sign in to your business dashboard
          </Typography>

          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          <Stack spacing={2.5}>
            <TextField
              fullWidth
              label="Company Name"
              name="businessName"
              onChange={handleChange}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <BusinessIcon />
                  </InputAdornment>
                ),
              }}
            />

            <TextField
              fullWidth
              label="Company Email"
              name="email"
              onChange={handleChange}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <EmailIcon />
                  </InputAdornment>
                ),
              }}
            />

            <TextField
              fullWidth
              type="password"
              label="Password"
              name="password"
              onChange={handleChange}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LockIcon />
                  </InputAdornment>
                ),
              }}
            />
          </Stack>

          <Button
            fullWidth
            variant="contained"
            endIcon={<ArrowForwardIcon />}
            onClick={handleLogin}
            sx={{
              mt: 4,
              py: 1.6,
              fontWeight: 700,
              borderRadius: 3,
              background: "var(--text)",
              color: "var(--bg)",
              border: "1px solid var(--border)",
              boxShadow: "none",
              "&:hover": {
                background: "rgba(255,255,255,0.9)",
                color: "var(--text)",
              },
            }}
          >
            Access Dashboard
          </Button>

          <Typography textAlign="center" mt={3} color="var(--text-muted)">
            Don’t have an account?{" "}
            <span
              style={{ color: "var(--accent)", cursor: "pointer", fontWeight: 600 }}
              onClick={() => navigate("/signup")}
            >
              Sign Up
            </span>
          </Typography>
        </GlassCard>
      </Container>
    </PageWrapper>
  );
}