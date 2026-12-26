
import { CalendarDays } from "lucide-react";

import events from "../../data/events";
import EventCard from "../EventCard/EventCard";

import "./Events.css";

function Events() {

  return (

    <section className="events-section" id="events">

      <div className="events-container">


        {/* SECTION HEADING */}

        <div className="events-heading">

          <span className="events-label">

            <CalendarDays size={16} />

            CAMPUS ACTIVITIES

          </span>


          <h2>

            Explore Upcoming

            <span> Events</span>

          </h2>


          <p>

            Discover exciting opportunities, meet new people,
            and be part of unforgettable campus experiences.

          </p>

        </div>


        {/* EVENTS GRID */}

        <div className="events-grid">

          {events.map((event) => (

            <EventCard
              key={event.id}
              event={event}
            />

          ))}

        </div>


        {/* EVENTS FOOTER */}

        <div className="events-footer">

          <p>

            Don't miss out on exciting campus experiences!

          </p>

          <span>

            {events.length} Events Available

          </span>

        </div>


      </div>

    </section>

  );

}

export default Events;