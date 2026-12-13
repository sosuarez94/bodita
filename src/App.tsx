import "./App.css";
import HeaderComponent from "./components/Header";
import Info from "./components/Info";
import Invitation from "./components/Invitation";

function App() {
  return (
    <>
      <HeaderComponent />
      <section>
        <div className="tex-box">
          Un momento de felicidad se disfruta mucho más cuando se comparte con quienes forman parte de nuestra vida. Por eso queremos que nos acompañen en un día tan importante para nosotros.
          Queremos brindar por estos 12 años que nos trajeron hasta hoy, disfrutar el presente y empezar un nuevo camino junto a quienes estuvieron y siguen estando a nuestro lado.
          Los esperamos en nuestro casamiento.
        </div>
        <div className="img-box">
          <img src="assets/icons/wine.webp" alt="wine" />
        </div>
      </section>
      <Info />
      <Invitation />
    </>
  );
}

export default App;
