import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { TrustBar } from "./components/TrustBar";
import { AgentShowcase } from "./components/AgentShowcase";
import { DemoVideos } from "./components/DemoVideos";
import { HowItWorks } from "./components/HowItWorks";
import { Stats } from "./components/Stats";
import { Testimonials } from "./components/Testimonials";
import { Pricing } from "./components/Pricing";
import { BookDemo } from "./components/BookDemo";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

function App() {
  return (
    <>
      {/* Noise texture overlay */}
      <div className="noise" />

      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <TrustBar />
          <AgentShowcase />
          <DemoVideos />
          <HowItWorks />
          <Stats />
          <Testimonials />
          <Pricing />
          <BookDemo />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App;
