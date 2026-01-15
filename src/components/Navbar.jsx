import {
  AppBar,
  Toolbar,
  IconButton,
  Box,
  Typography,
  Avatar,
  Badge,
  Stack,
} from "@mui/material";
import { Mail, Notifications, Menu } from "@mui/icons-material";

const Navbar = () => {
  return (
    <AppBar
      position="fixed"
      sx={{
        width: { sm: `calc(100% - 240px)` },
        ml: { sm: `240px` },
        bgcolor: "#c299ff",
        color: "black",
        boxShadow: "0px 1px 4px rgba(0,0,0,0.1)",
      }}
    >
      <Toolbar>
        <IconButton
          color="inherit"
          edge="start"
          sx={{ mr: 2, display: { sm: "none" } }}
        >
          <Menu />
        </IconButton>

        <Box sx={{ flexGrow: 1 }} />

        <Stack direction="row" spacing={2} alignItems="center">
          {/* Message Icon */}
          <IconButton color="inherit">
            <Badge badgeContent={4} color="primary">
              <Mail sx={{ color: "#575962" }} />
            </Badge>
          </IconButton>

          {/* Notification Icon */}
          <IconButton color="inherit">
            <Badge badgeContent={7} color="error">
              <Notifications sx={{ color: "#575962" }} />
            </Badge>
          </IconButton>

          {/* User Profile Section */}
          <Stack direction="row" spacing={1} alignItems="center" sx={{ ml: 2 }}>
            <Typography
              variant="body2"
              sx={{ fontWeight: 500, color: "#575962" }}
            >
              Hi, <b>Super Admin</b>
            </Typography>
            <Avatar
              alt="Super Admin"
              src="https://via.placeholder.com/40"
              sx={{ width: 35, height: 35, border: "2px solid #f1f1f1" }}
            />
          </Stack>
        </Stack>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
