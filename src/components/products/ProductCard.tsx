import React from 'react';
import { MessageCircle, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { Product } from '../../types';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const whatsappUrl = `https://wa.me/5491137738724?text=Hola,%20quiero%20consultar%20por%20el%20producto%20${encodeURIComponent(product.name)}%20(Modelo:%20${product.model})`;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-2xl hover:shadow-x28-blue/10 transition-all duration-300 group"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-4 left-4">
          <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm ${
            product.category === 'Premium' ? 'bg-x28-dark text-white' : 
            product.category === 'Intermedia' ? 'bg-x28-blue text-white' : 
            'bg-gray-200 text-gray-700'
          }`}>
            {product.category}
          </span>
        </div>
      </div>

      <div className="p-6">
        <div className="mb-4">
          <h3 className="text-xl font-bold text-x28-dark mb-1 group-hover:text-x28-blue transition-colors">
            {product.name}
          </h3>
          <p className="text-sm text-gray-500 font-medium">Modelo: {product.model}</p>
        </div>

        <p className="text-2xl font-black text-x28-blue mb-6">
          ${product.price.toLocaleString('es-AR')}
        </p>

        <div className="space-y-2 mb-8">
          {product.features.map((feature, i) => (
            <div key={i} className="flex items-start gap-2 text-sm text-gray-600">
              <CheckCircle2 size={16} className="text-x28-blue shrink-0 mt-0.5" />
              <span>{feature}</span>
            </div>
          ))}
        </div>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary w-full py-3"
        >
          <MessageCircle size={20} />
          Consultar
        </a>
      </div>
    </motion.div>
  );
};
