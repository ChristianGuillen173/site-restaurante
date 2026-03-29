// src/components/Entrega.jsx
function Entrega() {
  return (
    <section id="delivery" className="py-24 bg-gray-950 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-black text-white mb-4">Delivery</h2>
        <p className="text-gray-400 text-lg mb-12">
          Peça pelo seu app favorito ou direto pelo WhatsApp
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <a
            href="https://www.ifood.com.br"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-red-600 hover:bg-red-500 text-white font-bold py-6 px-8 rounded-2xl flex flex-col items-center gap-3 transition-colors"
          >
            <span className="text-4xl">🛵</span>
            <span className="text-xl">iFood</span>
            <span className="text-red-200 text-sm">Entrega em até 40min</span>
          </a>

          <a
            href="https://www.rappi.com.br"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-orange-500 hover:bg-orange-400 text-white font-bold py-6 px-8 rounded-2xl flex flex-col items-center gap-3 transition-colors"
          >
            <span className="text-4xl">⚡</span>
            <span className="text-xl">Rappi</span>
            <span className="text-orange-200 text-sm">
              Entrega em até 35min
            </span>
          </a>

          <a
            href="https://wa.me/5519999999999?text=Olá!%20Quero%20fazer%20um%20pedido%20🍔"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-600 hover:bg-green-500 text-white font-bold py-6 px-8 rounded-2xl flex flex-col items-center gap-3 transition-colors"
          >
            <span className="text-4xl">💬</span>
            <span className="text-xl">WhatsApp</span>
            <span className="text-green-200 text-sm">Atendimento direto</span>
          </a>
        </div>

        <div className="bg-gray-800 rounded-2xl p-8 flex flex-col md:flex-row gap-8 items-center justify-center text-center md:text-left">
          <div>
            <p className="text-yellow-400 font-bold text-lg mb-1">
              🕐 Horário de funcionamento
            </p>
            <p className="text-gray-300">Segunda a Sexta: 18h às 23h</p>
            <p className="text-gray-300">Sábado e Domingo: 12h às 23h</p>
          </div>
          <div className="w-px h-16 bg-gray-600 hidden md:block" />
          <div>
            <p className="text-yellow-400 font-bold text-lg mb-1">
              🚚 Taxa de entrega
            </p>
            <p className="text-gray-300">Até 3km: R$ 5,00</p>
            <p className="text-gray-300">Acima de 3km: R$ 9,00</p>
          </div>
          <div className="w-px h-16 bg-gray-600 hidden md:block" />
          <div>
            <p className="text-yellow-400 font-bold text-lg mb-1">
              💰 Pedido mínimo
            </p>
            <p className="text-gray-300">Delivery: R$ 25,00</p>
            <p className="text-gray-300">Retirada: sem mínimo</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Entrega;
