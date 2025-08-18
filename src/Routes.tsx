import { Route, Routes } from "react-router";
import Home from "./pages/HomePage";
import ProductLayout from "./layout/ProductLayout";
import ClerkLogin from "./pages/ClerkLogin";
import ClerkSignUp from "./pages/ClerkSignUp";
import Products from "./pages/ProductsPage";
import ProductDetailsPage from "./pages/ProductDetailsPage";
import WishlistPage from "./pages/WishlistPage";
import BagPage from "./pages/BagPage";
import CheckoutLayout from "./layout/CheckoutLayout";
import AddressPage from "./pages/AddressPage";
import PaymentSuccessPage from "./pages/PaymentSuccessPage";
import UserDashboardLayout from "./layout/UserDashboardLayout";
import UserOverviewPage from "./pages/userdashboardPages/UserOverviewPage";
import UserProfilePage from "./pages/userdashboardPages/UserProfilePage";

const MyRoutes = () => {
  return (
    <>
      <Routes>
        <Route path="login" element={<ClerkLogin />} />
        <Route path="signup" element={<ClerkSignUp />} />
        <Route path="/" element={<ProductLayout />}>
          <Route index element={<Home />} />
          <Route path="product/:id" element={<ProductDetailsPage />} />
          <Route path="products">
            <Route path=":category" element={<Products />} />
            <Route path="wishlist" element={<WishlistPage />} />
          </Route>
          <Route />
        </Route>
        <Route path="checkout" element={<CheckoutLayout />}>
          <Route path="bag" element={<BagPage />} />
          <Route path="address" element={<AddressPage />} />
          <Route path="payment" />
          <Route path="success" element={<PaymentSuccessPage />} />
        </Route>
        <Route path="user" element={<UserDashboardLayout />}>
          <Route index element={<UserOverviewPage />} />
          <Route path="profile" element={<UserProfilePage />} />
          <Route />
        </Route>
        <Route path="/saller" element={<h1>im saller page</h1>} />
      </Routes>
    </>
  );
};

export default MyRoutes;
