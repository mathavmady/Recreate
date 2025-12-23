import React, { useState } from "react";
import { FaFacebookF, FaGithub, FaTwitter, FaYoutube } from "react-icons/fa";
import { Link } from "react-router-dom";
import "../styles/Nav.css";
import logo from "../assets/logo-light.jpg";
import { MdOutlineShoppingCart } from "react-icons/md";
import { FiSearch } from "react-icons/fi";
import { navItems } from "./NavItems";
import Dropdown from "./Dropdown";
import { MdKeyboardArrowDown } from "react-icons/md";

const Nav = () => {
  const [dropdown, setDropdown] = useState(null);

  return (
    <div className="container">
      <nav className="nav">
        <div className="icon">
          <FaFacebookF className="f" size={18} />
          <FaTwitter className="tt" size={18} />
          <FaYoutube className="y" size={18} />
          <FaGithub className="g" size={18} />
        </div>
        <div className="details">
          <p>info@converta.com</p>
          <p>+1 212 946 2700</p>
          <Link className="sign">Sign In</Link>
        </div>
      </nav>

      <div
        style={{
          display: "flex",
          alignItems:'baseline',
          justifyContent: "space-around",
          marginLeft: "80px",
        }}
      >
        <img src={logo} alt="logo" />

        <ul className="nav-items link">
          {navItems.map((item) => (
            <li
              key={item.id}
              className={item.cName}
              onMouseEnter={() => setDropdown(item.dropdown ? item.id : null)}
              onMouseLeave={() => setDropdown(null)}
            >
              <Link to={item.path} className="item">
                {item.title} {item.dropdown && <span><MdKeyboardArrowDown /></span>}
              </Link>
              {dropdown === item.id && item.dropdown && (
                <Dropdown items={item.dropdown} />
              )}
            </li>
          ))}
        <div style={{ display: "flex", gap: "15px",color:'white'}}>
          <div>
          <MdOutlineShoppingCart size={20} style={{position:"absolute"}}/>
          <div className="shop-c">
            <div className="shop-count"></div>
            <div className="shop-count2"></div>
          </div>
          </div>
          <FiSearch size={20} />
        </div>
        </ul>

      </div>
    </div>
  );
};

export default Nav;
