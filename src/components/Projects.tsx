import { motion } from 'framer-motion';

const projects = [
  {
    title: 'Casa Granja Viana',
    location: 'Cotia - SP',
    image: '/projeto-principal.png',
    size: 'tall',
  },
  {
    title: 'Residência Alphaville',
    location: 'Barueri - SP',
    image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=2600&auto=format&fit=crop&ixlib=rb-4.0.3',
    size: 'wide',
  },
  {
    title: 'Loft Industrial',
    location: 'São Paulo - SP',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2600&auto=format&fit=crop&ixlib=rb-4.0.3',
    size: 'square',
  },
  {
    title: 'Vila da Serra',
    location: 'Nova Lima - MG',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2600&auto=format&fit=crop&ixlib=rb-4.0.3',
    size: 'tall',
  },
  {
    title: 'Apartamento Jardins',
    location: 'São Paulo - SP',
    image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=2600&auto=format&fit=crop&ixlib=rb-4.0.3',
    size: 'wide',
  },
];

export function Projects() {
  return (
    <section className="py-24 bg-white" id="projects">
      <div className="max-w-7xl mx-auto px-6 mb-16 flex flex-col md:flex-row items-end justify-between">
        <div>
          <h2 className="text-4xl md:text-5xl font-light text-primary mb-4 font-display">Projetos Selecionados</h2>
          <div className="w-16 h-1 bg-accent"></div>
        </div>
        <a href="#contact" className="hidden md:inline-block border-b border-gray-400 pb-1 text-gray-500 hover:text-accent hover:border-accent transition-colors duration-300">
          Ver todos os projetos →
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto px-6 auto-rows-[300px] grid-flow-dense">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            className={`relative group overflow-hidden bg-gray-100 ${
              project.size === 'tall' ? 'row-span-2' : project.size === 'wide' ? 'col-span-1 md:col-span-2' : 'col-span-1'
            }`}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <img
              src={project.image}
              alt={project.title}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale hover:grayscale-0"
            />
            <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
              <h3 className="text-white text-xl font-medium">{project.title}</h3>
              <p className="text-gray-300 text-sm">{project.location}</p>
            </div>
          </motion.div>
        ))}
      </div>
      
      <div className="mt-12 text-center md:hidden">
        <a href="#contact" className="inline-block border-b border-gray-400 pb-1 text-gray-500 hover:text-accent hover:border-accent transition-colors duration-300">
          Ver todos os projetos →
        </a>
      </div>
    </section>
  );
}
