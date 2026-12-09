import { useParams, Link, useNavigate } from 'react-router-dom';
import {
    motion,
    useMotionValue,
    useMotionTemplate,
    useSpring,
    useReducedMotion
} from 'framer-motion';
import {
    ArrowLeft,
    CheckCircle2,
    Info,
    MessageSquare
} from 'lucide-react';
import { Button, Badge } from '../components/UI';
import { SeoHead } from '../components/Layout';
import { products } from '../data/products';

export default function ProductDetails() {
    const { slug } = useParams();
    const navigate = useNavigate();
    const product = products.find(p => p.slug === slug);

    const reduceMotion = useReducedMotion();

    const mouseX = useMotionValue(50);
    const mouseY = useMotionValue(50);

    const smoothX = useSpring(mouseX, {
        stiffness: 80,
        damping: 25
    });

    const smoothY = useSpring(mouseY, {
        stiffness: 80,
        damping: 25
    });

    const spotlight = useMotionTemplate`
        radial-gradient(
            circle at ${smoothX}% ${smoothY}%,
            rgba(190, 242, 100, 0.25),
            transparent 45%
        )
    `;

    const handleMouseMove = (event) => {
        if (reduceMotion) return;

        const rect = event.currentTarget.getBoundingClientRect();

        mouseX.set(
            ((event.clientX - rect.left) / rect.width) * 100
        );

        mouseY.set(
            ((event.clientY - rect.top) / rect.height) * 100
        );
    };

    const handleMouseLeave = () => {
        mouseX.set(50);
        mouseY.set(50);
    };

    const leaves = [
        { left: '3%', top: '5%', rotate: 35, size: 140 },
        { left: '85%', top: '10%', rotate: 75, size: 160 },
        { left: '45%', top: '35%', rotate: 110, size: 100 },
        { left: '10%', top: '75%', rotate: -40, size: 120 },
        { left: '90%', top: '80%', rotate: 45, size: 150 },
        { left: '55%', top: '90%', rotate: 65, size: 110 }
    ];

    if (!product) {
        return (
            <div className="min-h-screen flex items-center justify-center pt-20 bg-gradient-to-br from-[#062D20] via-[#14532D] to-[#477C26]">
                <div className="text-center p-8">
                    <h2 className="text-3xl font-bold text-white mb-4">
                        Product Not Found
                    </h2>

                    <Button onClick={() => navigate('/products')}>
                        Back to Products
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <>
            <SeoHead
                title={product.name}
                description={product.description}
            />

            <section
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className="relative isolate overflow-hidden pt-32 pb-20 bg-gradient-to-br from-[#062D20] via-[#14532D] to-[#477C26]"
            >
                <motion.div
                    aria-hidden="true"
                    className="absolute inset-0 pointer-events-none"
                    style={{ background: spotlight }}
                />

                <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-[0.12] pointer-events-none"
                    style={{
                        backgroundImage:
                            "radial-gradient(#D7EFB5 1px, transparent 1px)",
                        backgroundSize: "28px 28px"
                    }}
                />

                {leaves.map((leaf, i) => (
                    <motion.div
                        key={i}
                        aria-hidden="true"
                        className="absolute pointer-events-none opacity-[0.24]"
                        style={{
                            left: leaf.left,
                            top: leaf.top,
                            width: leaf.size * 0.65,
                            height: leaf.size
                        }}
                        initial={{ rotate: leaf.rotate }}
                        animate={reduceMotion ? {} : {
                            x: [0, 25, 0],
                            y: [0, -35, 0],
                            rotate: [
                                leaf.rotate,
                                leaf.rotate + 25,
                                leaf.rotate
                            ]
                        }}
                        transition={{
                            duration: 8 + i * 2,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: i * 0.5
                        }}
                    >
                        <svg
                            viewBox="0 0 80 120"
                            className="w-full h-full"
                        >
                            <path
                                d="M10 110 Q-15 15 75 5 Q95 95 10 110"
                                fill="#A3D65C"
                            />

                            <path
                                d="M10 110 Q40 60 75 5"
                                stroke="#E5F5C9"
                                strokeWidth="2"
                                fill="none"
                            />

                            <path
                                d="M25 85 L15 45 M40 60 L65 65 M50 40 L40 20"
                                stroke="#E5F5C9"
                                strokeWidth="1.5"
                                fill="none"
                            />
                        </svg>
                    </motion.div>
                ))}

                <div className="container-custom relative z-10">
                    <Link
                        to="/products"
                        className="inline-flex items-center gap-2 text-lime-100 font-bold mb-8 hover:gap-3 hover:text-white transition-all"
                    >
                        <ArrowLeft size={20} />
                        Back to Catalog
                    </Link>

                    <motion.div
                        initial={reduceMotion ? false : {
                            opacity: 0,
                            y: 25
                        }}
                        animate={{
                            opacity: 1,
                            y: 0
                        }}
                        transition={{ duration: reduceMotion ? 0 : 0.6 }}
                        className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-white/30"
                    >
                        <div className="grid grid-cols-1 lg:grid-cols-2">

                            <div className="bg-gradient-to-br from-[#F7FAF3] via-[#EAF2E1] to-[#DCE9D2] aspect-square flex items-center justify-center p-8 md:p-12 relative overflow-hidden">

                                <div
                                    aria-hidden="true"
                                    className="absolute inset-0 pointer-events-none"
                                    style={{
                                        background:
                                            "radial-gradient(circle at center, rgba(255,255,255,0.95), transparent 70%)"
                                    }}
                                />

                                <div
                                    aria-hidden="true"
                                    className="absolute inset-0 opacity-[0.08] pointer-events-none"
                                    style={{
                                        backgroundImage:
                                            "radial-gradient(#477C26 1px, transparent 1px)",
                                        backgroundSize: "24px 24px"
                                    }}
                                />

                                <div className="absolute top-6 left-6 md:top-8 md:left-8 z-20">
                                    <Badge
                                        variant="secondary"
                                        className="text-sm py-1.5 px-4 shadow-sm"
                                    >
                                        {product.category}
                                    </Badge>
                                </div>

                                <motion.img
                                    src={product.image}
                                    alt={product.name}
                                    loading="lazy"
                                    decoding="async"
                                    whileHover={
                                        reduceMotion ? {} : { scale: 1.05 }
                                    }
                                    transition={{
                                        duration: 0.4,
                                        ease: "easeOut"
                                    }}
                                    className="w-full h-full object-contain relative z-10 drop-shadow-xl"
                                    onError={(e) => {
                                        e.currentTarget.onerror = null;
                                        e.currentTarget.src =
                                            'https://placehold.co/800x800/f3f4f6/063529?text=Agro+Life';
                                    }}
                                />
                            </div>

                            <div className="p-8 md:p-16 flex flex-col justify-center bg-[#FCFDF9]">

                                <h1 className="text-4xl md:text-5xl font-black text-primary mb-4">
                                    {product.name}
                                </h1>

                                <div
                                    aria-hidden="true"
                                    className="h-1 w-24 rounded-full bg-gradient-to-r from-[#84B547] to-[#E4CA50] mb-8"
                                />

                                <div className="space-y-8">
                                    <div>
                                        <h3 className="text-lg font-bold uppercase tracking-wider text-secondary mb-3 flex items-center gap-2">
                                            <Info size={18} />
                                            Overview
                                        </h3>

                                        <p className="text-gray-600 text-lg leading-relaxed">
                                            {product.description}
                                        </p>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                                        <div>
                                            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-3">
                                                Key Features
                                            </h3>

                                            <ul className="space-y-3">
                                                {product.tags.map((tag, i) => (
                                                    <li
                                                        key={i}
                                                        className="flex items-center gap-2 text-gray-700 font-medium"
                                                    >
                                                        <CheckCircle2
                                                            size={16}
                                                            className="text-secondary shrink-0"
                                                        />

                                                        {tag}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        <div>
                                            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-3">
                                                Availability
                                            </h3>

                                            <p className="text-gray-700 font-medium flex items-center gap-2">
                                                <CheckCircle2
                                                    size={16}
                                                    className="text-secondary shrink-0"
                                                />

                                                Islandwide Distribution
                                            </p>
                                        </div>

                                    </div>

                                    <div className="p-6 bg-gradient-to-br from-[#EDF5E5] to-[#E3EED8] rounded-2xl border border-[#D6E5CC]">
                                        <p className="text-primary text-sm font-medium italic leading-relaxed">
                                            "Usage Note: For best results, strictly follow label instructions or consult with our regional agronomy specialist."
                                        </p>
                                    </div>

                                    <div className="flex flex-wrap gap-4 pt-4">
                                        <Button
                                            size="lg"
                                            className="flex-1 md:flex-none py-4 shadow-lg hover:shadow-xl transition-all duration-300"
                                            asChild
                                        >
                                            <Link to="/contact">
                                                <MessageSquare
                                                    className="mr-2"
                                                    size={20}
                                                />

                                                Request Info
                                            </Link>
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>
        </>
    );
}