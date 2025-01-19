import './Filter.css';
import Listings from '../components/Listings';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Disclaimer from '../components/Disclaimer';

function Filter() {
  return (
    <div className="Filter">
      <Disclaimer/>
      <Header />
      <Listings/>
      <Footer />
    </div>
  );
}

export default Filter;


