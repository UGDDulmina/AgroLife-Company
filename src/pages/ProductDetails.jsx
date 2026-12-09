import { useState, useMemo } from 'react';
import { Search, Filter, Download } from 'lucide-react';
import { Button, Badge } from '../components/UI';
import { SeoHead } from '../components/Layout';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/products';

export default function Products() {
    const [activeCategory, setActiveCategory] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');

    const filteredProducts = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();

        return products.filter((product) => {
            const matchesCategory =
                activeCategory === 'All' ||
                product.category === activeCategory;

            const matchesSearch =
                query === '' ||
                product.name.toLowerCase().includes(query) ||
                product.description.toLowerCase().includes(query);

            return matchesCategory && matchesSearch;
        });
    }, [activeCategory, searchQuery]);

    return (
        <>
            <SeoHead
                title="Our Products"
                description="Browse our range of plant nutrition, micro fertilizers, and growth regulators."
            />

            <section className="bg-primary pt-32 pb-20">
                <div className="container-custom">
                    <div className="flex flex-col md:flex-row justify-between items-end gap-6">
                        <div>
                            <Badge variant="accent" className="mb-4">
                                Catalog
                            </Badge>

                            <h1 className="text-4xl md:text-6xl font-black text-white">
                                Our Products
                            </h1>
                        </div>

                        <Button
                            variant="secondary"
                            size="lg"
                            className="group"
                        >
                            <Download className="mr-2 group-hover:-translate-y-1 transition-transform" />
                            Download PDF Catalog
                        </Button>
                    </div>
                </div>
            </section>

            <section className="section-padding bg-site-bg">
                <div className="container-custom">
                    <div className="mb-12 space-y-8">
                        <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
                            <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
                                {categories.map((cat) => (
                                    <button
                                        key={cat}
                                        onClick={() => setActiveCategory(cat)}
                                        className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${
                                            activeCategory === cat
                                                ? 'bg-primary text-white shadow-md'
                                                : 'bg-white text-gray-500 hover:bg-gray-100 border border-gray-100'
                                        }`}
                                    >
                                        {cat}
                                    </button>
                                ))}
                            </div>

                            <div className="relative w-full lg:w-96">
                                <Search
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                    size={20}
                                />

                                <input
                                    type="text"
                                    placeholder="Search products..."
                                    value={searchQuery}
                                    onChange={(e) =>
                                        setSearchQuery(e.target.value)
                                    }
                                    className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all shadow-sm"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredProducts.map((product) => (
                            <ProductCard
                                key={product.slug}
                                product={product}
                            />
                        ))}
                    </div>

                    {filteredProducts.length === 0 && (
                        <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
                            <div className="text-gray-400 mb-4 flex justify-center">
                                <Filter size={48} />
                            </div>

                            <h3 className="text-xl font-bold text-gray-600">
                                No products found
                            </h3>

                            <p className="text-gray-500">
                                Try adjusting your filters or search terms.
                            </p>

                            <Button
                                variant="ghost"
                                className="mt-6"
                                onClick={() => {
                                    setActiveCategory('All');
                                    setSearchQuery('');
                                }}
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