import { MapPin, Phone, MessageCircle, ExternalLink, Clock } from 'lucide-react';
import { motion } from 'motion/react';

export const Contact = () => {
  const address = "Av Pelagio B Luna 143, Chilecito, La Rioja, Argentina";
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

  return (
    <section id="contact" className="bg-gray-50">
      <div className="section-padding">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-x28-dark mb-4">¿Dónde estamos?</h2>
          <p className="text-gray-600">Vení a visitarnos o consultanos por mensaje.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center text-center space-y-4"
          >
            <div className="w-16 h-16 bg-x28-blue text-white rounded-2xl flex items-center justify-center mb-2">
              <MapPin size={32} />
            </div>
            <h3 className="text-xl font-bold text-x28-dark">Nuestra Dirección</h3>
            <p className="text-gray-600 leading-relaxed">
              {address}
            </p>
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-x28-blue font-bold hover:underline mt-auto"
            >
              Cómo llegar <ExternalLink size={16} />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center text-center space-y-4"
          >
            <div className="w-16 h-16 bg-whatsapp text-white rounded-2xl flex items-center justify-center mb-2">
              <Phone size={32} />
            </div>
            <h3 className="text-xl font-bold text-x28-dark">Teléfono / WhatsApp</h3>
            <p className="text-gray-600 leading-relaxed font-bold text-lg">
              11 3773-8724
            </p>
            <a
              href="https://wa.me/5491137738724"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp py-3 px-6 w-full mt-auto"
            >
              <MessageCircle size={20} />
              Enviar mensaje
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center text-center space-y-4"
          >
            <div className="w-16 h-16 bg-x28-dark text-white rounded-2xl flex items-center justify-center mb-2">
              <Clock size={32} />
            </div>
            <h3 className="text-xl font-bold text-x28-dark">Horarios de Atención</h3>
            <div className="text-gray-600 space-y-1">
              <p>Lunes a Viernes: 09:00 - 13:00 / 17:00 - 21:00</p>
              <p>Sábados: 09:00 - 13:00</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
