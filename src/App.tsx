import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProblemSection from './components/ProblemSection';
import HowItWorks from './components/HowItWorks';
import ApplicationsSection from './components/ApplicationsSection';
import TechnologySection from './components/TechnologySection';
import DemoSection from './components/DemoSection';
import SocialImpactSection from './components/SocialImpactSection';
import PrivacySection from './components/PrivacySection';
import FinalSection from './components/FinalSection';

export default function App() {
  return (
    <div className="min-h-screen bg-[#060709] text-[#F4F6FA]">
      <Navbar />
      <main>
        <Hero />
        <ProblemSection />
        <HowItWorks />
        <ApplicationsSection />
        <TechnologySection />
        <DemoSection />
        <SocialImpactSection />
        <PrivacySection />
        <FinalSection />
      </main>
    </div>
  );
}
