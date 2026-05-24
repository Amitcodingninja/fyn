import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import VisionMission from './components/sections/VisionMission';
import WhatWeDo from './components/sections/WhatWeDo';
import Refynd from './components/sections/Refynd';
import Infynity from './components/sections/Infynity';
import FleetImpact from './components/sections/FleetImpact';
import ClientsPartners from './components/sections/ClientsPartners';
import Investors from './components/sections/Investors';
import Leadership from './components/sections/Leadership';
import Media from './components/sections/Media';
import GetInvolved from './components/sections/GetInvolved';
import CultureCareers from './components/sections/CultureCareers';

const App = () => {
  return (
    <div className="min-h-screen bg-[#080808] text-[#F4F4EF] font-[Barlow,sans-serif]">
      <Navbar />
      <main>
        <Hero />
        <About />
        <VisionMission />
        <WhatWeDo />
        <Refynd />
        <Infynity />
        <FleetImpact />
        <ClientsPartners />
        <Investors />
        <Leadership />
        <Media />
        <GetInvolved />
        <CultureCareers />
      </main>
      <Footer />
    </div>
  );
};

export default App;
