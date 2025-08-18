import {
  PackageOpen,
  ClipboardList,
  MapPinHouse,
  BookUser,
} from "lucide-react";

const UserOverviewPage = () => {
  const overviewItems = [
    {
      title: "Orders",
      desc: "Check your order status",
      icon: <PackageOpen strokeWidth={1.5} size={50} />,
    },
    {
      title: "Wishlist",
      desc: "All your curated product collections",
      icon: <ClipboardList strokeWidth={1.5} size={50} />,
    },
    {
      title: "Address",
      desc: "Save, edit, or remove your shipping and billing addresses.",
      icon: <MapPinHouse strokeWidth={1.5} size={50} />,
    },
    {
      title: "Profile Details",
      desc: "Change your profile details",
      icon: <BookUser strokeWidth={1.5} size={50} />,
    },
  ];
  return (
    <div className="h-full flex flex-col space-y-6">
      {/* Top Section (30%) */}
      <section className="flex justify-between items-center bg-gray-400/40 dark:bg-black/50 p-6 rounded-lg shadow-md h-[30%]">
        <div className="flex items-center space-x-4">
          <img
            src="https://via.placeholder.com/80"
            alt="Avatar"
            className="w-20 h-20 rounded-full object-cover"
          />
          <div>
            <h2 className="text-xl font-semibold">Welcome, John Doe</h2>
            <p className="text-sm text-gray-500 dark:text-gray-300">
              john@example.com
            </p>
          </div>
        </div>
        <button className="primaryButton transition">Edit</button>
      </section>

      {/* Bottom Section (70%) */}
      <section className="grid grid-cols-2 place-items-center gap-6 h-[70%]">
        {overviewItems.map((item, index) => (
          <div
            key={index}
            className="bg-violet-600 dark:bg-violet-800 p-6 rounded-xl shadow-md flex flex-col items-center justify-between 
             h-full text-center transition-transform duration-300 hover:scale-[1.04]"
          >
            {item.icon}

            <div className="mt-4">
              <h3 className="text-white dark:text-black text-lg font-semibold">
                {item.title}
              </h3>
              <p className="text-white dark:text-black text-sm">{item.desc}</p>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};

export default UserOverviewPage;
