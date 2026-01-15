import Dashboard from "./pages/Dashboard";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import { Box, Toolbar } from "@mui/material";
import { Routes, Route } from "react-router-dom";
import Category from "./pages/Category";
import Product from "./pages/Product";
import Order from "./pages/Order";
import SaleInfo from "./pages/SaleInfo";
import Payment from "./pages/Payment";
import Wishlist from "./pages/Wishlist";
import Voucher from "./pages/Voucher";
import Setting from "./pages/Settings";

export default function App() {
  return (
    <>
      <Box sx={{ display: "flex" }}>
        <Sidebar />
        <Box component="main" sx={{ flexGrow: 1 }}>
          <Navbar />
          <Toolbar />
          <Box p={3}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/category" element={<Category />} />
              <Route path="/products" element={<Product />} />
              <Route path="/orders" element={<Order />} />
              <Route path="/sale-informations" element={<SaleInfo />} />
              <Route path="/orders" element={<Order />} />
              <Route path="/payments" element={<Payment />} />
              <Route path="/vouchers" element={<Voucher />} />
              <Route path="/wishlists" element={<Wishlist />} />
              <Route path="/settings" element={<Setting />} />
            </Routes>
          </Box>
        </Box>
      </Box>
    </>
  );
}
