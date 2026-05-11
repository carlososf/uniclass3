import { motion } from 'framer-motion';

export function Hero() {
  return (
    <section className="relative min-h-screen md:h-screen flex flex-col md:flex-row items-center justify-between overflow-hidden">
      {/* Background Video (Mobile & Desktop) */}
      <motion.div
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
        className="absolute inset-0 w-full h-full z-0"
      >
        <video
          src="/uniclassesquadrias.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover grayscale-[20%] md:grayscale-[10%]"
        />
        {/* Responsive Overlay */}
        <div className="absolute inset-0 bg-black/40 md:bg-transparent md:bg-gradient-to-r md:from-white md:to-transparent z-10" />
      </motion.div>

      {/* Content Container */}
      <div className="relative z-20 w-full md:w-1/2 p-8 md:p-16 flex flex-col justify-center min-h-screen md:h-full space-y-8 pt-32 md:pt-0">
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="text-5xl md:text-7xl lg:text-8xl font-thin tracking-tighter leading-tight font-display text-white md:text-primary"
        >
          A moldura <br />
          que o seu <br />
          <span className="font-semibold text-white md:text-primary">projeto merece.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl font-light text-gray-200 md:text-gray-600 max-w-md border-l-2 border-accent pl-4"
        >
          Design sob medida e precisão milimétrica em esquadrias de alto padrão.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <a
            href="#contact"
            className="inline-block bg-accent text-white font-medium px-8 py-4 rounded-none hover:bg-opacity-90 transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl"
          >
            Falar com Especialista
          </a>
        </motion.div>
      </div>

      {/* Empty space for desktop layout balance if needed, or we can keep it as is */}
      <div className="hidden md:block md:w-1/2 h-full" />
    </section>
  );
}
