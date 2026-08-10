import "./App.css";
import Axios from "./components/Axios";
import FetchData from "./components/FetchData";

function App() {
  return (
    <>
      {/* fetch is a browser built-in function */}
      {/* <FetchData /> */}

      
      {/* axios is a third-party library, not a browser built-in function, so we need to import it. run: npm i axios */}
      <Axios />
    </>
  );
}

export default App;
