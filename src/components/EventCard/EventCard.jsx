
import {
  CalendarDays,
  Clock,
  MapPin,
  ArrowRight,
  Users
} from "lucide-react";

import "./EventCard.css";

function EventCard({ event }) {

  return (

    <article className="event-card">

      {/* Event Image */}

      <div className="event-image-container">

        <img
          src={event.image}
          alt={event.title}
          className="event-image"
        />

        <span className="event-category">
          {event.category}
        </span>

      </div>


      {/* Event Content */}

      <div className="event-content">

        <h3 className="event-title">
          {event.title}
        </h3>


        <p className="event-description">
          {event.description}
        </p>


        {/* Event Details */}

        <div className="event-details">

          <div className="event-detail">

            <CalendarDays size={17} />

            <span>{event.date}</span>

          </div>


          <div className="event-detail">

            <Clock size={17} />

            <span>{event.time}</span>

          </div>


          <div className="event-detail">

            <MapPin size={17} />

            <span>{event.venue}</span>

          </div>


          <div className="event-detail">

            <Users size={17} />

            <span>{event.seats} Available Seats</span>

          </div>

        </div>


        {/* Registration Button */}

        <a
          href="#registration"
          className="event-register-btn"
        >

          Register Now

          <ArrowRight size={18} />

        </a>

      </div>

    </article>

  );

}

export default EventCard;