import './Home.css';
import HeroSection from '../components/HeroSection';
import SearchContainerHome from '../components/SearchContainerHome';
import MostViewedApartments from '../components/MostViewedApartments';
import DataInsights from '../components/DataInsights';
import Testimonials from '../components/Testimonials';
import ContactSection from '../components/ContactSection';
import Footer from "../footer";
import Header from "../header";
import Chatbox from "../chatbox/chatbox";
import Disclaimer from '../components/Disclaimer';
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  const goToFilter = () => {
    navigate("/filter");
  };
  return (
    <div className="Home">
      <Disclaimer />
      <Header />
      <HeroSection />
      <SearchContainerHome onGoToFilter={goToFilter} />
      <MostViewedApartments />
      <DataInsights />
      <Testimonials />
      <ContactSection />
      <Footer />
      <Chatbox />;
    </div>
  );
}

export default Home;
