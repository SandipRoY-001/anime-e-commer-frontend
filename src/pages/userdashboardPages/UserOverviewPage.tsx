import { useUser } from "@clerk/clerk-react";
import {
  PackageOpen,
  ClipboardList,
  MapPinHouse,
  BookUser,
} from "lucide-react";
import AnimeLoader from "../LoadingPage";
import { Link } from "react-router";

const overviewItems = [
  {
    link: "user/orders",
    title: "Orders",
    desc: "Check your order status",
    icon: (
      <PackageOpen className="text-primaryColor" strokeWidth={1.5} size={50} />
    ),
  },
  {
    link: "products/wishlist",
    title: "Wishlist",
    desc: "All your curated product collections",
    icon: (
      <ClipboardList
        className="text-primaryColor"
        strokeWidth={1.5}
        size={50}
      />
    ),
  },
  {
    link: "user/address",
    title: "Address",
    desc: "Save, edit, or remove your shipping and billing addresses.",
    icon: (
      <MapPinHouse className="text-primaryColor" strokeWidth={1.5} size={50} />
    ),
  },
  {
    link: "user/profile",
    title: "Profile Details",
    desc: "Change your profile details",
    icon: (
      <BookUser className="text-primaryColor" strokeWidth={1.5} size={50} />
    ),
  },
];

const UserOverviewPage = () => {
  const { isLoaded, user } = useUser();
  if (!isLoaded) return <AnimeLoader />;
  return (
    <div className="h-full flex flex-col space-y-6">
      {/* Top Section (30%) */}
      <section className="flex justify-between items-center bg-primaryColor/40 dark:bg-primaryColor/40 backdrop-blur-lg p-6 rounded-lg shadow-md h-[30%]">
        <div className="flex items-center space-x-4">
          <img
            src="https://i.sstatic.net/l60Hf.png"
            alt="Avatar"
            className="w-20 h-20 rounded-full object-cover"
          />
          <div>
            <h2 className="text-xl font-bold text-primaryColor">
              Welcome, {user?.username}{" "}
            </h2>
            <p className="text-sm text-texts dark:text-gray-400">
              {user?.emailAddresses[0].emailAddress}
            </p>
          </div>
        </div>
      </section>

      {/* Bottom Section */}
      <section className="grid grid-cols-2 place-items-center gap-6 h-[70%]">
        {overviewItems.map((item, index) => (
          <div
            onClick={() => (window.location.href = item.link)}
            key={index}
            className="bg-gray-800/20 dark:bg-black/20 backdrop-blur-lg p-6 rounded-xl shadow-md flex flex-col items-center justify-between 
             h-full text-center transition-transform duration-300 hover:scale-[1.04] cursor-pointer"
          >
            {item.icon}

            <div className="mt-4">
              <h3 className="text-secondaryColor font-bold">{item.title}</h3>
              <p className="text-texts dark:text-gray-400 text-sm">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};

export default UserOverviewPage;
