import { motion } from 'framer-motion';

const collections = [
  {
    title: 'Portas',
    description: 'Elegância em grande escala.',
    image: '/porta.png',
    href: '#contact',
  },
  {
    title: 'Janelas',
    description: 'Minimalismo funcional.',
    image: '/janela.png',
    href: '#contact',
  },
  {
    title: 'Vidros',
    description: 'Transparência absoluta.',
    image: '/vidro.png',
    href: '#contact',
  },
  {
    title: 'Guarda-corpos',
    description: 'Segurança e estilo.',
    image: '/guarda-corpo.png',
    href: '#contact',
  },
];

export function Collections() {
  return (
    <section className="py-20 bg-gray-50 overflow-hidden relative" id="collections">
      <div className="container mx-auto px-6 mb-16 relative z-10">
        <h2 className="text-4xl md:text-5xl font-light text-primary mb-4 font-display">As Coleções</h2>
        <div className="w-16 h-1 bg-accent"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-6 pb-20 max-w-7xl mx-auto">
        {collections.map((collection, index) => (
          <motion.a
            href={collection.href}
            key={collection.title}
            className="group relative h-[400px] md:h-[500px] overflow-hidden bg-gray-200 cursor-pointer block"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            {/* Image */}
            <motion.img
              src={collection.image}
              alt={collection.title}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500"></div>

            {/* Content */}
            <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-12">
              <h3 className="text-3xl font-light text-white mb-2 translate-y-4 transition-transform duration-500 group-hover:translate-y-0">
                {collection.title}
              </h3>
              <p className="text-gray-200 font-light mb-6 opacity-0 translate-y-4 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
                {collection.description}
              </p>
              <div className="flex items-center space-x-2 text-accent uppercase text-sm tracking-widest font-medium opacity-0 translate-y-4 transition-all duration-500 delay-100 group-hover:opacity-100 group-hover:translate-y-0">
                <span>Ver Detalhes</span>
                <span className="text-lg">→</span>
              </div>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
