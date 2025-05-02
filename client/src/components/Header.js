import React, { useState } from "react";

// Images
import Logo from "../img/logo.png";
// Icons
import { SlBag } from "react-icons/sl";
import { FiMenu } from "react-icons/fi";

// Link
import { Link } from "react-router-dom";

// Components
import SearchForm from "../components/SearchForm";
import CategoryNavMobile from "../components/CategoryNavMobile";
import Cart from "../components/Cart";

const Header = () => {
  return (
    <header>
      <div className="container mx-auto">
        <div>
          {/* Menu */}
          <div>
            <FiMenu />
          </div>
          {/* Category Mobile */}
          <div>
            <CategoryNavMobile />
          </div>
          {/* Logo*/}
          <Link to={"/"}>
            <img src={Logo} alt="LogoIcon" />
          </Link>
          {/* SearchForm Desktop*/}
          <div className="hidden w-full xl:flex xl:max-w-[734px] bg-pink-200/10">
            <SearchForm />
          </div>
        </div>

        <div className="lg:hidden">
          <SearchForm />
        </div>
      </div>
    </header>
  );
};

export default Header;
