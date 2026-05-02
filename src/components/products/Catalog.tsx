import React, { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, ArrowUpDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PRODUCTS, Category, Product } from '../../types';
import { ProductCard } from './ProductCard';

export const Catalog = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState<Category | 'Todas'>('Todas');
  const [sortBy, setSortBy] = useState<'price-asc' | 'price-desc' | 'name-asc'>('price-asc');
  const [maxPrice, setMaxPrice] = useState(150000);

  const filteredProducts = useMemo(() => {
    let result = PRODUCTS.filter((p) => {
      const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            p.model.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = category === 'Todas' || p.category === category;
      const matchesPrice = p.price <= maxPrice;
      return matchesSearch && matchesCategory && matchesPrice;
    });

    result.sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      return a.name.localeCompare(b.name);
    });

    return result;
  }, [searchTerm, category, sortBy, maxPrice]);

  return (
    <section id="catalog" className="bg-gray-50 border-t border-gray-100">
      <div className="section-padding">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-x28-dark mb-4">Catálogo de Productos</h2>
            <p className="text-gray-600">Explorá nuestras soluciones de seguridad para tu moto.</p>
          </div>
          
          <div className="flex flex-wrap items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Buscar por nombre o modelo..."
                className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-x28-blue/20 transition-all w-full md:w-64"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="flex items-center gap-2 bg-white px-3 py-2 border border-gray-200 rounded-lg">
              <SlidersHorizontal size={18} className="text-gray-400" />
              <select 
                className="bg-transparent focus:outline-none text-sm font-medium"
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
              >
                <option value="Todas">Todas las categorías</option>
                <option value="Básica">Básica</option>
                <option value="Intermedia">Intermedia</option>
                <option value="Premium">Premium</option>
              </select>
            </div>

            <div className="flex items-center gap-2 bg-white px-3 py-2 border border-gray-200 rounded-lg">
              <ArrowUpDown size={18} className="text-gray-400" />
              <select 
                className="bg-transparent focus:outline-none text-sm font-medium"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
              >
                <option value="price-asc">Precio: Menor a Mayor</option>
                <option value="price-desc">Precio: Mayor a Menor</option>
                <option value="name-asc">Nombre: A a Z</option>
              </select>
            </div>
          </div>
        </div>

        <div className="mb-12">
          <div className="flex items-center justify-between mb-4">
            <label className="text-sm font-bold text-gray-700">Precio Máximo: ${maxPrice.toLocaleString('es-AR')}</label>
          </div>
          <input
            type="range"
            min="40000"
            max="150000"
            step="5000"
            value={maxPrice}
            onChange={(e) => setMaxPrice(parseInt(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-x28-blue"
          />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product: Product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </AnimatePresence>
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
            <p className="text-gray-500 font-medium">No se encontraron productos que coincidan con tu búsqueda.</p>
            <button 
              onClick={() => { setSearchTerm(''); setCategory('Todas'); setMaxPrice(150000); }}
              className="mt-4 text-x28-blue font-bold hover:underline"
            >
              Limpiar filtros
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
