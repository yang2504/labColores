import ColorHarmonizer from "../src/assets/components/colorHarmonizer"
import ContrastChecker from './assets/components/contrastChecker';
import CustomShapes from './assets/components/objetosNuevos';

function App() {
  return (
    <div className="App">
      <h1>Clase de teoria de colores </h1>
      <ColorHarmonizer />
      <hr />
      <ContrastChecker />
      <hr />
      <CustomShapes />
    </div>
  );
}

export default App;
