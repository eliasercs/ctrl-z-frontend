
import "./App.css";
import { Router } from "wouter";
import Routes from "./Routes";

function App() {
  return <>
    <Router>
      <Routes />
    </Router>
  </>
}

export default App;
