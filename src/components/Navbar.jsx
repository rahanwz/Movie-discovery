import { NavLink } from "react-router-dom";
import homeIcon from "/Images/home.svg";
import cinemaIcon from "/Images/cinema.svg";
import seriesIcon from "/Images/series.svg";
import categoryIcon from "/Images/category.svg";
import profileIcon from "/Images/profile.svg";
// import { useState } from "react";

const Navbar = () => {
  // const [isMenuOpen, setIsMenuOpen] = useState(false);

  const links = [
    {
      to: "/",
      name: "Home",
      icon: homeIcon,
      end: true,
    },
    {
      to: "/cinema",
      name: "Cinema",
      icon: cinemaIcon,
    },
    {
      to: "/series",
      name: "Series",
      icon: seriesIcon,
    },
    {
      to: "/category",
      name: "Category",
      icon: categoryIcon,
    },
    {
      to: "/profile",
      name: "Profile",
      icon: profileIcon,
    },
  ];

  const listLink = links.map((item) => {
    return (
      <NavLink
        key={item.to}
        end={item.end}
        to={item.to}
        className="flex items-center focus-visible:ring p-2 group rounded-4xl"
        aria-label={item.name}
      >
        {({ isActive }) => {
          return (
            <span
              style={{
                maskImage: `url("${item.icon}")`,
                WebkitMaskImage: `url("${item.icon}")`,
              }}
              className={`inline-block mask-no-repeat mask-center mask-contain w-7 h-7 transition duration-300 ease-in-out group-active:scale-90 ${isActive ? "bg-(--green-color) scale-110" : "bg-(--main-color-text)"} `}
            ></span>
          );
        }}
      </NavLink>
    );
  });
  return (
    <>
      {/* <Header /> */}
      {/* navbar */}

      <nav className="border-color flex flex-row fixed left-4 right-4 bottom-6 justify-between items-center backdrop-blur-xl z-50 p-2 rounded-3xl">
        {listLink}
      </nav>
    </>
  );
};

export default Navbar;
