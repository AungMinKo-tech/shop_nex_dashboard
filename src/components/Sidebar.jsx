import {
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Typography,
  Box,
} from "@mui/material";
import { Dashboard, Category, ColorLens } from "@mui/icons-material";
import ProductionQuantityLimitsIcon from "@mui/icons-material/ProductionQuantityLimits";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import GradingIcon from "@mui/icons-material/Grading";
import AddCardIcon from "@mui/icons-material/AddCard";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import SettingsIcon from "@mui/icons-material/Settings";
import { Link, NavLink } from "react-router-dom";

const Sidebar = () => {
  const menuItems = [
    { text: "Dashboard", path: "/", icon: <Dashboard /> },
    { text: "Category", path: "/category", icon: <Category /> },
    {
      text: "Product",
      path: "/products",
      icon: <ProductionQuantityLimitsIcon />,
    },
    {
      text: "Sale Information",
      path: "/sale-informations",
      icon: <AttachMoneyIcon />,
    },
    { text: "Order", path: "/orders", icon: <GradingIcon /> },
    { text: "Payment", path: "/payments", icon: <AddCardIcon /> },
    { text: "Voucher", path: "/vouchers", icon: <ConfirmationNumberIcon /> },
    { text: "Wishlist", path: "/wishlists", icon: <FavoriteBorderIcon /> },
    { text: "Setting", path: "/settings", icon: <SettingsIcon /> },
  ];

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: 300,
        "& .MuiDrawer-paper": {
          width: 300,
          bgcolor: "#1a2035",
          color: "white",
        },
      }}
    >
      <Box p={2}>
        <Link to="/">
          <img
            src="/public/shopnex.png"
            alt="shopnex logo"
            style={{ width: "120px", height: "auto", objectFit: "contain" }}
          />
        </Link>
      </Box>
      <List>
        {menuItems.map((item) => (
          <ListItem key={item.text} component={NavLink} to={item.path}>
            <ListItemIcon sx={{ color: "white" }}>{item.icon}</ListItemIcon>
            <ListItemText primary={item.text} sx={{ color: "white" }} />
          </ListItem>
        ))}
      </List>
    </Drawer>
  );
};
export default Sidebar;
