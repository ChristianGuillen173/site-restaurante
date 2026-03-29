// src/components/Localizacao.jsx
function Localizacao() {
  return (
    <section id="localizacao" className="py-24 bg-gray-900 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-black text-white mb-4">Onde Estamos</h2>
          <p className="text-gray-400 text-lg">
            Venha nos visitar ou retire seu pedido aqui
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="flex flex-col gap-6">
            <div className="bg-gray-800 rounded-2xl p-6">
              <p className="text-yellow-400 font-bold mb-2">📍 Endereço</p>
              <p className="text-gray-300">Rua das Hamburguerias, 42</p>
              <p className="text-gray-300">Centro — Campinas, SP</p>
            </div>
            <div className="bg-gray-800 rounded-2xl p-6">
              <p className="text-yellow-400 font-bold mb-2">📞 Contato</p>
              <p className="text-gray-300">(19) 99999-9999</p>
              <p className="text-gray-300">burgerdrop@email.com</p>
            </div>
            <div className="bg-gray-800 rounded-2xl p-6">
              <p className="text-yellow-400 font-bold mb-2">
                🚗 Estacionamento
              </p>
              <p className="text-gray-300">Estacionamento gratuito</p>
              <p className="text-gray-300">para clientes no local</p>
            </div>
          </div>

          <div className="bg-gray-800 rounded-2xl overflow-hidden h-80">
            <iframe
              title="Localização BurgerDrop"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3675.356!2d-47.0626!3d-22.9099!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDU0JzM1LjYiUyA0N8KwMDMnNDUuNCJX!5e0!3m2!1spt-BR!2sbr!4v1"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Localizacao;
