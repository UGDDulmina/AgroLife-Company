import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-primary text-white pt-16 pb-8">
            <div className="container-custom">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand */}
                    <div className="space-y-6">
                        <Link to="/" className="flex items-center gap-2">
                            <img src="/public/logo-full.png" alt="Agro Life Logo" className="w-10 h-10 object-contain bg-white rounded-full p-1" />
                            <span className="font-extrabold text-2xl tracking-tight">AGRO LIFE</span>
                        </Link>

                        <p className="text-gray-300 leading-relaxed">
                            Leading the way in Sri Lanka's agricultural sector with premium plant nutrition and sustainable fertilizer solutions.
                        </p>
                        <div className="flex gap-4">
                            <a href="https://www.facebook.com/profile.php?id=61580995942514" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-secondary transition-colors">
                                <Facebook size={18} />
                            </a>
                            {/* <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-secondary transition-colors">
                                <Twitter size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-secondary transition-colors">
                                <Linkedin size={18} />
                            </a> */}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-bold mb-6 text-secondary uppercase tracking-wider">Quick Links</h3>
                        <ul className="space-y-4">
                            <li><Link to="/" className="hover:text-secondary transition-colors">Home</Link></li>
                            <li><Link to="/about" className="hover:text-secondary transition-colors">About Us</Link></li>
                            <li><Link to="/products" className="hover:text-secondary transition-colors">Our Products</Link></li>
                            <li><Link to="/contact" className="hover:text-secondary transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Products */}
                    <div>
                        <h3 className="text-lg font-bold mb-6 text-secondary uppercase tracking-wider">Expertise</h3>
                        <ul className="space-y-4 text-gray-300">
                            <li>Plant Growth Regulators</li>
                            <li>Micro Fertilizers</li>
                            <li>Crop Nutrition Boosters</li>
                            <li>Amino & Specialty Inputs</li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-lg font-bold mb-6 text-secondary uppercase tracking-wider">Contact Us</h3>
                        <ul className="space-y-4">
                            <li className="flex gap-3">
                                <MapPin className="text-secondary shrink-0" size={20} />
                                <span className="text-gray-300">No-05, 6th Cross Road, Weragampita, Matara, Sri Lanka</span>
                            </li>
                            <li className="flex gap-3">
                                <Phone className="text-secondary shrink-0" size={20} />
                                <span className="text-gray-300"> +94 776 991 500<br/>+94 777 733 919</span>
                            </li>
                            <li className="flex gap-3">
                                <Mail className="text-secondary shrink-0" size={20} />
                                <span className="text-gray-300">agrolifeenterprise@gmail.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 mt-8 text-center text-gray-400 text-sm">
                    <p>© {currentYear} Agro Life Enterprise (Pvt) Ltd. All rights reserved.</p>
                    <p className="mt-2">PV 236305 | Sri Lanka</p>
                </div>
            </div>
        </footer>
    );
}
