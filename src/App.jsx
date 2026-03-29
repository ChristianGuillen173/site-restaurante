import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Cardapio from "./components/Cardapio";
import Entrega from "./components/Entrega";
import Localizacao from "./components/Localizacao";

function App() {
  return (
    <div className="bg-gray-950">
      <Navbar />
      <Hero />
      <Cardapio />
      <Entrega />
      <Localizacao />
    </div>
  );
}

export default App;
