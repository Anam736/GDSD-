import './Filter.css';
import SearchContainer from './components/SearchContainer';
import Listing from './components/Listings';
import Header from './components/Header';
import Footer from './components/Footer';


function Filter() {
  return (
    <div className="Filter">
      <Header/>
      <SearchContainer/>
      {Array(5).fill(null).map((_, index) => (
        <Listing key={index} />
      ))}
      <Footer/>
    </div>
  );
}

export default Filter;
