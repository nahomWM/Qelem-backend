import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const Footer = () => {
  const containerVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <footer className="lg:px-20 bg-gradient-to-r from-[#021212] to-[#212135] text-gray-300 pt-20">
      <motion.div
        className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {/*  About */}
        <motion.div variants={itemVariants}>
          <Link to="/" className="text-2xl font-bold text-white block mb-4">
            Qelem Technologies
          </Link>

          <p className="text-sm leading-relaxed mb-4">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Inventore
            quam recusandae, veritatis error dolorum voluptatibus molestiae
            voluptas.
          </p>

          <p className="text-sm mb-1">
            <strong>Phone:</strong> +251 9 8905 4767
          </p>
          <p className="text-sm">
            <strong>Email:</strong> Qelem@gmail.com
          </p>

          {/*  Social Links */}
          <div className="flex gap-4 mt-5 text-xl">
            <Link className="hover:text-white transition" to="">
              <i className="bi bi-telegram"></i>
            </Link>
            <Link className="hover:text-white transition" to="">
              <i className="bi bi-youtube"></i>
            </Link>
            <Link className="hover:text-white transition" to="">
              <i className="bi bi-tiktok"></i>
            </Link>
            <Link className="hover:text-white transition" to="">
              <i className="bi bi-linkedin"></i>
            </Link>
          </div>
        </motion.div>

        {/*  Useful Links */}
        <motion.div variants={itemVariants}>
          <h4 className="text-lg font-semibold text-white mb-4">
            Useful Links
          </h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-white">Home</Link></li>
            <li><Link to="/about" className="hover:text-white">About us</Link></li>
            <li><Link to="/courses" className="hover:text-white">Courses</Link></li>
            <li><Link to="/event" className="hover:text-white">Events</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </motion.div>

        {/*  Courses */}
        <motion.div variants={itemVariants}>
          <h4 className="text-lg font-semibold text-white mb-4">
            Our Courses
          </h4>
          <ul className="space-y-2 text-sm">
            <li > <Link to="/coursedetail/1" className="hover:text-white transition cursor-pointer">
              Intro Web Development</Link>
            </li>
            <li > <Link to="/coursedetail/2" className="hover:text-white transition cursor-pointer">
              FrontEnd Web Development</Link>
            </li>
            <li > <Link to="/coursedetail/3" className="hover:text-white transition cursor-pointer">
              BackEnd Web Development</Link>
            </li>
            <li > <Link to="/coursedetail/4" className="hover:text-white transition cursor-pointer">
              FullStack Web Development</Link>
            </li>
          </ul>
        </motion.div>
      </motion.div>

      {/*  Copyright */}
      <div className="border-t border-white/10 mt-16 py-6 text-center text-sm text-gray-400">
        © Copyright 2025{" "}
        <span className="font-semibold text-white">
          Qelem Technologies
        </span>{" "}
        All Rights Reserved
      </div>
    </footer>
  );
};

export default Footer;
