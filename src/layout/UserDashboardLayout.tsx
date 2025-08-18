import ThemeButton from "../Compunents/LightandDarkButton";
import { useUser } from "@clerk/clerk-react";
import { Link, NavLink, Outlet, useNavigate } from "react-router";
import { Toaster } from "react-hot-toast";

const UserDashboardLayout = () => {
  const { isSignedIn, isLoaded } = useUser();

  const navItems = [
    { path: "/user", id: "overview", label: "Overview" },
    { path: "/user/profile", id: "edit", label: "Edit Profile" },
    { path: "/user", id: "orders", label: "My Orders" },
    { path: "/user", id: "addresses", label: "Addresses" },
  ];

  const navigate = useNavigate();

  if (!isLoaded) {
    return <h1>loading</h1>;
  }

  if (!isSignedIn) {
    navigate("/login");
  }

  return (
    <div className="flex h-screen w-screen transition-colors duration-300">
      {/* Left Navigation */}
      <aside className="w-1/3 min-w-[250px] bg-violet-600 dark:bg-violet-800 text-white p-5 pr-0 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between px-4 mb-8">
            {/* logo */}
            <Link
              to={"/"}
              className="font-extrabold text-3xl text-transparent bg-clip-text whitespace-nowrap bg-gradient-to-r from-indigo-700 to-purple-900 text-shadow"
            >
              Story Pixel
            </Link>
            <h1 className="text-2xl font-bold">Account</h1>
            <ThemeButton />
          </div>

          <nav className="flex flex-col space-y-4">
            {navItems.map((item) => (
              <NavLink
                to={item.path}
                key={item.id}
                className={({
                  isActive,
                }) => `relative text-left p-4 transition-all duration-200
                  ${
                    isActive
                      ? "bg-gradient-to-l from-violet-600 to-gray-200 dark:from-violet-800 dark:to-gray-200 text-violet-600 dark:bg-white/20 font-semibold"
                      : "hover:bg-white/10 dark:hover:bg-white/10"
                  }`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="text-sm opacity-70">© 2025 E-Commerce</div>
      </aside>

      {/* Right Content Area */}
      <main className="w-2/3 p-8 overflow-auto">
        <Toaster />
        <Outlet />
        {/* {activeTab === "overview" && <UserOverviewPage />} */}

        {/* Other tabs */}
        {/* {activeTab === "edit" && (
 
        )} */}
        {/* {activeTab === "orders" && (
          <section>
            <h2 className="text-3xl font-bold mb-4">My Orders</h2>
            <p>Track your orders here.</p>
          </section>
        )} */}
        {/* {activeTab === "addresses" && (
          <section>
            <h2 className="text-3xl font-bold mb-4">My Addresses</h2>
            <p>Manage your saved addresses here.</p>
          </section>
        )} */}
      </main>
    </div>
  );
};

export default UserDashboardLayout;
