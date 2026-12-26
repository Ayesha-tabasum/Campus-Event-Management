
import {
  ArrowRight,
  CalendarDays,
  MapPin,
  Sparkles,
  Users
} from "lucide-react";

import "./Hero.css";

function Hero() {

  return (

    <section className="hero" id="home">

      <div className="hero-container">

        {/* LEFT CONTENT */}

        <div className="hero-content">

          <div className="hero-badge">
            <Sparkles size={16} />
            <span>University Events Platform</span>
          </div>

          <h1>
            Discover.
            <span> Connect.</span>
            <br />
            Experience.
          </h1>

          <p className="hero-description">

            Your campus, your community, your experiences.
            Discover exciting university events, connect
            with talented students, and create unforgettable
            memories.

          </p>


          {/* BUTTONS */}

          <div className="hero-buttons">

            <a href="#events" className="hero-primary-btn">

              Explore Events

              <ArrowRight size={19} />

            </a>


            <a href="/register" className="hero-secondary-btn">

              Register Now

            </a>

          </div>


          {/* SOCIAL PROOF */}

          <div className="hero-stats">

            <div className="stat-item">

              <div className="stat-icon">
                <Users size={20} />
              </div>

              <div>
                <h3>Students</h3>
                <p>One Community</p>
              </div>

            </div>


            <div className="stat-item">

              <div className="stat-icon">
                <CalendarDays size={20} />
              </div>

              <div>
                <h3>Events</h3>
                <p>Endless Experiences</p>
              </div>

            </div>

          </div>

        </div>


        {/* RIGHT VISUAL */}

        <div className="hero-visual">

          <div className="hero-image-wrapper">

            <img
              src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=900"
              alt="University students attending an event"
              className="hero-image"
            />


            {/* FLOATING EVENT CARD */}

            <div className="floating-card">

              <div className="floating-icon">
                <CalendarDays size={22} />
              </div>

              <div>
                <h4>Exciting Events</h4>
                <p>Something for everyone!</p>
              </div>

            </div>


            {/* LOCATION CARD */}

            <div className="location-card">

              <MapPin size={18} />

              <span>On Your Campus</span>

            </div>

          </div>

        </div>

      </div>

    </section>

  );

}

export default Hero;