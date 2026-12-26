
import {
  GraduationCap,
  Users,
  CalendarDays,
  Trophy,
  Target,
  Heart
} from "lucide-react";

import "./About.css";

function About() {
  const features = [
    {
      icon: <CalendarDays size={28} />,
      title: "Discover Events",
      description:
        "Explore different university events, workshops, seminars, and activities."
    },
    {
      icon: <Users size={28} />,
      title: "Student Community",
      description:
        "Connect with other students and become part of exciting campus activities."
    },
    {
      icon: <GraduationCap size={28} />,
      title: "Learning Opportunities",
      description:
        "Participate in educational events to improve your knowledge and skills."
    },
    {
      icon: <Trophy size={28} />,
      title: "Show Your Talent",
      description:
        "Get opportunities to showcase your abilities and achieve new milestones."
    }
  ];

  return (
    <section className="about-section" id="about">

      <div className="about-container">

        <div className="about-heading">
          <span className="about-label">
            <Heart size={16} />
            ABOUT OUR PLATFORM
          </span>

          <h2>
            Making Campus Life
            <span> More Exciting!</span>
          </h2>

          <p>
            We make it easier for students to discover,
            explore, and participate in university events.
            Our platform brings campus activities together
            in one convenient place.
          </p>
        </div>

        <div className="about-content">

          <div className="about-info">
            <div className="about-icon">
              <Target size={30} />
            </div>

            <h3>Our Mission</h3>

            <p>
              Our mission is to create an engaging campus
              environment where students can participate
              in events, develop their skills, and build
              meaningful connections.
            </p>

            <div className="about-highlight">
              <GraduationCap size={22} />
              <span>
                Connecting Students Through Campus Events
              </span>
            </div>
          </div>

          <div className="about-features">

            {features.map((feature, index) => (
              <div className="about-feature-card" key={index}>

                <div className="feature-icon">
                  {feature.icon}
                </div>

                <div>
                  <h4>{feature.title}</h4>
                  <p>{feature.description}</p>
                </div>

              </div>
            ))}

          </div>

        </div>

      </div>

    </section>
  );
}

export default About;