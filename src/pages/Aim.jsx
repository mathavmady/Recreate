import React, { useEffect } from "react";
import { Card, CardContent, Typography, Box } from "@mui/material";
import {
  ClipboardDocumentListIcon,
  ComputerDesktopIcon,
  MegaphoneIcon,
  ShoppingCartIcon,
} from "@heroicons/react/24/solid";
import AOS from "aos";
import "aos/dist/aos.css"; 
import "../styles/Aim.css";

const services = [
  {
    id: 1,
    title: "Corporate Strategy",
    desc: "Together we transform your business from the people to the processes.",
    icon: (
      <ClipboardDocumentListIcon className="h-5 w-5" style={{ color: "#6D28D9" }} />
    ),
    bg: "#EDE9FE",
  },
  {
    id: 2,
    title: "Technology Services",
    desc: "Together we transform your business from the people to the processes.",
    icon: <ComputerDesktopIcon className="h-5 w-5" style={{ color: "#F59E0B" }} />,
    bg: "#FEF3C7",
  },
  {
    id: 3,
    title: "Business Consulting",
    desc: "Together we transform your business from the people to the processes.",
    icon: <MegaphoneIcon className="h-5 w-5" style={{ color: "#3B82F6" }} />,
    bg: "#DBEAFE",
  },
  {
    id: 4,
    title: "Operational Excellence",
    desc: "Together we transform your business from the people to the processes.",
    icon: <ShoppingCartIcon className="h-5 w-5" style={{ color: "#22C55E" }} />,
    bg: "#DCFCE7",
  },
];

const Services = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: false });
  }, []);

  return (
    <div style={{ backgroundColor: "white" }}>
      <div className="aim-text1">
        <p style={{ fontSize: "13px", fontWeight: "normal", color: "blue" }}>
          INVESTMENTS, REDUCE OPERATING COSTS AND MAINTENANCE OF YOUR BUSINESS
          TECHNOLOGY
        </p>
        <h1 className="aim">
          Our aim is to improve return on investments & reduce costs
        </h1>
      </div>

      <Box
        sx={{
          display: "flex",
          gap: "30px",
          mt: 5,
          justifyContent: "center",
          flexWrap: "wrap",
        }}
      >
        {services.map((service, index) => (
          <Card
            key={service.id}
            data-aos="fade-up"
            data-aos-delay={index * 200} 
            sx={{
              border: "1px solid #E7E5EA",
              borderRadius: "12px",
              boxShadow: "0px 4px 20px rgba(0,0,0,0.05)",
              transition: "transform 0.3s",
              height: "250px",
              width: "250px",
              marginBottom: 5,
              "&:hover": {
                boxShadow: "0px 15px 30px -5px rgba(57, 98, 231, 0.3)",
                border: 0,
              },
            }}
          >
            <CardContent>
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: "8px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: service.bg,
                  mt: 2,
                  mb: 3,
                  ml: 2,
                }}
              >
                {service.icon}
              </Box>
              <div className="aim-text">
                <Typography
                  fontWeight="bold"
                  style={{ color: "rgba(95, 93, 100, 1)" }}
                  gutterBottom
                >
                  {service.title}
                </Typography>
                <Typography
                  color="text.secondary"
                  style={{ width: "180px" }}
                >
                  {service.desc}
                </Typography>
              </div>
            </CardContent>
          </Card>
        ))}
      </Box>
    </div>
  );
};

export default Services;
