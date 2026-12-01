import { NavLink } from "react-router-dom";
import Logo from "./assets/Images/Film-Frame-Logo.png";

export const Header = () => {
  return (
    <div className="flex items-center justify-center">
      <NavLink to="/">
        <img
          src={Logo}
          alt="FrameFilm"
          className="w-12 h-auto sm:w-20 color-icon self-center mt-5 "
        />
      </NavLink>
    </div>
  );
};
