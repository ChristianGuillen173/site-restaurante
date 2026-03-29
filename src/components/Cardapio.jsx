// src/components/Cardapio.jsx

const burgers = [
  {
    nome: "Classic Drop",
    descricao: "Blend 180g, queijo cheddar, alface, tomate e molho especial",
    preco: "R$ 32,00",
    emoji: "🍔",
    popular: true,
  },
  {
    nome: "Bacon Inferno",
    descricao: "Blend 180g, bacon crocante, cheddar duplo e pimenta jalapeño",
    preco: "R$ 38,00",
    emoji: "🔥",
    popular: false,
  },
  {
    nome: "Smash Clássico",
    descricao: "Dois blends 90g smashados, cebola caramelizada e mostarda",
    preco: "R$ 36,00",
    emoji: "💥",
    popular: false,
  },
  {
    nome: "Frango Crispy",
    descricao: "Frango empanado crocante, maionese de ervas e picles",
    preco: "R$ 34,00",
    emoji: "🐔",
    popular: false,
  },
  {
    nome: "Veggie Drop",
    descricao: "Blend de grão-de-bico, queijo vegano, alface e tomate seco",
    preco: "R$ 30,00",
    emoji: "🥗",
    popular: false,
  },
  {
    nome: "Double Trouble",
    descricao: "Dois blends 180g, queijo americano duplo e molho secreto",
    preco: "R$ 46,00",
    emoji: "🤯",
    popular: false,
  },
];

function Cardapio() {
  return (
    <section id="cardapio" className="py-24 bg-gray-900 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-white mb-4">
            Nosso Cardápio
          </h2>
          <p className="text-gray-400 text-lg">
            Todos os burgers acompanham fritas crocantes e bebida
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {burgers.map((b) => (
            <div
              key={b.nome}
              className="bg-gray-800 rounded-2xl p-6 flex flex-col gap-3 hover:ring-2 hover:ring-yellow-400 transition-all relative"
            >
              {b.popular && (
                <span className="absolute top-4 right-4 bg-yellow-400 text-gray-950 text-xs font-bold px-3 py-1 rounded-full">
                  🔥 Popular
                </span>
              )}
              <span className="text-5xl">{b.emoji}</span>
              <h3 className="text-white text-xl font-bold">{b.nome}</h3>
              <p className="text-gray-400 text-sm leading-relaxed flex-1">
                {b.descricao}
              </p>
              <div className="flex items-center justify-between mt-2">
                <span className="text-yellow-400 font-bold text-lg">
                  {b.preco}
                </span>

                <a
                  href="#delivery"
                  className="bg-yellow-400 hover:bg-yellow-300 text-gray-950 font-bold text-sm px-4 py-2 rounded-lg transition-colors"
                >
                  Pedir via delivery
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Cardapio;
