import './Listing.css';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import Disclaimer from '../components/Disclaimer';
import SearchContainer from '../components/SearchContainer';
import ProfileAndIcons from '../components/ProfileAndIcons';
import ListingCardDetail from "../components/ListingCardDetail";
import Map from "../components/Map";
import Amenities from "../components/Amenities";
import Details from "../components/Details";


function Listing() {
  return (
    <div className="Filter">
      <Disclaimer />
      <Header />
      <SearchContainer />
      <div className="container-listing">
        <div className="left-section">
          <ProfileAndIcons />
        </div>
        <div className="right-section">
          <ListingCardDetail />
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
