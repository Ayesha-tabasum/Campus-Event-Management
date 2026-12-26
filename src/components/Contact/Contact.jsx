import { useState } from "react";

import {
  Mail,
  Phone,
  MapPin,
  Send,
  MessageCircle
} from "lucide-react";

import "./Contact.css";

function Contact() {

  const initialForm = {
    name: "",
    email: "",
    subject: "",
    message: ""
  };

  const [formData, setFormData] = useState(initialForm);

  const [feedback, setFeedback] = useState({
    type: "",
    text: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const cleanedData = {
      name: formData.name.trim(),
      email: formData.email.trim().toLowerCase(),
      subject: formData.subject.trim(),
      message: formData.message.trim()
    };

    if (Object.values(cleanedData).some(value => !value)) {
      setFeedback({
        type: "error",
        text: "Please fill in all fields."
      });

      return;
    }

    try {
      const existingMessages = JSON.parse(
        localStorage.getItem("campus_messages") || "[]"
      );

      if (!Array.isArray(existingMessages)) {
        throw new Error("Invalid message data");
      }

      const newMessage = {
        ...cleanedData,
        id: Date.now(),
        submittedAt: new Date().toISOString()
      };

      existingMessages.push(newMessage);

      localStorage.setItem(
        "campus_messages",
        JSON.stringify(existingMessages)
      );

      setFeedback({
        type: "success",
        text: "Your message has been submitted successfully!"
      });

      setFormData(initialForm);

    } catch (error) {
      setFeedback({
        type: "error",
        text: "Unable to save your message. Please try again."
      });
    }
  };

  return (
    <section className="contact-section" id="contact">

      <div className="contact-container">

        <div className="contact-heading">

          <span className="contact-label">
            <MessageCircle size={16} />
            GET IN TOUCH
          </span>

          <h2>
            We'd Love to
            <span> Hear From You!</span>
          </h2>

          <p>
            Have a question or suggestion? Send us a message.
            Our team would love to hear from you.
          </p>

        </div>

        <div className="contact-content">

          {/* Contact Information */}

          <div className="contact-info">

            <h3>Contact Information</h3>

            <p>
              Feel free to contact us for event-related
              questions and information.
            </p>

            <div className="contact-info-item">
              <div className="contact-info-icon">
                <Mail size={22} />
              </div>

              <div>
                <h4>Email Us</h4>
                <span>events@university.edu</span>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-info-icon">
                <Phone size={22} />
              </div>

              <div>
                <h4>Call Us</h4>
                <span>+92 300 1234567</span>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-info-icon">
                <MapPin size={22} />
              </div>

              <div>
                <h4>Visit Us</h4>
                <span>University Campus, Pakistan</span>
              </div>
            </div>

          </div>

          {/* Contact Form */}

          <div className="contact-form-card">

            <h3>Send Us a Message</h3>

            <form onSubmit={handleSubmit}>

              <div className="contact-form-group">
                <label htmlFor="contact-name">
                  Your Name
                </label>

                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  maxLength={80}
                  required
                />
              </div>

              <div className="contact-form-group">
                <label htmlFor="contact-email">
                  Email Address
                </label>

                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-form-group">
                <label htmlFor="contact-subject">
                  Subject
                </label>

                <input
                  type="text"
                  id="contact-subject"
                  name="subject"
                  placeholder="Enter subject"
                  value={formData.subject}
                  onChange={handleChange}
                  maxLength={120}
                  required
                />
              </div>

              <div className="contact-form-group">
                <label htmlFor="contact-message">
                  Your Message
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Write your message here..."
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  maxLength={1000}
                  required
                />
              </div>

              {feedback.text && (
                <div
                  className={`contact-feedback ${feedback.type}`}
                  role="alert"
                >
                  {feedback.text}
                </div>
              )}

              <button
                type="submit"
                className="contact-submit-btn"
              >
                Send Message
                <Send size={18} />
              </button>

            </form>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Contact;