import React, { useState } from "react";
import dayjs from "dayjs";
import eventsData from "../data/events.json";
import MonthNavigator from "./MonthNavigator";
import EventList from "./EventList";

export default function Calendar() {
  const [currentDate, setCurrentDate] = useState(dayjs());
  const today = dayjs();

  const daysInMonth = currentDate.daysInMonth();
  const startDay = currentDate.startOf("month").day();

  const days = [];
  for (let i = 0; i < startDay; i++) days.push(null);
  for (let i = 1; i <= daysInMonth; i++) days.push(i);

  const handlePrev = () => setCurrentDate(currentDate.subtract(1, "month"));
  const handleNext = () => setCurrentDate(currentDate.add(1, "month"));

  const getEventsForDate = (day) => {
    if (!day) return [];
    const dateStr = currentDate.date(day).format("YYYY-MM-DD");
    return eventsData.filter((event) => event.date === dateStr);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto bg-white shadow-lg rounded-2xl">
      <MonthNavigator currentDate={currentDate} onPrev={handlePrev} onNext={handleNext} />

      <div className="grid grid-cols-7 gap-2 text-center">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
          <div key={d} className="font-semibold text-gray-600">{d}</div>
        ))}

        {days.map((day, i) => {
          const isToday = day && currentDate.date(day).isSame(today, "day");
          const events = getEventsForDate(day);

          return (
            <div
              key={i}
              className={`border rounded-lg p-2 h-28 overflow-y-auto text-left ${
                isToday
                  ? "bg-yellow-100 border-yellow-500"
                  : "bg-gray-50 border-gray-200"
              }`}
            >
              {day && <div className="font-bold text-gray-700">{day}</div>}
              <EventList events={events} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
