import React, { useState } from "react";
import "../styles/Subscription.css";
import { Card } from '@mui/material';

const plans = {
  monthly: [
    {
      name: "Personal",
      price: 14.99,
      features: [
        "Unlimited guest reviewers",
        "Unlimited projects",
        "Dedicated support"
      ]
    },
    {
      name: "Startup",
      price: 24.99,
      features: [
        "Unlimited guest reviewers",
        "Unlimited projects",
        "Dedicated support"
      ]
    },
    {
      name: "Business",
      price: 49.99,
      features: [
        "Unlimited guest reviewers",
        "Unlimited projects",
        "Dedicated support"
      ]
    }
  ],
  yearly: [
    {
      name: "Personal",
      price: 19.00,
      features: [
        "Unlimited guest reviewers",
        "Unlimited projects",
        "Dedicated support"
      ]
    },
    {
      name: "Startup",
      price: 29.00,
      features: [
        "Unlimited guest reviewers",
        "Unlimited projects",
        "Dedicated support"
      ]
    },
    {
      name: "Business",
      price: 59.00,
      features: [
        "Unlimited guest reviewers",
        "Unlimited projects",
        "Dedicated support"
      ]
    }
  ]
};

const Subscription = () => {
  const [billingPeriod, setBillingPeriod] = useState("monthly");

  return (
    <div className="s-container">
      <h1 className="s-head">Choose a plan and get started</h1>
      <p className="s-p">
        Scale your software operations through a custom engineering team. <br />
        Meet the demand of your company's
      </p>
      <Card className="s-btn">
        <button
          className={`s-b1 ${billingPeriod === "monthly" ? "active" : ""}`}
          onClick={() => setBillingPeriod("monthly")}
        >
          Monthly
        </button>
        <button
          className={`s-b2 ${billingPeriod === "yearly" ? "active" : ""}`}
          onClick={() => setBillingPeriod("yearly")}
        >
          Yearly
        </button>
      </Card>

      <div className="plans-container">
        {plans[billingPeriod].map((plan) => (
          <Card
            key={plan.name}
            className={`plan-card ${plan.name === "Startup" ? "highlight" : ""}`}
          >
            <h3 className="plan-name">{plan.name}</h3>
            <p className="plan-price">
              <span className="dollar-sign">$</span>
              {(() => {
                const [integerPart, decimalPart] = plan.price.toFixed(2).split(".");
                return (
                  <>
                    <span className="price-integer">{integerPart}</span>
                    <span className="price-decimal">.{decimalPart}</span>
                  </>
                );
              })()}
              <span className="period">/month</span>
            </p>
            <p className="plan-description">
              Our plans come with a 100% free 14 day trial. No credit card needed.
            </p>
            <ul className="plan-features">
              {plan.features.map((feature, index) => (
                <li key={index} className="feature-item">
                  <span className="checkmark">✓</span> {feature}
                </li>
              ))}
            </ul>
            <button className="subscribe-btn">Subscribe Now</button>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Subscription;
