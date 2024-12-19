import './Listing.css';
import Header from './components/Header';
import Footer from './components/Footer';
import Disclaimer from './components/Disclaimer';
import SearchContainer from './components/SearchContainer';
import ProfileAndIcons from './components/ProfileAndIcons';
import ListingCard from "./components/ListingCard";
import Map from "./components/Map";
import Amenities from "./components/Amenities";
import Details from "./components/Details";


function Listing() {
  return (
    <div className="Filter">
      <Disclaimer />
      <Header />
      <SearchContainer />
      <div className="container">
        <div className="left-section">
          <ProfileAndIcons />
        </div>
        <div className="right-section">
          <ListingCard />
          <Details />
          <Amenities />
          <Map />
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Listing;
