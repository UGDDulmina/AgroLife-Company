import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, Download } from 'lucide-react';
import { SectionHeading, Button, Badge } from '../components/UI';
import { SeoHead } from '../components/Layout';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/products';

export default function Products() {
    const [activeCategory, setActiveCategory] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');

    const filteredProducts = useMemo(() => {
        return products.filter(p => {
            const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
            const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                p.description.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesCategory && matchesSearch;
        });
    }, [activeCategory, searchQuery]);

    return (
        <>
            <SeoHead title="Our Products" description="Browse our range of plant nutrition, micro fertilizers, and growth regulators." />

             <section
                className="relative bg-primary bg-cover bg-center bg-no-repeat pt-32 pb-20 overflow-hidden"
                // style={{
                //     backgroundImage: "url('/images/image2.png')",
                // }}
            >
                <img
                    src="/images/image2.png"
                    alt=""
                    aria-hidden="true"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/20"></div>

                <div className="container-custom relative z-10">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                        <div>
                            <Badge variant="accent" className="mb-4">
                                Catalog
                            </Badge>

                            <h1 className="text-4xl md:text-6xl font-black text-white">
                                Our Products
                            </h1>
                        </div>
                    </div>
                </div>
            </section>

            <section className="section-padding bg-site-bg">
                <div className="container-custom">
                    {/* Filters */}
                    <div className="mb-12 space-y-8">
                        <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
                            {/* Categories */}
                            <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
                                {categories.map((cat) => (
                                    <button
                                        key={cat}
                                        onClick={() => setActiveCategory(cat)}
                                        className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${activeCategory === cat
                                                ? 'bg-primary text-white shadow-md'
                                                : 'bg-white text-gray-500 hover:bg-gray-100 border border-gray-100'
                                            }`}
                                    >
                                        {cat}
                                    </button>
                                ))}
                            </div>

                            {/* Search */}
                            <div className="relative w-full lg:w-96">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                <input
                                    type="text"
                                    placeholder="Search products..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all shadow-sm"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <AnimatePresence mode="popLayout">
                            {filteredProducts.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </AnimatePresence>
                    </div>

                    {filteredProducts.length === 0 && (
                        <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
                            <div className="text-gray-400 mb-4 flex justify-center">
                                <Filter size={48} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-600">No products found</h3>
                            <p className="text-gray-500">Try adjusting your filters or search terms.</p>
                            <Button
                                variant="ghost"
                                className="mt-6"
                                onClick={() => { setActiveCategory('All'); setSearchQuery(''); }}
                            >
                                Clear all filters
                            </Button>
                        </div>
                    )}
                </div>
            </section>
        </>
    );
}
