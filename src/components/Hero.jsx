// src/components/Hero.jsx
function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gray-950 pt-20 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 text-center md:text-left">
          <p className="text-yellow-400 font-mono text-sm uppercase tracking-widest mb-4">
            Artesanal • Sem frescura • Do jeito certo
          </p>
          <h1 className="text-6xl font-black text-white leading-tight mb-6">
            O burger que você
            <br />
            <span className="text-yellow-400">não vai esquecer</span>
          </h1>
          <p className="text-gray-400 text-lg mb-8 max-w-md">
            Ingredientes frescos, pão brioche artesanal e muito amor em cada
            montagem. Abertos todos os dias das 18h às 23h.
          </p>
          <div className="flex gap-4 justify-center md:justify-start">
            <a
              href="#cardapio"
              className="bg-yellow-400 hover:bg-yellow-300 text-gray-950 font-bold px-8 py-4 rounded-xl transition-colors"
            >
              Ver Cardápio
            </a>

            <a
              href="#delivery"
              className="border border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-gray-950 font-bold px-8 py-4 rounded-xl transition-colors"
            >
              Pedir Agora
            </a>
          </div>
        </div>

        <div className="text-[180px] leading-none select-none">🍔</div>
      </div>
    </section>
  );
}

export default Hero;
