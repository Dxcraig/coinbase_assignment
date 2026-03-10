import NavBar from "../components/layout/Navbar";
import HeroSection from "../components/sections/HeroSection";
import ExploreCryptoSection from "../components/sections/ExploreCryptoSection";
import AdvancedTraderSection from "../components/sections/AdvancedTraderSection";
import CoinbaseOneSection from "../components/sections/CoinbaseOneSection";
import BaseAppSection from "../components/sections/BaseAppSection";
import LearnSection from "../components/sections/LearnSection";
import TakeControlSection from "../components/sections/TakeControlSection";
import Footer from "../components/layout/Footer";

const Home = () => {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <header>
        <NavBar />
      </header>

      <main role="main">
        <HeroSection />
        <ExploreCryptoSection />
        <AdvancedTraderSection />
        <CoinbaseOneSection />
        <BaseAppSection />
        <LearnSection />
        <TakeControlSection />
      </main>

      <footer>
        <Footer />
      </footer>
    </div>
  );
};

export default Home;
