import React, { useState } from "react";
import {
  Box,
  Grid,
  TextField,
  Button,
  Typography,
  Stepper,
  Step,
  StepLabel,
  Paper,
  MenuItem,
  IconButton,
  InputAdornment,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import "./signup.css";
import BusinessIcon from "@mui/icons-material/Business";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { Link, Navigate } from "react-router-dom";

const steps = ["Personal Info", "Business Info", "Verification", "Review"];

// yeah, had to add this here to avoid circular dependency with the dashboard page, which also needs to check for auth
const DarkPaper = styled(Paper)(() => ({
  background: "var(--surface)",
  color: "var(--text)",
  borderRadius: "20px",
  overflow: "hidden",
  border: "1px solid var(--border)",
}));

const Input = styled(TextField)({
  "& .MuiOutlinedInput-root": {
    backgroundColor: "var(--surface)",
    borderRadius: "10px",
    color: "var(--text)",
    "& fieldset": { borderColor: "var(--border)" },
    "&:hover fieldset": { borderColor: "var(--accent)" },
    "&.Mui-focused fieldset": { borderColor: "var(--accent)" },
  },
  "& .MuiInputLabel-root": { color: "var(--text-muted)" },
});

export default function Signup() {
  const [activeStep, setActiveStep] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    businessName: "",
    country: "",
    state: "",
    city: "",
    staff: "",
    cac: "",
  });
  const [error, setError] = useState("");

  const validatePassword = (pwd) => {
    if (pwd.length < 6) return false;
    if (!/[a-z]/.test(pwd)) return false;
    if (!/[A-Z]/.test(pwd)) return false;
    if (!/\d/.test(pwd)) return false;
    if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(pwd)) return false;
    return true;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  // the many many question validations
  const validateStep = () => {
    setError("");
    if (activeStep === 0) {
      if (!form.name.trim()) {
        setError("Full Name is required");
        return false;
      }
      if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
        setError("Valid email is required");
        return false;
      }
      if (!form.phone.trim()) {
        setError("Phone Number is required");
        return false;
      }
      if (!form.password) {
        setError("Password is required");
        return false;
      }
      if (!validatePassword(form.password)) {
        setError("Password must be at least 6 characters and include uppercase, lowercase, number, and special symbol");
        return false;
      }
      if (form.password !== form.confirmPassword) {
        setError("Passwords do not match");
        return false;
      }
    } else if (activeStep === 1) {
      if (!form.businessName.trim()) {
        setError("Business Name is required");
        return false;
      }
      if (!form.country.trim() || !form.state.trim() || !form.city.trim()) {
        setError("Country, State, and City are required");
        return false;
      }
      if (!form.staff) {
        setError("Staff Size is required");
        return false;
      }
    }
    return true;
  };

  const next = () => {
    if (validateStep()) {
      setActiveStep((prev) => prev + 1);
    }
  };

  const back = () => setActiveStep((prev) => prev - 1);

  const handleSubmit = () => {
    if (validateStep()) {
      if (!agreedToTerms) {
        setError("You must agree to the terms and conditions to sign up");
        return;
      }
      localStorage.setItem("sozo_user", JSON.stringify(form));
      window.location.href = "/dashboard";
    }
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "var(--bg)", color: "var(--text)", p: 4 }} className="signup-grid">
      <DarkPaper elevation={10}>
        <Grid container className='main-signup'>

          <Grid className='left-panel' size={{ xs: 12, md: 5 }} sx={{ p: 6, background: "linear-gradient(135deg, var(--surface), var(--bg))" }}>
            <BusinessIcon sx={{ fontSize: 40, color: "var(--accent)", mb: 2 }} />
            <Typography variant="h4" fontWeight="bold" gutterBottom>
              You’re creating <span style={{ color: "var(--accent)" }}>your business space</span> on SOZO
            </Typography>
            <Typography sx={{ color: "var(--text-muted)", mb: 4 }}>
              Join a network of forward-thinking businesses. Connect, showcase, and grow together.
            </Typography>

            <Box sx={{ color: "var(--text)" }}>
              <Typography>✔ Connect with verified businesses</Typography>
              <Typography>✔ Grow your visibility</Typography>
              <Typography>✔ Built on trust</Typography>
            </Box>
          </Grid>


          <Grid size={{ xs: 12, md: 7 }} sx={{ p: 6 }}>
            {/* // that fine stepper thing at the top */}
            <Stepper activeStep={activeStep} alternativeLabel>
              {steps.map((label) => (
                <Step key={label}>
                  <StepLabel>{label}</StepLabel>
                </Step>
              ))}
            </Stepper>

            <Box mt={5}>

              {error && (
                <Box sx={{ bgcolor: "rgba(239, 68, 68, 0.12)", color: "var(--text)", p: 2, borderRadius: 1, mb: 3 }}>
                  <Typography>{error}</Typography>
                </Box>
              )}

              {activeStep === 0 && (
                <>
                  <Typography variant="h5" mb={3}>Personal Information</Typography> 
                  {/* the input stuff */}
                  <form>
                    <Input fullWidth label="Full Name" name="name" onChange={handleChange} sx={{ mb: 3 }}  required/>
                    <Input fullWidth label="Company Email" name="email" onChange={handleChange} sx={{ mb: 3 }} required />
                    <Input fullWidth label="Phone Number" name="phone" onChange={handleChange} sx={{ mb: 3 }} required />
                    <Input fullWidth label="Password" name="password" type={showPassword ? "text" : "password"} onChange={handleChange} sx={{ mb: 3 }} required 
                      InputProps={{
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
                    <Input fullWidth label="Confirm Password" name="confirmPassword" type={showConfirmPassword ? "text" : "password"} onChange={handleChange} sx={{ mb: 3 }} required 
                      InputProps={{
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
                      Already have an account?{" "}
                    <Link to='/login'>
                   <span
                    style={{ color: "var(--accent)", cursor: "pointer", textDecoration : "none" }}>Login
                  </span>
                  </Link>
                  </form>
                </>
              )}

              {activeStep === 1 && (
                <>
                  <Typography variant="h5" mb={3}>Business Info</Typography>
                  <Input fullWidth label="Business Name" name="businessName" onChange={handleChange} sx={{ mb: 3 }} />

                  <Grid container spacing={2}>
                    <Grid size={{ xs: 4 }}><Input fullWidth label="Country" name="country" onChange={handleChange} /></Grid>
                    <Grid size={{ xs: 4 }}><Input fullWidth label="State" name="state" onChange={handleChange} /></Grid>
                    <Grid size={{ xs: 4 }}><Input fullWidth label="City" name="city" onChange={handleChange} /></Grid>
                  </Grid>

                  <Input
                    select
                    fullWidth
                    label="Staff Size"
                    name="staff"
                    value={form.staff}
                    onChange={handleChange}
                    sx={{ mt: 3 }}
                  >
                    <MenuItem value="">Select Staff Size</MenuItem>
                    <MenuItem value="1-5">1-5</MenuItem>
                    <MenuItem value="6-20">6-20</MenuItem>
                    <MenuItem value="21-50">21-50</MenuItem>
                    <MenuItem value="50+">50+</MenuItem>
                  </Input>
                </>
              )}

              {activeStep === 2 && (
                <>
                  <Typography variant="h5" mb={3}>Verification</Typography>
                  <Input fullWidth label="CAC Number (Optional)" name="cac" onChange={handleChange} />
                </>
              )}

              {activeStep === 3 && (
                <>
                  <Typography variant="h5" mb={3}>Review</Typography>
                  <pre style={{ background: "var(--surface)", color: "var(--text)", padding: 16, borderRadius: 10 }}>
                    {JSON.stringify(form, null, 2)}
                  </pre>
                  <Box sx={{ mt: 3, display: "flex", alignItems: "center", gap: 1 }}>
                    <input 
                      type="checkbox" 
                      id="terms" 
                      checked={agreedToTerms}
                      onChange={(e) => setAgreedToTerms(e.target.checked)}
                      style={{ cursor: "pointer", width: 18, height: 18 }}
                    />
                    <label htmlFor="terms" style={{ color: "var(--text)", cursor: "pointer" }}>
                      I agree to the <Link to="/t&c" style={{ color: "var(--accent)", textDecoration: "underline" }}>terms and conditions</Link>
                    </label>
                  </Box>
                </>
              )}

              <Box mt={4} display="flex" gap={2}>
                {activeStep > 0 && (
                  <Button variant="outlined" fullWidth onClick={back} sx={{ color: "var(--text)", borderColor: "var(--border)" }}>
                    Back
                  </Button>
                )}

                {activeStep < 3 ? (
                  <Button variant="contained" fullWidth onClick={next} sx={{ bgcolor: "var(--accent)", color: "var(--cta-text)" }}>
                    Continue
                  </Button>
                ) : (
                  <Button variant="contained" fullWidth onClick={handleSubmit} disabled={!agreedToTerms} sx={{ bgcolor: "var(--accent)", color: "var(--cta-text)", opacity: agreedToTerms ? 1 : 0.6 }}>
                    Submit
                  </Button>
                )}
              </Box>

            </Box>
          </Grid>
        </Grid>
      </DarkPaper>
    </Box>
  );
}
