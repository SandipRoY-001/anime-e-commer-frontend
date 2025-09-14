import { useEffect } from "react";
import { Outlet, useNavigate, useLocation } from "react-router";
import CheckoutHeader from "../Compunents/headers/CheckOutHeader";
import { useUser } from "@clerk/clerk-react";
import AnimeLoader from "../pages/LoadingPage";
import { Toaster } from "react-hot-toast";

const CheckoutLayout = () => {
  const { isLoaded, isSignedIn } = useUser();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (isLoaded && !isSignedIn) {
      navigate("/login", {
        state: { pathName: location.pathname },
        replace: true,
      });
    }
  }, [isLoaded, isSignedIn, navigate, location]);

  if (!isLoaded) {
    return <AnimeLoader />;
  }

  if (!isSignedIn) {
    return;
  }

  return (
    <>
      <Toaster />
      <CheckoutHeader />
      <Outlet />
    </>
  );
};

export default CheckoutLayout;
