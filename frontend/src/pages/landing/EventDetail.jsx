import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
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

const EventDetail = () => {
  const { theme } = useTheme();
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchEvent = async () => {
    try {
      setLoading(true);
      const res = await fetch(`https://qelem-backend.onrender.com/api/events/${id}`);
      const data = await res.json();
      setEvent(data);
    } catch (error) {
      console.error("Failed to fetch event:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvent();
  }, [id]);

  if (loading)
    return (
      <div className="max-w-7xl mx-auto px-4 py-20">
        <SkeletonCard showImage lines={6} action={true} />
      </div>
    );

  if (!event) return <p className="text-center py-20 text-gray-500">Event not found.</p>;

  return (
    <section
      className="py-24"
      style={{ backgroundColor: theme.colors.background }}
    >
      <div className="max-w-5xl mx-auto px-4">
        {/* Event Header */}
        <h1
          className="text-4xl font-bold mb-4"
          style={{ color: theme.colors.heading }}
        >
          {event.name}
        </h1>
        <p className="text-gray-500 mb-6">{event.description}</p>

        {/* Event Meta */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8 text-sm">
          <p className="flex items-center gap-2" style={{ color: theme.colors.text }}>
            <CalendarDays size={16} />{" "}
            {event.status === "upcoming"
              ? "Upcoming"
              : new Date(event.date).toLocaleDateString()}
          </p>
          <p className="flex items-center gap-2" style={{ color: theme.colors.text }}>
            <Clock size={16} /> {event.status === "upcoming" ? "" : event.time}
          </p>
          <p className="flex items-center gap-2" style={{ color: theme.colors.text }}>
            <MapPin size={16} /> {event.locationType || "Online / Remote"}
          </p>
          <p className="flex items-center gap-2" style={{ color: theme.colors.text }}>
            <Trophy size={16} /> 1st, 2nd, 3rd Prizes
          </p>
          <p className="flex items-center gap-2" style={{ color: theme.colors.text }}>
            <CheckCircle size={16} /> Participation Certificate
          </p>
          <p className="flex items-center gap-2" style={{ color: theme.colors.text }}>
            <Target size={16} /> Deadline: {event.status === "upcoming" ? "TBA" : event.deadline}
          </p>
        </div>

        {/* Event Details */}
        <div className="mb-8 p-6 rounded-2xl" style={{ backgroundColor: theme.colors.hero2 }}>
          <h2 className="text-2xl font-semibold mb-3" style={{ color: theme.colors.primary }}>
            Event Details
          </h2>
          <p style={{ color: theme.colors.text }}>{event.longDescription || event.description}</p>
        </div>

        {/* Registration Button */}
        <Link
          to="#"
          className="inline-block w-full md:w-auto text-center py-3 px-8 rounded-lg font-semibold transition hover:scale-105"
          style={{
            backgroundColor: theme.colors.primary,
            color: theme.colors.contrast,
          }}
        >
          Register Now →
        </Link>
      </div>
    </section>
  );
};

export default EventDetail;
