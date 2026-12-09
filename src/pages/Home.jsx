import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Factory, TrendingUp, Users } from 'lucide-react';
import { Button, SectionHeading, Badge } from '../components/UI';
import { SeoHead } from '../components/Layout';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import { companyInfo } from '../data/company';

const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.8 },
    viewport: { once: true }
};

export default function Home() {
    const featuredProducts = products.slice(0, 6);

    return (
        <>
            <SeoHead title="Modern Agro Solutions" />

            {/* Hero Section */}
            <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-primary">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-primary/80 to-transparent z-10" />
                    <div className="absolute inset-0 opacity-50 bg-[url('/hero-bg.jpg')] bg-cover bg-center" />
                </div>

                <div className="w-full pl-[150px] relative z-20">
                    <div className="max-w-3xl">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <Badge variant="accent" className="mb-6 py-1.5 px-4 text-sm tracking-[0.2em]">
                                Leading Agri-Tech in Sri Lanka
                            </Badge>
                            <h1 className="text-5xl md:text-7xl font-black text-white leading-tight mb-8">
                                Stronger Crops.<br />
                                <span className="text-secondary">Smarter Growth.</span>
                            </h1>
                            <p className="text-xl text-gray-300 mb-10 leading-relaxed max-w-2xl">
                                Agro Life Enterprise provides high-quality plant nutrition and customized supply solutions,
                                empowering farmers across Sri Lanka with innovative inputs for consistent yields.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <Button size="lg" variant="secondary" className="group" asChild>
                                    <Link to="/products">
                                        Our Products 
                                    </Link>
                                </Button>
                                <Button size="lg" variant="outline" className="text-white border-white/30 hover:bg-white/10" asChild>
                                    <Link to="/about">About Our Mission</Link>
                                </Button>
                            </div>
                        </motion.div>
                    </div>
                </div>

            </section>

            {/* Trust Strip */}
            <div className="bg-white border-b border-gray-100 py-6">
                <div className="container-custom">
                    <div className="flex flex-wrap justify-between items-center gap-8 opacity-60">
                        {['Registered PV 236305', 'Islandwide Distribution', 'Field Support Team', 'Quality Guaranteed'].map((text, i) => (
                            <div key={i} className="flex items-center gap-2 font-bold text-sm tracking-widest uppercase">
                                <CheckCircle2 size={16} className="text-secondary" />
                                {text}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Stats Band */}
            <section className="bg-site-bg section-padding">
                <div className="container-custom">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                        {companyInfo.stats.map((stat, i) => (
                            <motion.div
                                key={i}
                                {...fadeIn}
                                transition={{ delay: i * 0.1 }}
                                className="text-center p-8 bg-white rounded-2xl shadow-sm border border-gray-100"
                            >
                                <div className="text-4xl md:text-5xl font-black text-primary mb-2">
                                    {stat.prefix}{stat.value}{stat.suffix}
                                </div>
                                <div className="text-gray-500 font-bold uppercase tracking-wider text-xs">
                                    {stat.label}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Agro Life */}
            <section className="section-padding relative overflow-hidden bg-primary">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=2000')] bg-fixed bg-cover bg-center" />
                    <div className="absolute inset-0 bg-gradient-to-b from-primary/90 via-primary/40 to-primary/95" />
                </div>
                <div className="container-custom relative z-20">
                    <SectionHeading subtitle="What Defines Us" dark>Why Farmers Trust Agro Life</SectionHeading>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {companyInfo.highlights.map((item, i) => {
                            const Icons = [CheckCircle2, Users, Factory, TrendingUp];
                            const Icon = Icons[i % Icons.length];
                            return (
                                <motion.div
                                    key={i}
                                    {...fadeIn}
                                    transition={{ delay: i * 0.1 }}
                                    className="p-8 rounded-2xl bg-site-bg border border-gray-100 hover:border-secondary transition-colors group"
                                >
                                    <div className="w-14 h-14 bg-white rounded-xl shadow-md flex items-center justify-center text-secondary mb-6 group-hover:bg-secondary group-hover:text-white transition-colors">
                                        <Icon size={28} />
                                    </div>
                                    <h3 className="text-xl font-extrabold mb-4">{item.title}</h3>
                                    <p className="text-gray-600 leading-relaxed">
                                        {item.description}
                                    </p>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Featured Products */}
            <section className="section-padding bg-site-bg">
                <div className="container-custom">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                        <SectionHeading subtitle="Top Solutions" className="mb-0">Quality Crop Nutrition</SectionHeading>
                        <Button variant="ghost" asChild className="group">
                            <Link to="/products">
                                View All Products <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </Button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {featuredProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section-padding py-24">
                <div className="container-custom">
                    <div className="bg-primary rounded-[2rem] p-10 md:p-20 text-center relative overflow-hidden">
                        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?q=80&w=2000')] bg-cover" />
                        <div className="relative z-10 max-w-3xl mx-auto">
                            <h2 className="text-3xl md:text-5xl font-black text-white mb-8">
                                Ready to Boost Your Yield?
                            </h2>
                            <p className="text-xl text-gray-300 mb-12">
                                Join our network of successful farmers and distributors. Get in touch for product consultations or dealer inquiries.
                            </p>
                            <div className="flex flex-wrap justify-center gap-4">
                                <Button size="lg" variant="secondary" asChild>
                                    <Link to="/contact">Request Catalog</Link>
                                </Button>
                                <Button size="lg" variant="accent" asChild>
                                    <Link to="/contact">Become a Dealer</Link>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
