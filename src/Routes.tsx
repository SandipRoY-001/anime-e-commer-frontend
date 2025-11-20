import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router";
import AnimeLoader from "./pages/LoadingPage.tsx";
import NotFoundPage from "./pages/NotFoundPage.tsx";
import ProductLayout from "./layout/ProductLayout.tsx";
import Payment from "./pages/PaymentPage.tsx";
import UserOrderPage from "./pages/userdashboardPages/UserOrderPage.tsx";
const UserLogInPage = lazy(() => import("./pages/ClerkLogin.tsx"));
const UserSignUpPage = lazy(() => import("./pages/ClerkSignUp.tsx"));
const HomePage = lazy(() => import("./pages/HomePage.tsx"));
const Test = lazy(() => import("./Compunents/footers/Test.tsx"));
const ProductsPage = lazy(() => import("./pages/ProductsPage.tsx"));
const WishlistPage = lazy(() => import("./pages/WishlistPage.tsx"));
const SingleProductPage = lazy(() => import("./pages/ProductDetailsPage.tsx"));
const CheckoutLayout = lazy(() => import("./layout/CheckoutLayout.tsx"));
const BagPage = lazy(() => import("./pages/BagPage.tsx"));
const AddressPage = lazy(() => import("./pages/AddressPage.tsx"));
const PaymentSuccessPage = lazy(() => import("./pages/PaymentSuccessPage.tsx"));
const PaymenetCancelPage = lazy(() => import("./pages/PaymenetCancelPage.tsx"));
const UserDashboardLayout = lazy(() => import("./layout/UserDashboardLayout"));
const UserOverviewPage = lazy(
  () => import("./pages/userdashboardPages/UserOverviewPage")
);
const UserProfilePage = lazy(
  () => import("./pages/userdashboardPages/UserProfilePage")
);

const MyRoutes = () => {
  return (
    <>
      <Suspense fallback={<AnimeLoader />}>
        <Routes>
          <Route path="login" element={<UserLogInPage />} />
          <Route path="signup" element={<UserSignUpPage />} />
          <Route path="/" element={<ProductLayout />}>
            <Route index element={<HomePage />} />
            {/* <Route index element={<Test />} /> */}
            <Route path="products">
              <Route path=":category" element={<ProductsPage />} />
              <Route path="wishlist" element={<WishlistPage />} />
            </Route>
            <Route />
            <Route path="product/:id" element={<SingleProductPage />} />
          </Route>
          <Route path="checkout" element={<CheckoutLayout />}>
            <Route path="bag" element={<BagPage />} />
            <Route path="address" element={<AddressPage />} />
            <Route path="payment" element={<Payment />} />
            <Route path="success/:id" element={<PaymentSuccessPage />} />
            <Route path="cancel/:id" element={<PaymenetCancelPage />} />
          </Route>
          <Route path="user" element={<UserDashboardLayout />}>
            <Route index element={<UserOverviewPage />} />
            <Route path="profile" element={<UserProfilePage />} />
            <Route path="orders" element={<UserOrderPage />} />
            <Route />
          </Route>
          <Route path="/saller" element={<h1>im saller page</h1>} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </>
  );
};

export default MyRoutes;
