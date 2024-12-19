import './Home.css';
import HeroSection from './components/HeroSection';
import SearchContainer from './components/SearchContainer';
import MostViewedApartments from './components/MostViewedApartments';
import DataInsights from './components/DataInsights';
import Testimonials from './components/Testimonials';
import ContactSection from './components/ContactSection';
import Footer from "./footer";
import Header from "./header";
import Chatbox from "./chatbox/chatbox";
import Disclaimer from './components/Disclaimer';

function Home() {
  return (
    <div className="Home">
        <Disclaimer/>
        <Header/>
        <HeroSection/>
        <SearchContainer/>
        <MostViewedApartments/>
        <DataInsights/>
        <Testimonials/>
        <ContactSection/>
        <Footer/>
        <Chatbox/>;
    </div>
  );
}

export default Home;
