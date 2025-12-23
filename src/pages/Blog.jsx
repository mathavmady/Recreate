import React from "react";
import "../styles/Blog.css";
import img1 from "../assets/bl1.jpg";
import img2 from "../assets/bl2.jpg";
import img3 from "../assets/bl3.jpg";
import img4 from "../assets/bl4.jpg";

const Blog = () => {
  const blogPosts = [
    {
      id: 1,
      image: img1,
      author: "ADMIN",
      date: "MARCH 1, 2023",
      title: "The 5 Ways To Improve Your Credibility Working From Home",
      description:
        "As a small-business owner, it's important to find high-quality information and educational resources you can trust to...",
    },
    {
      id: 2,
      image: img2,
      author: "ADMIN",
      date: "MARCH 1, 2023",
      title: "Fintech Startup Will Finance The Women-Owned Businesses",
      description:
        "As a small-business owner, it's important to find high-quality information and educational resources you can trust to...",
    },
    {
      id: 3,
      image: img3,
      author: "ADMIN",
      date: "MARCH 1, 2023",
      title: "4 Ways Businesses Can Conduct Productive Time Management",
      description:
        "As a small-business owner, it's important to find high-quality information and educational resources you can trust to...",
    },
  ];

  return (
    <div className="blog-container">
      <div className="blog-header">
        <div>
          <h1 className="blog-title">
            Latest news for businesses and startups
          </h1>
          <p className="blog-subtitle">
            Breaking news and analysis on business, including and finance.
          </p>
        </div>
        <button className="visit-blog-btn">Visit our blog</button>
      </div>
      <div className="blog-posts">
        {blogPosts.map((post) => (
          <div key={post.id} className="blog-card">
            <img src={post.image} alt={post.title} className="blog-image" />
            <div className="blog-content">
              <div className="blog-meta">
                <img src={img4} alt="img" className="blog-a-img" />
               
                <span className="blog-author">{post.author} </span>
                <span className="blog-dot"></span>
                <span className="blog-date">{post.date}</span>
                </div>
              <h3 className="blog-post-title">{post.title}</h3>
               <hr className="blog-divider" />
              <p className="blog-description">{post.description}</p>
              <button className="read-more-btn">Read More</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Blog;
