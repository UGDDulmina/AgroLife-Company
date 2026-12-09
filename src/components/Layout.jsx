import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Navbar from './Navbar';
import Footer from './Footer';

const ScrollToTop = () => {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    return null;
};

export const SeoHead = ({ title, description }) => {
    const siteTitle = "Agro Life Enterprise (Pvt) Ltd";
    const fullTitle = title ? `${title} | ${siteTitle}` : siteTitle;

    return (
        <Helmet>
            <title>{fullTitle}</title>
            <meta name="description" content={description || "Premium plant nutrition and fertilizer solutions in Sri Lanka. Stronger Crops. Smarter Growth."} />
        </Helmet>
    );
};

export default function Layout({ children }) {
    return (
        <div className="flex flex-col min-height-screen bg-site-bg text-site-text">
            <ScrollToTop />
            <Navbar />
            <main className="flex-grow">
                {children}
            </main>
            <Footer />

            {/* WhatsApp Floating Button */}
            <a
                href={`https://wa.me/${import.meta.env.VITE_COMPANY_WHATSAPP || '+94 77 699 1500'}`}
                target="_blank"
                rel="noopener noreferrer"
                className="fixed bottom-6 right-6 w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-90 transition-transform z-40"
                title="Chat with us on WhatsApp"
            >
                <svg
                    viewBox="0 0 24 24"
                    width="32"
                    height="32"
                    fill="currentColor"
                >
                    <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.767 5.767 0 1.267.405 2.436 1.087 3.388l-.394 1.44 1.474-.387c.915.544 1.978.859 3.12.859 3.181 0 5.767-2.586 5.767-5.767 0-3.181-2.586-5.767-5.767-5.767zm3.391 8.221c-.142.405-.831.746-1.15.776-.32.03-.64.142-2.103-.435-1.746-.693-2.871-2.47-2.956-2.586-.085-.116-.694-.925-.694-1.77 0-.845.441-1.26.598-1.432.157-.172.345-.214.458-.214.113 0 .225 0 .324.004.106.004.248-.042.387.292.142.345.485 1.18.528 1.266.042.086.071.186.014.3-.057.114-.085.186-.171.286-.085.1-.186.223-.264.3-.086.086-.176.18-.076.353.1.173.447.737.959 1.196.657.588 1.21.77 1.383.856.172.086.273.072.373-.042.1-.114.428-.499.542-.672.114-.173.228-.144.385-.087.158.057 1.002.472 1.174.558.172.086.286.129.328.2.042.072.042.416-.1.821z" />
                    <path d="M12.094 2c-5.523 0-10 4.477-10 10 0 2.067.63 4.026 1.812 5.656l-1.917 6.944 7.139-1.874a9.948 9.948 0 004.966 1.274c5.523 0 10-4.477 10-10s-4.477-10-10-10zm0 18.394a8.345 8.345 0 01-4.226-1.139l-.304-.179-3.146.826.84-3.045-.196-.312a8.344 8.344 0 01-1.282-4.545c0-4.607 3.747-8.354 8.354-8.354s8.354 3.747 8.354 8.354-3.747 8.354-8.354 8.354z" />
                </svg>
            </a>
        </div>
    );
}
