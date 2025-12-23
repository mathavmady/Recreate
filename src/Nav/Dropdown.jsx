import React from "react";
import { Link } from "react-router-dom";
import "../styles/Dropdown.css";

function Dropdown({ items }) {
  return (
    <ul className="services-submenu">
      {items.map((item) => (
        <li key={item.id}>
          <Link to={item.path} className={item.cName}>
            {item.title}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default Dropdown;
