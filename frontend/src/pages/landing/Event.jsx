import React from "react";
import { Link } from "react-router-dom";
import { events } from "../../assets/data/events.js";
import Page_Title from "../../components/landing/Page_Title";
import { useTheme } from "../../context/ThemeContext";

import {
  Clock,
  MapPin,
  Trophy,
  CheckCircle,
  Target,
  CalendarDays,
} from "lucide-react";

const Event = () => {
  const { theme } = useTheme();

  return (
    <div>
      <Page_Title description={"about"} title={"Events"} />

      <section
        className="py-24"
        style={{ backgroundColor: theme.colors.background }}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {events.map((event) => (
              <div
                key={event.id}
                className="rounded-2xl p-8 transition hover:-translate-y-2"
                style={{
                  backgroundColor: theme.colors.background,
                  boxShadow: "0 15px 35px rgba(0,0,0,0.12)",
                }}
              >
                {/* Date & Time */}
                <div className="flex items-center justify-between mb-6">
                  <span
                    className="flex items-center gap-2 px-4 py-1 text-sm font-semibold rounded-full"
                    style={{
                      backgroundColor: theme.colors.primary,
                      color: theme.colors.contrast,
                    }}
                  >
                    <CalendarDays size={16} />
                    {event.date.month} {event.date.day}, {event.date.year}
                  </span>

                  <span
                    className="flex items-center gap-2 text-sm font-semibold"
                    style={{ color: theme.colors.text }}
                  >
                    <Clock size={16} />
                    {event.time}
                  </span>
                </div>

                {/* Title */}
                <h3
                  className="text-2xl font-bold mb-3"
                  style={{ color: theme.colors.heading }}
                >
                  {event.type}
                </h3>

                {/* Description */}
                <p
                  className="mb-6 text-sm leading-relaxed"
                  style={{ color: theme.colors.text }}
                >
                  {event.description}
                </p>

                {/* Details */}
                <div className="grid grid-cols-2 gap-3 text-sm mb-8">
                  <p
                    className="flex items-center gap-2"
                    style={{ color: theme.colors.text }}
                  >
                    <MapPin size={16} />
                    Online / Remote
                  </p>

                  <p
                    className="flex items-center gap-2"
                    style={{ color: theme.colors.text }}
                  >
                    <Trophy size={16} />
                    {event.prize}
                  </p>

                  <p
                    className="flex items-center gap-2"
                    style={{ color: theme.colors.text }}
                  >
                    <CheckCircle size={16} />
                    {event.certification}
                  </p>

                  <p
                    className="flex items-center gap-2"
                    style={{ color: theme.colors.text }}
                  >
                    <Target size={16} />
                    Limited Seats
                  </p>
                </div>

                {/* Register Button */}
                <Link
                  to="#"
                  className="inline-block w-full text-center py-3 rounded-lg font-semibold transition"
                  style={{
                    backgroundColor: theme.colors.primary,
                    color: theme.colors.contrast,
                  }}
                >
                  Register Now →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Event;
