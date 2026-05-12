import React, { useState, useMemo, useEffect } from "react";
import {
  Box, Typography, Grid, Card, CardContent,
  AppBar, Toolbar, Avatar, Menu, MenuItem, Button, Divider, List, ListItemButton, ListItemIcon, ListItemText, IconButton,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Switch, FormControlLabel, TextField
} from "@mui/material";
import { Navigate, useNavigate } from "react-router-dom";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import LogoutIcon from "@mui/icons-material/Logout";
import SettingsIcon from "@mui/icons-material/Settings";
import DashboardIcon from "@mui/icons-material/Dashboard";
import GroupIcon from "@mui/icons-material/Group";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import SearchIcon from "@mui/icons-material/Search";

// AUTH
const getAuth = () => {
  try {
    const user = JSON.parse(localStorage.getItem("sozo_user"));
    if (!user?.email || !user?.businessName) return null;
    return user;
  } catch {
    return null;
  }
};

// MOCK DATA
const generateData = (days) =>
  Array.from({ length: days }, (_, i) => ({
    day: `${i + 1}`,
    profile: Math.random() * 100,
    deals: Math.random() * 50,
  }));

const getSavedStaff = () => {
  try {
    return JSON.parse(localStorage.getItem("sozo_staff")) || [];
  } catch {
    return [];
  }
};

export default function Dashboard() {
  const user = getAuth();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [staffName, setStaffName] = useState("");
  const [staffRole, setStaffRole] = useState("");
  const [staffList, setStaffList] = useState(() => getSavedStaff());
  const [staffError, setStaffError] = useState("");
  const [showStaffToOthers, setShowStaffToOthers] = useState(true);

  // const [page] = useState("Overview");
  const [anchorEl, setAnchorEl] = useState(null);
  const data = useMemo(() => generateData(30), []);

  useEffect(() => {
    localStorage.setItem("sozo_staff", JSON.stringify(staffList));
  }, [staffList]);

  if (!user) return <Navigate to="/" replace />;

// to log out, but for now we will just clear the local storage and redirect to home
  const logout = () => {
    localStorage.removeItem("sozo_user");
    window.location.href = "/";
  };

  const roleHierarchy = [
    "Junior Staff",
    "Staff",
    "Senior Staff",
    "Team Lead",
    "Manager",
    "Director",
  ];

  const getRoleIndex = (role) => roleHierarchy.indexOf(role);

  const promoteStaff = (id) => {
    setStaffList((list) =>
      list.map((item) => {
        const index = getRoleIndex(item.role);
        if (index === -1 || index >= roleHierarchy.length - 1) return item;
        return { ...item, role: roleHierarchy[index + 1] };
      })
    );
  };

  const demoteStaff = (id) => {
    setStaffList((list) =>
      list.map((item) => {
        const index = getRoleIndex(item.role);
        if (index <= 0) return item;
        return { ...item, role: roleHierarchy[index - 1] };
      })
    );
  };

  const removeStaff = (id) => {
    setStaffList((list) => list.filter((item) => item.id !== id));
  };

  const addStaff = () => {
    setStaffError("");
    if (!staffName.trim() || !staffRole.trim()) {
      setStaffError("Please provide both staff name and role.");
      return;
    }

    setStaffList((list) => [
      ...list,
      {
        id: Date.now(),
        name: staffName.trim(),
        role: staffRole.trim(),
      },
    ]);
    setStaffName("");
    setStaffRole("");
  };

  const sectionPath =
    activeSection === "overview"
      ? "dashboard/overview"
      : activeSection === "staff"
      ? "dashboard/staffmanagement"
      : "dashboard/settings";

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "var(--bg)", color: "var(--text)", display: "flex", flexDirection: "column" }}>
      <AppBar position="static" sx={{ bgcolor: "var(--surface)", color: "var(--text)" }}>
        <Toolbar sx={{ justifyContent: "space-between" }}>

