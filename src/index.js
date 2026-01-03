import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./components/App";
import { HashRouter } from "react-router-dom";
import TransitionScrollToTopBtn from "./transitionScrollToTopBtn";
// Bootstrap
import "bootstrap/dist/css/bootstrap.min.css";
// Leaflet
import "leaflet/dist/leaflet.css";
// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <HashRouter>
      <TransitionScrollToTopBtn />
      <App />
    </HashRouter>
  </React.StrictMode>
);
