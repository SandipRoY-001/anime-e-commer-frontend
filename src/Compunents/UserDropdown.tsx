import { Link } from "react-router";
import { ArrowUpDown, UserPen, LogOut } from "lucide-react";
import { useClerk } from "@clerk/clerk-react";

interface UserDropdownProps {
  setShowProfile: (show: boolean) => void;
}

const UserDropdown = ({ setShowProfile }: UserDropdownProps) => {
  // const { user, signOut } = useClerk();

  return (
    <div
      className="absolute top-full right-0 h-max w-max my-3 text-sm font-medium bg-white/60 backdrop-blur-lg dark:bg-[#1b1b1b] rounded-md"
      onMouseLeave={() => setShowProfile(false)}
    >
      <div className="bg-violet-600 p-4 rounded-t-md text-center">
        <p className="text-base text-white font-semibold cursor-default overflow-hidden whitespace-nowrap text-ellipsis">
          {/* Welcome {user?.username} */}
        </p>
      </div>
      <div className="m-4 space-y-2">
        <div className="w-full flex items-center justify-between hover:font-semibold hover:text-violet-700 cursor-pointer">
          <p>My Orders</p>
          <ArrowUpDown size={16} />
        </div>

        <Link
          to={"/user"}
          className="w-full flex items-center justify-between hover:font-semibold hover:text-violet-700 cursor-pointer"
        >
          <p>My Profile</p>
          <UserPen size={16} />
        </Link>

        <div
          className="w-full flex items-center justify-between font-semibold text-violet-700 cursor-pointer"
          // onClick={() => signOut()}
        >
          <p>Logout</p>
          <LogOut size={16} />
        </div>
      </div>
    </div>
  );
};

export default UserDropdown;
