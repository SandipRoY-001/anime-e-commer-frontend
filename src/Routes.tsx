import { Route, Routes } from "react-router";
import Home from "./pages/Home";
import ProductLayout from "./layout/ProductLayout";
import ClerkLogin from "./pages/ClerkLogin";
import ClerkSignUp from "./pages/ClerkSignUp";

const MyRoutes = () => {
  return (
    <>
      <Routes>
        <Route path="/login" element={<ClerkLogin />} />
        <Route path="/signup" element={<ClerkSignUp />} />
        <Route path="/" element={<ProductLayout />}>
          <Route index element={<Home />} />
          <Route path="/products/:category" />
          <Route path="/product/:id" />
        </Route>
        <Route path="/saller" element={<h1>im saller homw page</h1>} />
      </Routes>
    </>
  );
};

export default MyRoutes;
