import React, { useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  Box,
  IconButton,
  Avatar,
} from "@mui/material";
import { ArrowLeftIcon, ArrowRightIcon } from "@heroicons/react/24/solid";
import "../styles/client.css";

import a from "../assets/a1.jpg";
import b from "../assets/a2.jpg";
import c from "../assets/a3.jpg";

const testimonials = [
  {
    id: 1,
    name: "Ernest Smith",
    role: "Developer at Unixity",
    feedback:
      "Outstanding dedication to excellence, exceptional support received. Impressive service!",
    avatar: a,
  },
  {
    id: 2,
    name: "Stella Smith",
    role: "Engineer at Unify",
    feedback:
      "Expertise made all the difference, absolute pleasure to work with. Exceeded our expectations.",
    avatar: b,
  },
  {
    id: 3,
    name: "Thomas Smith",
    role: "Designer at Converta",
    feedback:
      "I highly recommend this agency. Testing for our project was done everything top-notch.",
    avatar: c,
  },
  {
    id: 4,
    name: "Stella Smith",
    role: "Engineer at Unify",
    feedback:
      "Expertise made all the difference, absolute pleasure to work with. Exceeded our expectations.",
    avatar: b,
  },
];

const Client = () => {
  const [current, setCurrent] = useState(0);
  const cardsToShow = 3;

  const prevSlide = () => {
    if (current > 0) {
      setCurrent((prev) => prev - 1);
    }
  };

  const nextSlide = () => {
    if (current < testimonials.length - cardsToShow) {
      setCurrent((prev) => prev + 1);
    }
  };

  const visibleCards = testimonials.slice(current, current + cardsToShow);

  return (
    <div className="client-container">
      <h1 className="client-header">What our clients are saying about us</h1>
      <Box display="flex" alignItems="center" justifyContent="center" mt={5}>
        <IconButton
          onClick={prevSlide}
          className="arrow-btn"
          disabled={current === 0}
        >
          <ArrowLeftIcon className="h-4 w-4 arrow" />
        </IconButton>
        <div>
          <Box display="flex" gap={3}>
            {visibleCards.map((t) => (
              <Card
                key={t.id}
                 className="fade-in-up"
                sx={{
                  border: "1px solid #E7E5EA",
                  borderRadius: "30px",
                  width: "300px",
                  p: 2,
                  boxShadow: "none",
                  textAlign: "center",
                }}
              >
                <CardContent>
                  <Box display="flex" alignItems="center" mb={2}>
                    <Avatar
                      src={t.avatar}
                      alt={t.name}
                      sx={{ width: 60, height: 60, mr: 2 }}
                    />
                    <Box textAlign="left">
                      <Typography
                        variant="h8"
                        fontWeight="bold"
                        className="client-n"
                      >
                        {t.name}
                      </Typography>
                      <Typography variant="body2" className="client-role">
                        {t.role}
                      </Typography>
                    </Box>
                  </Box>
                  <Typography
                    variant="body1"
                    className="client-f"
                    textAlign="left"
                  >
                    "{t.feedback}"
                  </Typography>
                </CardContent>
              </Card>
            ))}
          </Box>
        </div>
        <IconButton
          onClick={nextSlide}
          className="arrow-btn"
          disabled={current >= testimonials.length - cardsToShow}
        >
          <ArrowRightIcon className="h-4 w-4 arrow" />
        </IconButton>
      </Box>
    </div>
  );
};

export default Client;
