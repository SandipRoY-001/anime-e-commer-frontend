import React from "react";
import { Link } from "react-router";
import {
  Twitter,
  Facebook,
  Instagram,
  ShieldCheck,
  RotateCcw,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="w-full py-8 px-12 border-t border-gray-300 dark:border-gray-800 flex max-md:flex-col max-md:space-y-4 md:justify-between">
      <section className="flex max-md:justify-center h-full mx-auto md:ml-0 md:flex-col max-md:space-x-6 md:space-y-3 text-nowrap text-sm font-medium">
        <Link className="hover:text-violet-800 hover:underline" to={"/"}>
          About
        </Link>
        <Link className="hover:text-violet-800 hover:underline" to={"/"}>
          Contact
        </Link>
        <Link className="hover:text-violet-800 hover:underline" to={"/"}>
          Support
        </Link>
        <Link className="hover:text-violet-800 hover:underline" to={"/"}>
          Privacy Policy
        </Link>
      </section>

      <section className="h-full mx-auto md:mr-0 flex flex-col space-y-4 text-nowrap">
        {/* social media */}
        <div className="h-[50%] flex space-x-3 justify-center md:justify-end">
          <Twitter className="text-violet-800 hover:drop-shadow-[0_0_5px_#5B21B6]" />
          <Facebook className="text-violet-800 hover:drop-shadow-[0_0_5px_#5B21B6]" />
          <Instagram className="text-violet-800 hover:drop-shadow-[0_0_5px_#5B21B6]" />
        </div>
        {/* Payment Info */}
        <div className="h-[50%] flex space-x-4 justify-center md:justify-end ">
          <div className="flex md:justify-end space-x-2">
            <ShieldCheck size={30} />
            <div className="flex flex-col text-sm">
              <span className="font-semibold">Secure</span>
              <span>Payment</span>
            </div>
          </div>

          <div className="flex md:justify-end space-x-2">
            <RotateCcw size={26} />
            <div className="flex flex-col text-sm">
              <span className="font-semibold">Easy Returns</span>
              <span>24/7 Support</span>
            </div>
          </div>
        </div>

        {/* copyRight */}
        <span>
          © {new Date().getFullYear()} www.StoryPixel.com. All rights reserved.
        </span>
      </section>
    </footer>
  );
};

export default Footer;
