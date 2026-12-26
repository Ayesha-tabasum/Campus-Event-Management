
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Hero from "./components/Hero/Hero";
import Events from "./components/Events/Events";
import Registration from "./Registration/Registration";
import About from "./components/About/About";
import Contact from "./components/Contact/Contact";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />}>

          <Route index element={<Hero />} />

          <Route path="events" element={<Events />} />

          <Route path="about" element={<About />} />

          <Route path="contact" element={<Contact />} />

          <Route path="register" element={<Registration />} />

        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
