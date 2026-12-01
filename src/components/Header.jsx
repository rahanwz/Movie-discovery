import { NavLink } from "react-router-dom";
import logo from "/Images/Film-Frame-Logo.png";

export const Header = () => {
  return (
    <>
      {/* logo */}
      <div className="flex items-center justify-center">
        <NavLink to="/">
          <img
            src={logo}
            alt="Frame-Film"
            className="w-12 h-auto sm:w-20 color-icon self-center mt-5 "
          />
        </NavLink>
      </div>
    </>
  );
};
