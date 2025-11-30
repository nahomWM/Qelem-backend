import React, { useState } from "react";
import { events as initialEvents } from "../../assets/data/events";

const ManageEvents = () => {
  const [events, setEvents] = useState(initialEvents);
  const [search, setSearch] = useState("");

  // Delete event
  const handleDelete = (id) => {
    setEvents(events.filter((e) => e.id !== id));
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">Manage Events</h2>

        <input
          type="text"
          placeholder="Search event..."
          className="px-4 py-2 rounded-lg border bg-white shadow-sm"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Event Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {events
          .filter((ev) =>
            ev.name.toLowerCase().includes(search.toLowerCase())
          )
          .map((ev) => (
            <div
              key={ev.id}
              className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition"
            >
              {/* Image */}
              <img
                src={ev.Image}
                alt={ev.name}
                className="w-full h-40 object-cover rounded-lg mb-3"
              />

              {/* Title */}
              <h3 className="font-bold text-lg">{ev.name}</h3>
              <p className="text-sm text-gray-500">{ev.type}</p>

              {/* Date */}
              <div className="mt-3 flex items-center text-sm text-gray-600">
                <span className="mr-2 font-semibold">Date:</span>
                {ev.date.month} {ev.date.day}, {ev.date.year}
              </div>

              {/* Time */}
              <div className="mt-1 text-sm text-gray-600">
                <span className="font-semibold">Time:</span> {ev.time}
              </div>

              {/* Prize */}
              <div className="mt-1 text-sm text-gray-600">
                <span className="font-semibold">Prizes:</span> {ev.prize}
              </div>

              {/* Certificate */}
              <div className="mt-1 text-sm text-gray-600">
                <span className="font-semibold">Certificate:</span> {ev.certification}
              </div>

              {/* Description */}
              <p className="mt-3 text-gray-700 text-sm">{ev.description}</p>

              {/* Actions */}
              <div className="mt-4 flex justify-end gap-3">
                <button className="px-3 py-1 bg-yellow-500 text-white rounded-lg text-sm hover:bg-yellow-600">
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(ev.id)}
                  className="px-3 py-1 bg-red-600 text-white rounded-lg text-sm hover:bg-red-700"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
      </div>

      {/* If no results */}
      {events.length === 0 && (
        <p className="text-center text-gray-500 mt-10">No events available.</p>
      )}
    </div>
  );
};

export default ManageEvents;
