// src/components/Navbar.jsx
function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-gray-950/90 backdrop-blur-sm border-b border-gray-800">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <span className="text-yellow-400 font-black text-2xl tracking-tight">
          🍔 BurgerDrop
        </span>
        <ul className="flex gap-6 list-none m-0 p-0">
          <li>
            <a
              href="#cardapio"
              className="text-gray-300 hover:text-yellow-400 transition-colors"
            >
              Cardápio
            </a>
          </li>
          <li>
            <a
              href="#delivery"
              className="text-gray-300 hover:text-yellow-400 transition-colors"
            >
              Delivery
            </a>
          </li>
          <li>
            <a
              href="#localizacao"
              className="text-gray-300 hover:text-yellow-400 transition-colors"
            >
              Localização
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
