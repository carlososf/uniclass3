import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export function Philosophy() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-32 bg-white relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-8"
        >
          <h2 className="text-sm font-semibold tracking-[0.3em] uppercase text-gray-400">
            A Filosofia Uniclass
          </h2>
          <p className="text-3xl md:text-4xl lg:text-5xl font-light leading-relaxed text-primary">
            Acreditamos que a luz natural é o <span className="text-accent italic">luxo definitivo</span>.
            Nossas esquadrias não apenas fecham vãos; elas emolduram a paisagem e conectam
            interiores sofisticados ao mundo exterior com <br className="hidden md:block" />
            <span className="font-medium">precisão invisível.</span>
          </p>
          <div className="w-16 h-[1px] bg-accent mx-auto mt-12 opacity-50"></div>
        </motion.div>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-gray-50 rounded-full blur-3xl opacity-30 -z-10 translate-x-[-50%] translate-y-[-50%]"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gray-50 rounded-full blur-3xl opacity-30 -z-10 translate-x-[50%] translate-y-[50%]"></div>
    </section>
  );
}
