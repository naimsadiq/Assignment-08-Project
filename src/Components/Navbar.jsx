import React from "react";
import { Link, NavLink } from "react-router";
import logo from "../assets/logo.png";
import github from "../assets/github.png";

const Navbar = () => {
  const navLinksClass =
    "font-medium text-black px-4 py-2 rounded-md transition duration-300 hover:bg-gradient-to-r hover:from-[#632EE3] hover:to-[#9F62F2] hover:text-white";

  const links = [
    { name: "Home", path: "/" },
    { name: "Apps", path: "/apps" },
    { name: "Installation", path: "/installation" },
  ];

  return (
    <div className="navbar md:w-10/12 mx-auto">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            {links.map((link, index) => (
              <li key={index}>
                <NavLink
                  to={link.path}
                  className={({ isActive }) =>
                    isActive
                      ? `${navLinksClass} bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white`
                      : navLinksClass
                  }
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
        <Link
          to="/"
          className="text-xl bg-linear-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent md:h-10 h-7 flex items-center font-bold"
        >
          <img className="h-full" src={logo} alt="" /> HERO.IO
        </Link>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          {links.map((link, index) => (
            <li className="md:mr-3" key={index}>
              <NavLink
                to={link.path}
                className={({ isActive }) =>
                  isActive
                    ? `${navLinksClass} bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white`
                    : navLinksClass
                }
              >
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
      <div className="navbar-end">
        <a
          href="https://github.com/naimsadiq"
          target="blank"
          className="bg-linear-to-r from-[#632EE3] to-[#9F62F2] text-[#FFFFFF] font-semibold md:py-2 md:px-5 py-1.5 px-4 rounded-[6px] flex gap-[4px] items-center "
        >
          {" "}
          <img className="w-5" src={github} alt="" />
          Contribute
        </a>
      </div>
    </div>
  );
};

export default Navbar;
