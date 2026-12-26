import { useState } from "react";

import Cookies from "js-cookie";

import {
  User,
  Mail,
  Phone,
  GraduationCap,
  CalendarDays,
  CheckCircle,
  Send
} from "lucide-react";

import events from "../data/events";

import "./Registration.css";


function Registration() {

  // Initial Form State

  const initialFormData = {
    name: "",
    registrationNumber: "",
    email: "",
    phone: "",
    department: "",
    eventId: ""
  };


  // React State

  const [formData, setFormData] = useState(initialFormData);

  const [message, setMessage] = useState({
    type: "",
    text: ""
  });


  // Handle Input Changes

  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData((prevData) => ({

      ...prevData,

      [name]: value

    }));

  };


  // Handle Form Submission

  const handleSubmit = (e) => {

    e.preventDefault();

    setMessage({
      type: "",
      text: ""
    });


    // Basic Validation

    const trimmedData = {
      ...formData,
      name: formData.name.trim(),
      registrationNumber: formData.registrationNumber.trim(),
      email: formData.email.trim().toLowerCase(),
      phone: formData.phone.trim()
    };


    if (Object.values(trimmedData).some(value => !value)) {

      setMessage({
        type: "error",
        text: "Please fill in all required fields."
      });

      return;

    }


    // Find Selected Event

    const selectedEvent = events.find(

      (event) => event.id === Number(trimmedData.eventId)

    );


    if (!selectedEvent) {

      setMessage({
        type: "error",
        text: "Please select a valid event."
      });

      return;

    }


    // Get Existing Registrations From Cookies

    let registrations = [];

    try {

      const savedRegistrations = Cookies.get("campus_registrations");

      registrations = savedRegistrations
        ? JSON.parse(savedRegistrations)
        : [];

      if (!Array.isArray(registrations)) {
        throw new Error("Invalid registration data");
      }

    } catch {

      setMessage({
        type: "error",
        text: "Unable to read saved registrations. Please try again."
      });

      return;

    }


    // Check Duplicate Registration

    const alreadyRegistered = registrations.some(

      (registration) =>

        registration.email === trimmedData.email &&

        registration.eventId === selectedEvent.id

    );


    if (alreadyRegistered) {

      setMessage({
        type: "error",
        text: "You have already registered for this event."
      });

      return;

    }


    // Create Registration Object

    const newRegistration = {

      ...trimmedData,

      eventId: selectedEvent.id,

      eventTitle: selectedEvent.title,

      registrationDate: new Date().toISOString()

    };


    // Save Registration In Cookie

    try {

      registrations.push(newRegistration);

      Cookies.set(

        "campus_registrations",

        JSON.stringify(registrations),

        {
          expires: 1,
          sameSite: "Strict",
          secure: window.location.protocol === "https:"
        }

      );


      // Success Message

      setMessage({

        type: "success",

        text: `Congratulations! You registered successfully for ${selectedEvent.title}.`

      });


      // Reset Form

      setFormData(initialFormData);

    } catch {

      setMessage({

        type: "error",

        text: "Registration could not be saved. Please try again."

      });

    }

  };


  return (

    <section className="registration-section" id="registration">

      <div className="registration-container">


        {/* LEFT INFORMATION */}

        <div className="registration-info">

          <span className="registration-label">

            <CalendarDays size={16} />

            JOIN OUR CAMPUS EVENTS

          </span>


          <h2>

            Be Part of Something

            <span> Amazing!</span>

          </h2>


          <p>

            Don't miss the opportunity to participate in exciting
            university events. Register today and create
            unforgettable campus memories.

          </p>


          <div className="registration-benefits">

            <div className="benefit-item">

              <CheckCircle size={20} />

              <span>Easy Online Registration</span>

            </div>


            <div className="benefit-item">

              <CheckCircle size={20} />

              <span>Discover Exciting Events</span>

            </div>


            <div className="benefit-item">

              <CheckCircle size={20} />

              <span>Connect With Students</span>

            </div>

          </div>

        </div>


        {/* REGISTRATION FORM */}

        <div className="registration-form-card">


          <div className="form-heading">

            <h3>Student Registration</h3>

            <p>Fill in your details to join an event.</p>

          </div>


          <form onSubmit={handleSubmit}>


            {/* STUDENT NAME */}

            <div className="form-group">

              <label htmlFor="name">

                Student Name

              </label>

              <div className="input-wrapper">

                <User size={18} />

                <input

                  type="text"

                  id="name"

                  name="name"

                  placeholder="Enter your full name"

                  value={formData.name}

                  onChange={handleChange}

                  required

                  maxLength={80}

                />

              </div>

            </div>


            {/* REGISTRATION NUMBER */}

            <div className="form-group">

              <label htmlFor="registrationNumber">

                Registration Number

              </label>

              <div className="input-wrapper">

                <GraduationCap size={18} />

                <input

                  type="text"

                  id="registrationNumber"

                  name="registrationNumber"

                  placeholder="Enter registration number"

                  value={formData.registrationNumber}

                  onChange={handleChange}

                  required

                  maxLength={30}

                />

              </div>

            </div>


            {/* EMAIL */}

            <div className="form-group">

              <label htmlFor="email">

                Email Address

              </label>

              <div className="input-wrapper">

                <Mail size={18} />

                <input

                  type="email"

                  id="email"

                  name="email"

                  placeholder="student@example.com"

                  value={formData.email}

                  onChange={handleChange}

                  required

                />

              </div>

            </div>


            {/* PHONE */}

            <div className="form-group">

              <label htmlFor="phone">

                Phone Number

              </label>

              <div className="input-wrapper">

                <Phone size={18} />

                <input

                  type="tel"

                  id="phone"

                  name="phone"

                  placeholder="Enter phone number"

                  value={formData.phone}

                  onChange={handleChange}

                  required

                  maxLength={20}

                />

              </div>

            </div>


            {/* DEPARTMENT */}

            <div className="form-group">

              <label htmlFor="department">

                Department

              </label>

              <select

                id="department"

                name="department"

                value={formData.department}

                onChange={handleChange}

                required

              >

                <option value="">

                  Select Your Department

                </option>

                <option value="Computer Science">

                  Computer Science

                </option>

                <option value="Software Engineering">

                  Software Engineering

                </option>

                <option value="Information Technology">

                  Information Technology

                </option>

                <option value="Business Administration">

                  Business Administration

                </option>

                <option value="Electrical Engineering">

                  Electrical Engineering

                </option>

                <option value="Other">

                  Other

                </option>

              </select>

            </div>


            {/* EVENT SELECTION */}

            <div className="form-group">

              <label htmlFor="eventId">

                Select Event

              </label>

              <select

                id="eventId"

                name="eventId"

                value={formData.eventId}

                onChange={handleChange}

                required

              >

                <option value="">

                  Choose an Event

                </option>


                {events.map((event) => (

                  <option

                    key={event.id}

                    value={event.id}

                  >

                    {event.title}

                  </option>

                ))}

              </select>

            </div>


            {/* SUCCESS / ERROR MESSAGE */}

            {message.text && (

              <div

                className={`form-message ${message.type}`}

                role="alert"

              >

                {message.text}

              </div>

            )}


            {/* SUBMIT BUTTON */}

            <button

              type="submit"

              className="registration-submit-btn"

            >

              Complete Registration

              <Send size={18} />

            </button>


            <p className="form-note">

              By registering, you agree to participate in the selected event.

            </p>


          </form>

        </div>

      </div>

    </section>

  );

}


export default Registration;