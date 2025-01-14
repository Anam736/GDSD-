import './Filter.css';
import Listings from '../components/Listings';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import Disclaimer from '../components/Disclaimer';

function Filter() {
  return (
    <div className="Filter">
      <Disclaimer/>
      <Header/>
      <Listings/>
      <Footer/>
    </div>
  );
}

export default Filter;


