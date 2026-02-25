import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import { BrowserRouter, Routes, Route } from "react-router-dom";

/* Main Pages */
import Home from "./pages/Home";
import About from "./pages/About";
import NewsStoriesPage from "./pages/NewsStoriesPage";
import ReferFriend from "./pages/ReferFriend";

/* Events Folder Pages */
import EventsPage from "./pages/Events/EventPage";
import Gallery from "./pages/Events/Gallery";

import YearbookPage from "./pages/Batchmates/YearbookPage";
import InviteBatchmate from "./pages/Batchmates/InviteBatchmate";


import AlumniDirectory from "./pages/Find_Alumni/AlumniDirectory";
import AlumniNearby from "./pages/Find_Alumni/AlumniNearby";

import Job from "./pages/Careers/Job";
import Internship from "./pages/Careers/Internship";


/* Layout */
import Navbar from "./components/common/Navbar";
import Footer from "./components/common/Footer";

function App() {
  return (
    <BrowserRouter>

      {/* HEADER */}
      <Navbar />

      {/* ROUTES */}
      <Routes>

        {/* Main Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/news" element={<NewsStoriesPage />} />

        {/* Events Pages */}
        <Route path="/events" element={<EventsPage />} />
        <Route path="/galleries" element={<Gallery />} />

        <Route path="/yearbook" element={<YearbookPage />} />
        <Route path="/invite" element={<InviteBatchmate />} />

        <Route path="/directory" element={<AlumniDirectory />} />
        <Route path="/nearby" element={<AlumniNearby />} />

        <Route path="/jobs" element={<Job />} />
        <Route path="/internship" element={<Internship />} />

        <Route path="/refer" element={<ReferFriend />} />




        {/* Future Pages */}
        <Route
          path="/batchmates"
          element={<div style={{ padding: "40px", fontSize: "22px" }}>Batchmates Page</div>}
        />
        <Route
          path="/directory"
          element={<div style={{ padding: "40px", fontSize: "22px" }}>Directory Page</div>}
        />
        <Route
          path="/nearby"
          element={<div style={{ padding: "40px", fontSize: "22px" }}>Alumni Nearby Page</div>}
        />
        <Route
          path="/careers"
          element={<div style={{ padding: "40px", fontSize: "22px" }}>Careers Page</div>}
        />
        <Route
          path="/refer"
          element={<div style={{ padding: "40px", fontSize: "22px" }}>Refer Friend Page</div>}
        />

      </Routes>

      {/* FOOTER */}
      <Footer />

    </BrowserRouter>
  );
}

export default App;