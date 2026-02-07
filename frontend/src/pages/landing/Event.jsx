import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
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
import SkeletonCard from "../../components/landing/skeleton/SkeletonCard";


const Event = () => {
  const { theme } = useTheme();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch events function
  const fetchEvents = async () => {
    try {
      setLoading(true);
      const res = await fetch("https://qelem-backend.onrender.com/api/events");
      const data = await res.json();
      setEvents(data);
    } catch (error) {
      console.error("Failed to fetch events:", error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch initially and then every 15 seconds
  useEffect(() => {
    fetchEvents();
    const interval = setInterval(fetchEvents, 15000); // 15 seconds
    return () => clearInterval(interval); // cleanup on unmount
  }, []);

  return (
    <div>
      <Page_Title description={"Our events, workshops, and hackathons help you to learn new skills, network with fellow developers, and take your tech journey to the next level."} title={"Events"} />

      <section
        className="py-24"
        style={{ backgroundColor: theme.colors.background }}
      >
        <div className="max-w-7xl mx-auto px-4">
            {loading ? (
              <section className="lg:px-20 pt-7 pb-20">
                <div className="container mx-auto px-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    {Array.from({ length: 4 }).map((_, i) => (
                      <SkeletonCard key={i} showImage lines={4} action={true} />
                    ))}
                  </div>
                </div>
              </section>
            ) : events.length === 0 ? (
              <p className="text-center text-gray-500">No events available.</p>
            ) : (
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
                     {event.status == "upcoming" ? "upcoming": new Date(event.date).toLocaleDateString()} 
                    </span>

                    <span
                      className="flex items-center gap-2 text-sm font-semibold"
                      style={{ color: theme.colors.text }}
                    >
                       {event.status == "upcoming" ? "":<Clock size={16} />}
                       {event.status == "upcoming" ? "": event.time} 
                      
                    </span>
                  </div>

                  {/* Title */}
                  <h3
                    className="text-2xl font-bold mb-3"
                    style={{ color: theme.colors.heading }}
                  >
                    {event.name}
                  </h3>

                  {/* Description */}
                  <p
                    className="mb-6 text-sm leading-relaxed"
                    style={{ color: theme.colors.text }}
                  >
                    {event.description || "learn new skills, network with fellow developers, and take your tech journey to the next level."}
                  </p>

                  {/* Details */}
                  <div className="grid grid-cols-2 gap-3 text-sm mb-8">
                    <p
                      className="flex items-center gap-2"
                      style={{ color: theme.colors.text }}
                    >
                      <MapPin size={16} />
                      {event.locationType || "Online / Remote"}
                    </p>

                    <p
                      className="flex items-center gap-2"
                      style={{ color: theme.colors.text }}
                    >
                      <Trophy size={16} />
                      1st , 2nd, 3rd Prizes
                    </p>

                    <p
                      className="flex items-center gap-2"
                      style={{ color: theme.colors.text }}
                    >
                      <CheckCircle size={16} />
                      Participation of certification 
                    </p>

                    <p
                      className="flex items-center gap-2"
                      style={{ color: theme.colors.text }}
                    >
                      
                       {event.status == "upcoming" ? "":<Target size={16} />}
                       {event.status == "upcoming" ? "": event.deadline} 
                    </p>
                  </div>

                  {/* Register Button */}
                  <div className="flex gap-3">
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
                  <Link
                    to="/event-detail"
                    className="inline-block w-full text-center my-2 py-3 rounded-lg font-semibold transition"
                    style={{
                      backgroundColor: theme.colors.primary,
                      color: theme.colors.contrast,
                    }}
                  >
                    View Detail →
                  </Link>
                  </div>
                 
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Event;
