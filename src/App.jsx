import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./componants/Header/Header";
import Footer from "./componants/Footer/Footer";
import Accueil from "./componants/Accueil/Accueil";
import Destinations from "./componants/Destinations/Destinations";
import Apropos from "./componants/Apropos/Apropos";
import Reservation from "./componants/Reservation/Reservation";
import Login from "./componants/Login/Login";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Header />
        <Routes>
          <Route path="/" element={<Accueil />} />
          <Route path="/destinations" element={<Destinations />} />
          <Route path="/apropos" element={<Apropos />} />
          <Route path="/reservation" element={<Reservation />} />
          <Route path="/login" element={<Login />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
/* 
<div className="App">
    <Header/>
    <Destinations/>
    <Footer/>
    <Login/>
</div> 
*/