<Typography sx={{ color: "var(--accent)" }}>SOZO</Typography>

          <Box sx={{ display: "flex", alignItems: "center", gap: 2, zIndex:"1000"}}>
            <Box sx={{ textAlign: "right" }}>
              <Typography>{user.name}</Typography>
              <Typography sx={{ fontSize: 12, color: "var(--text-muted)" }}>
                {user.businessName}
              </Typography>
            </Box>

            <Avatar onClick={(e) => setAnchorEl(e.currentTarget)} sx={{ bgcolor: "var(--accent)", color: "var(--bg)" }} />

            <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => setAnchorEl(null)}>
              <MenuItem onClick={logout}>Logout</MenuItem>
            </Menu>
          </Box>

        </Toolbar>
      </AppBar>

      {/* MAIN CONTENT - TWO SECTIONS */}
      <Box sx={{ display: "flex", flex: 1, gap: 0, position: "relative" }}>
        {/* TOGGLE BUTTON - SHOW ON SCREENS < 750px */}
        <IconButton
          onClick={() => setSidebarOpen(!sidebarOpen)}
          sx={{
            display: { xs: "flex", sm: "flex", md: "none" },
            position: "absolute",
            left: 16,
            top: 16,
            zIndex: 100,
            bgcolor: "var(--surface)",
            border: "1px solid var(--border)",
            color: "var(--accent)",
            transition: "all 0.3s ease",
            "&:hover": { bgcolor: "rgba(34, 211, 238, 0.1)" },
          }}
        >
          {sidebarOpen ? <CloseIcon /> : <MenuIcon />}
        </IconButton>

        {/* LEFT SIDEBAR - NAVIGATION */}
        <Box
          sx={{
            display: sidebarOpen ? "flex" : { xs: "none", sm: "none", md: "flex" },
            width: 250,
            bgcolor: "var(--surface)",
            border: "1px solid var(--border)",
            p: 3,
            flexDirection: "column",
            flexShrink: 0,
            position: { xs: "absolute", sm: "absolute", md: "relative" },
            height: { xs: "calc(100vh - 64px)", md: "auto" },
            zIndex: sidebarOpen ? 50 : -1,
            transition: "all 0.3s ease",
            top: { xs: 64, sm: 64, md: 0 },
            left: 0,
          }}
        >
          <Typography variant="subtitle2" sx={{ color: "var(--text-muted)", mb: 3, fontSize: 12, fontWeight: 600 }}>
            MENU
          </Typography>

          <List sx={{ flex: 1 }}>
            <ListItemButton
              selected={activeSection === "overview"}
              onClick={() => setActiveSection("overview")}
              sx={{
                bgcolor: activeSection === "overview" ? "rgba(34, 211, 238, 0.1)" : "transparent",
                color: activeSection === "overview" ? "var(--accent)" : "var(--text)",
                mb: 1,
                borderRadius: 1,
                "&:hover": { bgcolor: "rgba(34, 211, 238, 0.05)" },
              }}
            >
              <ListItemIcon sx={{ color: "inherit", minWidth: 40 }}>
                <DashboardIcon />
              </ListItemIcon>
              <ListItemText primary="Overview" />
            </ListItemButton>

            <ListItemButton
              selected={activeSection === "staff"}
              onClick={() => setActiveSection("staff")}
              sx={{
                bgcolor: activeSection === "staff" ? "rgba(34, 211, 238, 0.1)" : "transparent",
                color: activeSection === "staff" ? "var(--accent)" : "var(--text)",
                mb: 1,
                borderRadius: 1,
                "&:hover": { bgcolor: "rgba(34, 211, 238, 0.05)" },
              }}
            >
              <ListItemIcon sx={{ color: "inherit", minWidth: 40 }}>
                <GroupIcon />
              </ListItemIcon>
              <ListItemText primary="Staff" />
            </ListItemButton>

            <ListItemButton
              selected={activeSection === "settings"}
              onClick={() => setActiveSection("settings")}
              sx={{
                bgcolor: activeSection === "settings" ? "rgba(34, 211, 238, 0.1)" : "transparent",
                color: activeSection === "settings" ? "var(--accent)" : "var(--text)",
                mb: 1,
                borderRadius: 1,
                "&:hover": { bgcolor: "rgba(34, 211, 238, 0.05)" },
              }}
            >
              <ListItemIcon sx={{ color: "inherit", minWidth: 40 }}>
                <SettingsIcon />
              </ListItemIcon>
              <ListItemText primary="Settings" />
            </ListItemButton>
          </List>

          <Divider sx={{ my: 2, borderColor: "var(--border)" }} />

          {/* USER INFO AT BOTTOM */}
          <Box sx={{ mt: 4, pt: 1, borderTop: "1px solid var(--border)" }}>
            <Typography sx={{ fontSize: 12, color: "var(--text-muted)", mb: 2 }}>
              Account
            </Typography>

            <Box sx={{ mb: 0 }}>
              <Typography sx={{ fontSize: 11, color: "var(--text-muted)", padding:"0px" }}>
                CEO Name
              </Typography>
              <Typography sx={{ fontSize: 13, fontWeight: 500, color: "var(--text)" }}>
                {user.name}
              </Typography>
            </Box>

            <Box sx={{ mb: 0 }}>
              <Typography sx={{ fontSize: 11, color: "var(--text-muted)" }}>
                Company
              </Typography>
              <Typography sx={{ fontSize: 13, fontWeight: 500, color: "var(--text)" }}>
                {user.businessName}
              </Typography>
            </Box>

            <Box>
              <Typography sx={{ fontSize: 11, color: "var(--text-muted)" }}>
                Email
              </Typography>
              <Typography sx={{ fontSize: 13, fontWeight: 500, color: "var(--text)", wordBreak: "break-word" }}>
                {user.email}
              </Typography>
            </Box>
          </Box>
          
          <Button 
            fullWidth
            variant="outlined"
            onClick={logout}
            startIcon={<LogoutIcon />}
            sx={{
              marginTop: "5px",
              color: "#ef4444",
              width:"40%",
              borderColor: "#ef4444",
              "&:hover": {
                bgcolor: "rgba(239, 68, 68, 0.1)",
                borderColor: "#ef4444",
              },
            }}
          >
            Logout
          </Button>

        </Box>

        {/* RIGHT CONTENT - MAIN AREA */}
        <Box p={{ xs: 2, sm: 3, md: 4 }} sx={{ flex: 1, overflowY: "auto", width: "100%" }}>
          {/* <Typography variant="body2" color="var(--text-muted)" mb={1}>
            {displayPath}
          </Typography> */}

          <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 3 }}>
            <IconButton
              onClick={() => navigate("/search")}
              sx={{
                bgcolor: "var(--surface)",
                border: "1px solid var(--border)",
                color: "var(--accent)",
                "&:hover": { bgcolor: "rgba(34, 211, 238, 0.1)" },
              }}
            >
              <SearchIcon />
            </IconButton>
          </Box>
              {activeSection === "overview" && (
                <Box>
                  <Typography variant="h5" mb={3}>Overview</Typography>

                  {/* CHART */}
                  <Box mt={4} height={400} sx={{ minWidth: 0, minHeight: 0 }}>
                    <Typography variant="h6" mb={2} sx={{ color: "var(--text)" }}>Performance Metrics</Typography>
                    <ResponsiveContainer width="100%" height={400} minWidth={0} minHeight={0}>
                      <LineChart data={data}>
                        <XAxis dataKey="day" stroke="var(--text-muted)" />
                        <YAxis stroke="var(--text-muted)" />
                        <Tooltip />
                        <Line type="monotone" dataKey="profile" stroke="#22d3ee" strokeWidth={2} />
                        <Line type="monotone" dataKey="deals" stroke="#4ade80" strokeWidth={2} />
                      </LineChart>
                    </ResponsiveContainer>
                  </Box>
                </Box>
              )}

              {activeSection === "staff" && (
                <Box>
                  <Typography variant="h5" mb={1}>Staff Management</Typography>
                  <Typography variant="body2" color="var(--text-muted)" mb={3}>dashboard/staffmanagement</Typography>

                  <Card sx={{ bgcolor: "var(--surface)", color: "var(--text)", mb: 4 }}>
                    <CardContent>
                      <Typography variant="h6" mb={2}>Add Team Member</Typography>
                      <Grid container spacing={2} alignItems="center">
                        <Grid size={{ xs: 12, md: 5 }}>
                          <TextField
                            fullWidth
                            label="Staff Name"
                            value={staffName}
                            onChange={(e) => setStaffName(e.target.value)}
                            sx={{ background: "var(--surface)", borderRadius: 1 }}
                            InputLabelProps={{ style: { color: "var(--text-muted)" } }}
                            inputProps={{ style: { color: "var(--text)" } }}
                          />
                        </Grid>
                        <Grid size={{ xs: 12, md: 5 }}>
                          <TextField
                            fullWidth
                            label="Role"
                            value={staffRole}
                            onChange={(e) => setStaffRole(e.target.value)}
                            sx={{ background: "var(--surface)", borderRadius: 1 }}
                            InputLabelProps={{ style: { color: "var(--text-muted)" } }}
                            inputProps={{ style: { color: "var(--text)" } }}
                          />
                        </Grid>
                        <Grid size={{ xs: 12, md: 2 }}>
                          <Button
                            fullWidth
                            variant="contained"
                            onClick={addStaff}
                            sx={{ bgcolor: "var(--accent)", color: "var(--cta-text)", height: "100%" }}
                          >
                            Add
                          </Button>
                        </Grid>
                      </Grid>
                      {staffError && (
                        <Typography sx={{ color: "#f87171", mt: 2 }}>{staffError}</Typography>
                      )}
                    </CardContent>
                  </Card>

                  <Card sx={{ bgcolor: "var(--surface)", color: "var(--text)" }}>
                    <CardContent>
                      <Typography variant="h6" mb={2}>Team Members</Typography>
                      {staffList.length === 0 ? (
                        <Typography color="var(--text-muted)">No team members added yet.</Typography>
                      ) : (
                        <TableContainer component={Paper} sx={{ background: "var(--surface)", boxShadow: "none" }}>
                          <Table>
                            <TableHead>
                              <TableRow>
                                <TableCell sx={{ color: "var(--text-muted)" }}>Name</TableCell>
                                <TableCell sx={{ color: "var(--text-muted)" }}>Role</TableCell>
                                <TableCell sx={{ color: "var(--text-muted)" }}>Actions</TableCell>
                              </TableRow>
                            </TableHead>
                            <TableBody>
                              {staffList.map((member) => {
                                const index = getRoleIndex(member.role);
                                return (
                                  <TableRow key={member.id}>
                                    <TableCell sx={{ color: "var(--text)" }}>{member.name}</TableCell>
                                    <TableCell sx={{ color: "var(--text)" }}>{member.role}</TableCell>
                                    <TableCell>
                                      <Button
                                        size="small"
                                        variant="outlined"
                                        onClick={() => promoteStaff(member.id)}
                                        disabled={index === roleHierarchy.length - 1}
                                        sx={{ mr: 1, color: "var(--accent)", borderColor: "var(--accent)" }}
                                      >
                                        Promote
                                      </Button>
                                      <Button
                                        size="small"
                                        variant="outlined"
                                        onClick={() => demoteStaff(member.id)}
                                        disabled={index <= 0}
                                        sx={{ mr: 1, color: "var(--text)", borderColor: "var(--border)" }}
                                      >
                                        Demote
                                      </Button>
                                      <Button
                                        size="small"
                                        variant="contained"
                                        color="error"
                                        onClick={() => removeStaff(member.id)}
                                      >
                                        Remove
                                      </Button>
                                    </TableCell>
                                  </TableRow>
                                );
                              })}
                            </TableBody>
                          </Table>
                        </TableContainer>
                      )}
                    </CardContent>
                  </Card>
                </Box>
              )}

              {activeSection === "settings" && (
                <Box>
                  <Typography variant="h5" mb={1}>Settings</Typography>
                  <Typography variant="body2" color="var(--text-muted)" mb={3}>dashboard/settings</Typography>
                  <Card sx={{ bgcolor: "var(--surface)", color: "var(--text)" }}>
                    <CardContent>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={showStaffToOthers}
                            onChange={(event) => setShowStaffToOthers(event.target.checked)}
                            color="info"
                          />
                        }
                        label="Allow others to see your staff"
                        sx={{ color: "var(--text)" }}
                      />
                      <Typography color="var(--text-muted)" mt={2}>
                        When enabled, your staff list will be visible to others who view your company profile.
                      </Typography>
                    </CardContent>
                  </Card>
                </Box>
              )}
        </Box>
      </Box>
    </Box>
  );
}