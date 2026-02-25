import Hero from "../components/home/Hero";
import WhatWeDo from "../components/home/WhatWeDo";
import VideoSection from "../components/home/VideoSection";
import Latest from "../components/home/Latest";
import Events from "../components/home/Events";

import NotableAlumni from "../components/home/NotableAlumni";
import Knowledgebase from "../components/home/Knowledgebase";
import Contact from "../components/home/Contact";
import ViewYearbook from "../components/home/ViewYearbook";

const Home = () => {
  return (
    <div className="w-full overflow-x-hidden">

      {/* PAGE SECTIONS WRAPPER */}
      <main className="flex flex-col">

        <Hero />

        <WhatWeDo />

        <VideoSection />

        <Latest />

        <Events />
        <ViewYearbook/>

       

        <NotableAlumni />

        <Knowledgebase />

        <Contact />

      </main>

    </div>
  );
};

export default Home;