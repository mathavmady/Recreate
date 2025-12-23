import React from "react";
import "../styles/Inbox.css";
import logo from "../assets/logo2.jpg";
import { FaFacebookF, FaGithub, FaTwitter, FaYoutube } from "react-icons/fa";

const Inbox = () => {
  return (
    <div className="inbox-page">
      <div className="inbox-container">
        <h1 className="inbox-title">Subscribe to Our Newsletter</h1>
        <p className="inbox-subtitle">
          Receive the latest technology & business news in your inbox.
      <br/>
          Select the newsletters you'd like to receive.
        </p>
        <div className="inbox-form">
          <input
            type="email"
            placeholder="Your email address"
            className="inbox-input"
          />
          <button className="inbox-button">Sign up</button>
        </div>
      </div>

      <footer className="footer">
        <div className="footer-up">
          <div>
            <div className="footer-logo">
              <img src={logo} className="footer-img" alt="logo" />
            </div>
            <div className="footer-description">
              Creative-powered to fuel your growth goals. We build world-class digital
              <br /> products, software and branding.
            </div>
          </div>
          <div className="footer-links">
            <div className="footer-column">
              <h3>Products</h3>
              <ul>
                <li>Unify App</li>
                <li>Page Builder</li>
                <li>Templates</li>
                <li>Pricing</li>
              </ul>
            </div>
            <div className="footer-column">
              <h3>Resources</h3>
              <ul>
                <li>Design</li>
                <li>Inspiration</li>
                <li>Blog</li>
                <li>Jobs</li>
              </ul>
            </div>
            <div className="footer-column">
              <h3>Support</h3>
              <ul>
                <li>Documentation</li>
                <li>Help Desk</li>
                <li>Video Guides</li>
                <li>Security</li>
              </ul>
            </div>
          </div>
        </div>
        <hr className="footer-hr"/>
        <div className="footer-bottom">
          <p>© 2023 Converta Theme. Codeless, LLC San Francisco, California, USA.</p>
          <div className="footer-social">
             <FaFacebookF className="f" size={18} />
                      <FaTwitter className="tt" size={18} />
                      <FaYoutube className="y" size={18} />
                      <FaGithub className="g" size={18} />
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Inbox;
