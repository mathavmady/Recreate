import React from "react";
import taskImg from "../assets/2bg.jpg";
import "../styles/Task.css";

const BlocksIcon = ({ size = 20 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 28 28"
    fill="none"
    aria-hidden="true"
  >
    <rect x="2" y="2" width="11" height="11" rx="2" fill="#A78BFA" />
    <rect x="2" y="15" width="11" height="11" rx="2" fill="#F9A8D4" />
    <rect x="15" y="2" width="11" height="11" rx="2" fill="#FBBF24" />
    <rect
      x="18"
      y="0"
      width="8"
      height="8"
      transform="rotate(20 18 0)"
      rx="1.5"
      fill="#3B82F6"
    />
  </svg>
);

const SemiCircleIcon = ({ size = 20 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 28 28"
    fill="none"
    aria-hidden="true"
  >
    <circle cx="14" cy="14" r="12" fill="#FBBF24" />
    <path d="M2 14a12 12 0 0 0 12 12V2A12 12 0 0 0 2 14z" fill="#F3F4F6" />
    <path d="M14 5a9 9 0 0 0-9 9h9V5z" fill="#8B5CF6" />
    <rect x="12.2" y="6" width="2.2" height="16" rx="1" fill="#3B82F6" />
  </svg>
);

const features = [
  {
    icon: <BlocksIcon size={22} />,
    title: "Data & Analytics Consulting",
    desc: "Solutions include digital experience services that facilitate your ongoing success.",
    bg: "rgba(99,102,241,0.10)",
  },
  {
    icon: <SemiCircleIcon size={22} />,
    title: "Accelerating Workplace Collaboration",
    desc: "Solutions include digital experience services that facilitate your ongoing success.",
    bg: "rgba(250,204,21,0.12)",
  },
];

const Task = () => {
  return (
    <section className="heroimg">
      <h1 className="hero-headline">
        We specialise in the management and
        <br /> maintenance of your business
      </h1>
      <div className="hero-inner">
        <div className="hero-copy">
          <h2 className="hero-sub">
            Digital consulting for
            <br className="br-md" />
            growing your goals
          </h2>

          <p className="hero-desc">
            We help clients develop a digital strategy so they know what they
            need to do and why they need to do it.
          </p>

          <div className="features">
            {features.map((f, i) => (
              <div className="feature" key={i}>
                <span className="icon-badge" style={{ background: f.bg }}>
                  {f.icon}
                </span>
                <div className="feature-text">
                  <h3 className="feature-title">{f.title}</h3>
                  <p className="feature-desc">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <button className="cta">Get Started</button>
        </div>
        <div className="hero-media">
          <img src={taskImg} alt="Dashboard preview" className="media-img" />
        </div>
      </div>
    </section>
  );
};

export default Task;
