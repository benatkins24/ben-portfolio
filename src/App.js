
import "./styles/App.css";
import Homepage from "./Homepage";
import { BrowserRouter } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

function App() {
  return (
    <div className="App">
      <header className="App-header">
         <BrowserRouter>
          <Navbar />  
          <Homepage />
          <Footer />
        </BrowserRouter>
      </header>
    </div>
  );
}


export default App;
