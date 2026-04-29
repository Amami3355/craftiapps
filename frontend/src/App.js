import { useEffect } from "react";

function App() {
  useEffect(() => {
    window.location.replace("/craftiapps.html");
  }, []);

  return null;
}

export default App;
