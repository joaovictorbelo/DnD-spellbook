import { useEffect } from 'react';
import Papa from 'papaparse';

function App() {
  useEffect(() => {
    Papa.parse("/spells.csv", {
      download: true,
      header: true,
      complete: (results) => {
        console.log(results.data);
      }
    });
  }, []);

  return (

    <>
      <h1>Spellbook</h1>
    </>
  )
}

export default App
