import React from "react";
import SEO from "../components/SEO";
import StatCard from "../components/StatCard";
import cards from "../data/DashData";

export default function Dashbord() {
  return (
    <>
      {/*
    <SEO
    title="Dashboard"
    description="NEWLIFE Hospital Management System dashboard"
    />
    */}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {cards.map((card) => (
          <StatCard
            key={card.id}
            titel={card.titel}
            count={card.count}
            icon={card.icon}
            color={card.color}
            iconColor={card.iconColor}
          />
        ))}
      </div>
    </>
  );
}