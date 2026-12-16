
import React from "react";
import SEO from "../components/SEO";
import StatCard from "../components/StatCard";

import { cards, secondCard } from "../data/DashData";

import TodayAppoiment from "../components/TodayAppoiment";
import BedOccup from "../components/BedOccup";
import MedStock from "../components/MedStock";
import BloodBank from "../components/BloodBank";

import YearIncomeChart from "../components/YearIncomeChart";
import MonthIncomeChart from "../components/MonthIncomeChart";
import RecentActivity from "../components/RecentActivity";
import StaffAttendance from "../components/StaffAttendance";

export default function Dashbord() {
  return (
    <>
      <SEO
        title="Dashboard"
        description="NEWLIFE Hospital Management System dashboard"
      />

      {/* Dashboard Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card) => (
          <StatCard
            key={card.id}
            titel={card.titel}
            number={card.number}
            description={card.description}
            chartColor={card.chartColor}
            chartData={card.chartData}
          />
        ))}
      </div>

      {/* Today's Hospital Information */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
        <TodayAppoiment data={secondCard[0]} />
        <BedOccup data={secondCard[1]} />
        <MedStock data={secondCard[2]} />
        <BloodBank data={secondCard[3]} />
      </div>

      {/* Income Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-5">
        <YearIncomeChart />
        <MonthIncomeChart />
      </div>

      {/* Recent Activity */}
      <div className="lg:col-span-2 mt-5">
        <RecentActivity />
      </div>

      {/* Staff Attendance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-5">
        <StaffAttendance />
      </div>
    </>
  );
}
