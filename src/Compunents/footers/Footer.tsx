import { Link } from "react-router";
import {
  Twitter,
  Facebook,
  Instagram,
  ShieldCheck,
  RotateCcw,
} from "lucide-react";
import { motion } from "motion/react";

const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{
        opacity: 1,
        transition: {
          duration: 1,
          ease: "easeOut",
          staggerChildren: 0.3,
        },
      }}
      viewport={{ once: true, amount: 0.2 }}
      className="static bottom-0 z-50 py-8 sm:px-12 border-t border-gray-300 dark:border-gray-900 bg-primaryColor dark:bg-[#1b1b1b] flex max-md:flex-col max-md:space-y-4 md:justify-between items-center"
    >
      {/* Left Section */}
      <motion.section
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        whileInView={{
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.6, ease: "easeOut" },
        }}
        viewport={{ once: true }}
        className="text-white flex max-md:justify-center h-full mx-auto md:ml-0 md:flex-col max-md:space-x-6 md:space-y-3 text-nowrap text-sm font-bold"
      >
        <motion.div
          whileInView={{ opacity: 1, scale: 1 }}
          initial={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.5 }}
        >
          <Link className="hover:text-violet-800 hover:underline" to={"/"}>
            About
          </Link>
        </motion.div>
        <motion.div
          whileInView={{ opacity: 1, scale: 1 }}
          initial={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Link className="hover:text-violet-800 hover:underline" to={"/"}>
            Contact
          </Link>
        </motion.div>
        <motion.div
          whileInView={{ opacity: 1, scale: 1 }}
          initial={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Link className="hover:text-violet-800 hover:underline" to={"/"}>
            Support
          </Link>
        </motion.div>
        <motion.div
          whileInView={{ opacity: 1, scale: 1 }}
          initial={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <Link className="hover:text-violet-800 hover:underline" to={"/"}>
            Privacy Policy
          </Link>
        </motion.div>
      </motion.section>

      {/* Right Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{
          opacity: 1,
          y: 0,
          transition: { duration: 0.8, ease: "easeOut", staggerChildren: 0.25 },
        }}
        viewport={{ once: true }}
        className="h-full mx-auto md:mr-0 flex flex-col items-center justify-center space-y-4 text-nowrap"
      >
        {/* social media */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="h-[50%] flex space-x-3 justify-center md:justify-end"
        >
          <Twitter className="text-white hover:drop-shadow-[0_0_5px_#5B21B6] hover:scale-110 backdrop-blur-md" />
          <Facebook className="text-white hover:drop-shadow-[0_0_5px_#5B21B6] hover:scale-110 backdrop-blur-md" />
          <Instagram className="text-white hover:drop-shadow-[0_0_5px_#5B21B6] hover:scale-110 backdrop-blur-md" />
        </motion.div>

        {/* Payment Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="h-[50%] flex space-x-4 justify-center md:justify-end"
        >
          <div className="flex md:justify-end space-x-2 text-white">
            <ShieldCheck size={30} />
            <div className="flex flex-col text-sm">
              <span className="font-semibold">Secure</span>
              <span>Payment</span>
            </div>
          </div>

          <div className="flex md:justify-end space-x-2 text-white">
            <RotateCcw size={26} />
            <div className="flex flex-col text-sm">
              <span className="font-semibold">Easy Returns</span>
              <span>24/7 Support</span>
            </div>
          </div>
        </motion.div>

        {/* CopyRight */}
        <motion.span
          className="text-white font-semibold mx-auto px-2"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          © {new Date().getFullYear()} www.StoryPixel.com &nbsp; All rights
          reserved.
        </motion.span>
      </motion.section>
    </motion.footer>
  );
};

export default Footer;
{
  (" ");
}
{
  ("");
}
