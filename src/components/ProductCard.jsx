import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Badge, cn } from './UI';

export default function ProductCard({ product }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 group card-hover flex flex-col h-full"
        >
            <div className="relative aspect-square overflow-hidden bg-gray-50">
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent group-hover:from-primary/40 transition-colors z-10" />
                {/* Product Image */}
                <img 
                    src={product.image} 
                    alt={product.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://placehold.co/600x600/f3f4f6/063529?text=Agro+Life';
                    }}
                />
                <div className="absolute top-4 left-4 z-20">
                    <Badge variant="secondary">{product.category}</Badge>
                </div>
            </div>

            <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-primary mb-2 line-clamp-1">{product.name}</h3>
                <p className="text-gray-600 text-sm mb-6 flex-grow line-clamp-2">
                    {product.description}
                </p>

                <div className="flex items-center justify-between">
                    <div className="flex gap-1">
                        {product.tags.slice(0, 1).map(tag => (
                            <span key={tag} className="text-[10px] font-semibold bg-gray-100 text-gray-500 px-2 py-1 rounded">
                                {tag}
                            </span>
                        ))}
                    </div>
                    <Link
                        to={`/products/${product.slug}`}
                        className="text-primary font-bold text-sm flex items-center gap-1 group-hover:gap-2 transition-all"
                    >
                        Details <ArrowRight size={16} />
                    </Link>
                </div>
            </div>
        </motion.div>
    );
}
