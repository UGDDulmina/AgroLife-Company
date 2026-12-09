import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { Button } from './UI';
import { cn } from './UI';

const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Products', path: '/products' },
    { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setIsOpen(false);
    }, [location]);

    return (
        <nav
            className={cn(
                'fixed top-0 left-0 w-full z-50 transition-all duration-300',
                scrolled ? 'glass-nav py-3' : 'bg-transparent py-5'
            )}
        >
            <div className="container-custom flex items-center justify-between">
                <Link to="/" className="flex items-center bg-white px-2 py-1 rounded-xl shadow-lg border border-white/10 transition-transform hover:scale-105">
                    <img src="/logo-full.png" alt="Agro Life Enterprise" className="h-10 md:h-6 w-auto object-contain" />
                </Link>


                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={cn(
                                'font-semibold transition-colors hover:text-secondary',
                                location.pathname === link.path
                                    ? 'text-secondary'
                                    : (scrolled ? 'text-primary' : 'text-white')
                            )}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Button variant="secondary" size="sm" asChild>
                        <Link to="/contact">Request Info</Link>
                    </Button>
                </div>

                {/* Mobile Toggle */}
                <button
                    className={cn('md:hidden', scrolled ? 'text-primary' : 'text-white')}
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <div className={cn(
                'fixed inset-0 top-[64px] bg-white z-40 md:hidden transition-transform duration-300 ease-in-out',
                isOpen ? 'translate-x-0' : 'translate-x-full'
            )}>
                <div className="flex flex-col p-6 gap-6">
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={cn(
                                'text-2xl font-bold',
                                location.pathname === link.path ? 'text-secondary' : 'text-primary'
                            )}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Button className="w-full text-lg py-4">
                        <Phone className="mr-2" size={20} /> Contact Us
                    </Button>
                </div>
            </div>
        </nav>
    );
}
