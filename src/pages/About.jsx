import { motion } from 'framer-motion';
import { Target, Eye, ShieldCheck, History, Milestone } from 'lucide-react';
import { SectionHeading, Badge } from '../components/UI';
import { SeoHead } from '../components/Layout';
import { companyInfo } from '../data/company';

const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
    viewport: { once: true }
};

export default function About() {
    return (
        <>
            <SeoHead title="About Us" description="Agro Life Enterprise (Pvt) Ltd - A leader in Sri Lanka's agro sector, founded in 2021." />

            <section
                className="relative bg-primary bg-cover bg-center bg-no-repeat pt-32 pb-20 overflow-hidden"
                // style={{
                //     backgroundImage: "url('/images/image.png')",
                // }}
            >
                <img
                    src="/images/image.png"
                    alt=""
                    aria-hidden="true"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                />
                <div className="absolute inset-0 bg-black/60"></div>

                <div className="container-custom relative z-10 text-center">
                    <Badge variant="accent" className="mb-4">
                        Our Story
                    </Badge>

                    <h1 className="text-4xl md:text-6xl font-black text-white mb-6">
                        Dedicated to Growth
                    </h1>

                    <p className="text-gray-300 max-w-2xl mx-auto text-lg">
                        A provincial leader in the Southern Province, delivering excellence in crop nutrition since 2021.
                    </p>
                </div>
            </section>

            {/* Story Section */}
            <section className="section-padding bg-[#F5F5EB]">
                <div className="container-custom">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <motion.div {...fadeIn}>
                            <SectionHeading subtitle="Company Profile">Leading the Agro Sector</SectionHeading>
                            <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
                                <p>
                                    Founded in 2021 and registered under <strong>PV 236305</strong>, Agro Life Enterprise has quickly established itself as a provincial leader in Sri Lanka’s agro industry. We currently rank among the top 2–3 companies in the Southern Province.
                                </p>
                                <p>
                                    We are an active contributor in agrochemical import and customized supply, initially focused on plant nutrition and agro-based fertilizers. Our involvement spans the entire farmer value chain, providing dedicated field assistance to ensure continuous improvements in the sector.
                                </p>
                                <div className="grid grid-cols-2 gap-6 pt-6">
                                    <div className="p-4 bg-site-bg rounded-xl border-l-4 border-secondary">
                                        <div className="font-black text-2xl text-primary">2021</div>
                                        <div className="text-sm font-bold uppercase tracking-wider opacity-60">Founded</div>
                                    </div>
                                    <div className="p-4 bg-site-bg rounded-xl border-l-4 border-secondary">
                                        <div className="font-black text-2xl text-primary">PV 236305</div>
                                        <div className="text-sm font-bold uppercase tracking-wider opacity-60">Registration</div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                        <motion.div
                            {...fadeIn}
                            className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl"
                        >
                            <img
                                src="https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?q=80&w=1200"
                                alt="Agriculture fields"
                                className="w-full h-full object-cover"
                                loading="eager"
                                decoding="async"
                            />
                            <div className="absolute inset-0 bg-primary/20" />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Mission/Vision */}
           <section
                className="relative isolate overflow-hidden section-padding bg-cover bg-center bg-no-repeat"
                // style={{
                //     backgroundImage: "url('/images/images1.png')"
                // }}
                   
            >
                <img
                    src="/images/images1.png"
                    alt=""
                    aria-hidden="true"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                />
                <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-r from-[#062D20]/80 via-[#14532D]/75 to-[#062D20]/85 pointer-events-none"
                />

                <div className="container-custom relative z-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                        <motion.div
                            {...fadeIn}
                            className="group relative overflow-hidden bg-white/10 backdrop-blur-md p-8 md:p-10 rounded-3xl shadow-xl border border-white/20 hover:bg-white/20 hover:border-lime-200/50 transition-all duration-500"
                        >
                            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-lime-300 via-green-400 to-transparent" />

                            <div className="w-14 h-14 bg-lime-300/20 text-lime-200 border border-lime-200/30 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                <Target size={32} />
                            </div>

                            <h3 className="text-2xl font-black text-white mb-4">
                                Our Mission
                            </h3>

                            <div className="w-12 h-1 rounded-full bg-gradient-to-r from-lime-300 to-yellow-300 mb-5" />

                            <p className="text-green-50 text-lg leading-relaxed">
                                To provide high-quality, innovative agricultural inputs that maximize productivity for Sri Lankan farmers while maintaining global standards of compliance and sustainability.
                            </p>
                        </motion.div>

                        <motion.div
                            {...fadeIn}
                            transition={{ delay: 0.2 }}
                            className="group relative overflow-hidden bg-white/10 backdrop-blur-md p-8 md:p-10 rounded-3xl shadow-xl border border-white/20 hover:bg-white/20 hover:border-yellow-200/50 transition-all duration-500"
                        >
                            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-yellow-300 via-lime-300 to-transparent" />

                            <div className="w-14 h-14 bg-yellow-300/20 text-yellow-200 border border-yellow-200/30 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                <Eye size={32} />
                            </div>

                            <h3 className="text-2xl font-black text-white mb-4">
                                Our Vision
                            </h3>

                            <div className="w-12 h-1 rounded-full bg-gradient-to-r from-yellow-300 to-lime-300 mb-5" />

                            <p className="text-green-50 text-lg leading-relaxed">
                                To be the most trusted name in plant nutrition across Sri Lanka, fostering a future where every farm realizes its full growth potential through science and support.
                            </p>
                        </motion.div>

                    </div>
                </div>
            </section>

            {/* Expansion Plan
            <section className="section-padding bg-white">
                <div className="container-custom">
                    <SectionHeading subtitle="Looking Forward" centered>Our Expansion Plan</SectionHeading>

                    <div className="max-w-4xl mx-auto mt-16 space-y-12">
                        <div className="p-8 bg-site-bg rounded-3xl border border-gray-100 flex gap-8 items-start">
                            <div className="w-16 h-16 shrink-0 bg-primary text-white rounded-2xl flex items-center justify-center text-2xl font-black">
                                P1
                            </div>
                            <div>
                                <h3 className="text-2xl font-black mb-4 flex items-center gap-3">
                                    {companyInfo.expansionPlan[0].stage}
                                    <Badge variant="secondary">In Progress</Badge>
                                </h3>
                                <ul className="space-y-3">
                                    {companyInfo.expansionPlan[0].items.map((item, i) => (
                                        <li key={i} className="flex items-center gap-3 text-gray-600 font-medium">
                                            <div className="w-2 h-2 rounded-full bg-secondary" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <div className="p-8 bg-site-bg rounded-3xl border border-gray-100 flex gap-8 items-start opacity-70">
                            <div className="w-16 h-16 shrink-0 bg-gray-300 text-white rounded-2xl flex items-center justify-center text-2xl font-black">
                                P2
                            </div>
                            <div>
                                <h3 className="text-2xl font-black mb-4">{companyInfo.expansionPlan[1].stage}</h3>
                                <ul className="space-y-3">
                                    {companyInfo.expansionPlan[1].items.map((item, i) => (
                                        <li key={i} className="flex items-center gap-3 text-gray-600 font-medium">
                                            <div className="w-2 h-2 rounded-full bg-gray-300" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <p className="text-center text-gray-500 italic mt-8">
                            * Expansion required due to existing factory space being fully utilized.
                            Setting up in an industrial zone with 30+ perches of land requirement.
                        </p>
                    </div>
                </div>
            </section> */}

            {/* Commitment */}
            <section className="section-padding bg-primary text-white">
                <div className="container-custom text-center">
                    <SectionHeading subtitle="Our Values" centered dark>Our Commitment</SectionHeading>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-16">
                        <div className="space-y-4">
                            <div className="mx-auto w-16 h-16 bg-white/10 rounded-full flex items-center justify-center text-secondary">
                                <ShieldCheck size={32} />
                            </div>
                            <h4 className="text-xl font-bold">Compliance</h4>
                            <p className="text-gray-400">Following National Fertilizer Secretariat guidelines strictly.</p>
                        </div>
                        <div className="space-y-4">
                            <div className="mx-auto w-16 h-16 bg-white/10 rounded-full flex items-center justify-center text-secondary">
                                <History size={32} />
                            </div>
                            <h4 className="text-xl font-bold">Continuous Improvement</h4>
                            <p className="text-gray-400">Always evolving our techniques to serve the agro sector better.</p>
                        </div>
                        <div className="space-y-4">
                            <div className="mx-auto w-16 h-16 bg-white/10 rounded-full flex items-center justify-center text-secondary">
                                <Milestone size={32} />
                            </div>
                            <h4 className="text-xl font-bold">Distribution</h4>
                            <p className="text-gray-400">Reliable islandwide network connecting farmers to resources.</p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
