import { motion } from 'framer-motion';
import { FaWhatsapp, FaEnvelope } from 'react-icons/fa';

export function Contact() {
  return (
    <section className="py-24 bg-off-white" id="contact">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-light text-primary mb-6 font-display">
            Pronto para elevar <br /> o nível do seu projeto?
          </h2>
          <p className="text-xl text-gray-500 mb-12 font-light">Vamos conversar.</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <a
              href="https://wa.me/5511999999999" // Replace with actual number
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center justify-center p-10 border border-gray-200 bg-white hover:border-accent hover:shadow-lg transition-all duration-300 group rounded-none"
            >
              <FaWhatsapp className="text-4xl text-gray-400 mb-4 group-hover:text-accent transition-colors duration-300" />
              <h3 className="text-lg font-medium text-primary mb-2">WhatsApp</h3>
              <p className="text-sm text-gray-400 group-hover:text-gray-600 transition-colors duration-300">
                Resposta rápida para dúvidas
              </p>
            </a>

            <a
              href="mailto:contato@uniclass.com.br"
              className="flex flex-col items-center justify-center p-10 border border-gray-200 bg-white hover:border-accent hover:shadow-lg transition-all duration-300 group rounded-none"
            >
              <FaEnvelope className="text-4xl text-gray-400 mb-4 group-hover:text-accent transition-colors duration-300" />
              <h3 className="text-lg font-medium text-primary mb-2">E-mail</h3>
              <p className="text-sm text-gray-400 group-hover:text-gray-600 transition-colors duration-300">
                Orçamentos detalhados
              </p>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
