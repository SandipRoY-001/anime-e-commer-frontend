import { Route, Routes } from "react-router";
import Home from "./pages/HomePage";
import ProductLayout from "./layout/ProductLayout";
import ClerkLogin from "./pages/ClerkLogin";
import ClerkSignUp from "./pages/ClerkSignUp";
import Products from "./pages/ProductsPage";
import ProductDetailsPage from "./pages/ProductDetailsPage";

const MyRoutes = () => {
  return (
    <>
      <Routes>
        <Route path="/login" element={<ClerkLogin />} />
        <Route path="/signup" element={<ClerkSignUp />} />
        <Route path="/" element={<ProductLayout />}>
          <Route index element={<Home />} />
          <Route path="/products/:category" element={<Products />} />
          <Route path="/products/:category/:geners" element={<Products />} />
          <Route path="/products/wishlist" element />
          <Route path="/products/bag" element />

          <Route path="/product/:id" element={<ProductDetailsPage />} />
          <Route />
        </Route>
        <Route path="/saller" element={<h1>im saller homw page</h1>} />
      </Routes>
    </>
  );
};

export default MyRoutes;
