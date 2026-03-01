import logo from "./logo.svg";
import "./App.css";
import Navbarr from "./components/Navbarr";
import Main from "./components/Main";
import AutreVideos from "./components/AutreVideos";

function App() {
  return (
    <div>
      <Navbarr />
      <div className="yout">
        <Main />
      <AutreVideos/>
      </div>
    </div>
  );
}

export default App;
