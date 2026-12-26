# 🎓 Campus Event Management Website

A modern and responsive Campus Event Management Website built with React and Vite. This platform helps university students discover campus events, explore event details, register for activities, and connect with the university community.

## 🌐 Live Demo

🔗 **Live Website:** https://campus-event-management-x0nc.netlify.app/

## 📂 GitHub Repository

🔗 **Source Code:** https://github.com/Ayesha-tabasum/Campus-Event-Management

---

## ✨ Features

- **Modern Homepage:** Welcoming interface with an engaging hero section.
- **Events Listing:** Browse multiple university events.
- **Event Details:** Explore event descriptions, dates, and venues.
- **Student Registration:** Register for events using a dedicated registration form.
- **Duplicate Registration Prevention:** Prevents the same email from registering for the same event more than once in the browser's saved registration data.
- **About Section:** Learn about the platform's mission and benefits.
- **Contact Form:** Submit messages through a contact form.
- **Client-Side Storage:** Uses cookies for registration data and Local Storage for contact messages.
- **Multi-Page Navigation:** Navigate between pages using React Router DOM.
- **Responsive Design:** Optimized for desktop, tablet, and mobile screens.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Building user interfaces |
| Vite | Development server and build tool |
| JavaScript (ES6+) | Application logic |
| CSS3 | Styling and responsive layouts |
| React Router DOM | Client-side routing |
| js-cookie | Cookie management |
| Lucide React | Icons |
| Local Storage | Saving contact messages |
| Git & GitHub | Version control and source code management |
| Netlify | Deployment and hosting |

## 📁 Project Structure

```text
campus-event-management/
│
├── public/
│   └── _redirects
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Events.jsx
│   │   ├── EventCard.jsx
│   │   ├── Registration.jsx
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── EventsPage.jsx
│   │   ├── RegistrationPage.jsx
│   │   ├── AboutPage.jsx
│   │   └── ContactPage.jsx
│   │
│   ├── data/
│   │   └── events.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## ⚙️ Installation and Setup

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project Directory

```bash
cd campus-event-management
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start Development Server

```bash
npm run dev
```

### 5. Create Production Build

```bash
npm run build
```

The optimized production files will be generated inside the `dist` directory.

## 💾 Data Storage

This project currently uses browser-based storage:

- **Cookies:** Store student registration records.
- **Local Storage:** Store contact form messages.

These implementations are intended for a frontend demonstration. They do not provide centralized or secure production data management.

## 📱 Responsive Design

The application is designed to provide a consistent experience across:

- Desktop computers
- Tablets
- Mobile devices

## 🚀 Deployment

The application is deployed using Netlify and connected to GitHub for continuous deployment.

## 🔮 Future Improvements

- Backend integration using Node.js and Express.js.
- MongoDB database for persistent registration records.
- Student authentication and authorization.
- Admin dashboard for managing events.
- Email notifications after successful registration.
- Event capacity and seat availability management.
- Server-side form validation.

## 👩‍💻 Developer

**Ayesha Tabasum**

Computer Science Student | Frontend & Full Stack Development Enthusiast

## 📄 License

This project is created for educational and portfolio purposes.
