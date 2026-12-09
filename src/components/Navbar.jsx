import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Button, cn } from './UI';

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
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };

        handleScroll();

        window.addEventListener('scroll', handleScroll, {
            passive: true
        });

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    useEffect(() => {
        setIsOpen(false);
    }, [location]);

    return (
        <nav
            className={cn(
                'fixed top-0 left-0 w-full z-50 transition-all duration-300',
                isOpen
                    ? 'bg-white shadow-md py-3'
                    : scrolled
                        ? 'glass-nav py-3'
                        : 'bg-transparent py-5'
            )}
        >
            <div className="container-custom flex items-center justify-between">
                <Link
                    to="/"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center bg-white px-2 py-1 rounded-xl shadow-lg border border-white/10 transition-transform hover:scale-105"
                >
                    <img
                        src="/logo-full.png"
                        alt="Agro Life Enterprise"
                        className="h-10 md:h-6 w-auto object-contain"
                    />
                </Link>

                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={cn(
                                'font-semibold transition-colors hover:text-secondary',
                                location.pathname === link.path
                                    ? 'text-secondary'
                                    : scrolled || isOpen
                                        ? 'text-primary'
                                        : 'text-white'
                            )}
                        >
                            {link.name}
                        </Link>
                    ))}

                    <Button variant="secondary" size="sm" asChild>
                        <Link to="/contact">
                            Request Info
                        </Link>
                    </Button>
                </div>

                <button
                    type="button"
                    aria-label={isOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={isOpen}
                    aria-controls="mobile-navigation"
                    className={cn(
                        'md:hidden p-2 rounded-lg transition-colors duration-200',
                        scrolled || isOpen
                            ? 'text-primary'
                            : 'text-white'
                    )}
                    onClick={() => setIsOpen((previous) => !previous)}
                >
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            <div
                id="mobile-navigation"
                className={cn(
                    'absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 md:hidden transition-all duration-300 ease-in-out',
                    isOpen
                        ? 'opacity-100 translate-y-0 visible'
                        : 'opacity-0 -translate-y-3 invisible pointer-events-none'
                )}
            >
                <div className="flex flex-col px-6 py-6 gap-2 max-h-[75dvh] overflow-y-auto">
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            onClick={() => setIsOpen(false)}
                            className={cn(
                                'text-lg font-semibold px-4 py-3 rounded-xl transition-colors duration-200',
                                location.pathname === link.path
                                    ? 'text-primary bg-green-50'
                                    : 'text-primary hover:bg-gray-100'
                            )}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>
            </div>
        </nav>
    );
}