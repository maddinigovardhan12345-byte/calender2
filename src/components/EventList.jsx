import React from "react";

export default function EventList({ events }) {
  if (events.length === 0) return null;

  const isConflict = events.length > 1;

  return (
    <div
      className={`mt-1 p-1 rounded text-xs text-gray-800 ${
        isConflict ? "bg-red-200" : "bg-blue-100"
      }`}
    >
      {events.map((event) => (
        <div key={event.id}>
          <strong>{event.title}</strong>
          <div className="text-[10px] text-gray-600">
            {event.time} • {event.duration}
          </div>
        </div>
      ))}
    </div>
  );
}
