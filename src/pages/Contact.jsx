import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { motion, useMotionValue, useMotionTemplate, useSpring, useReducedMotion } from 'framer-motion';
import {
    Mail,
    Phone,
    MapPin,
    Clock,
    Send,
    CheckCircle2,
    HelpCircle
} from 'lucide-react';
import { SectionHeading, Button, Badge } from '../components/UI';
import { SeoHead } from '../components/Layout';

export default function Contact() {
    const [formState, setFormState] = useState('idle');
    const [errorMessage, setErrorMessage] = useState('');

    const reduceMotion = useReducedMotion();
    const mouseX = useMotionValue(50);
    const mouseY = useMotionValue(50);
    const smoothX = useSpring(mouseX, { stiffness: 80, damping: 25 });
    const smoothY = useSpring(mouseY, { stiffness: 80, damping: 25 });
    const spotlight = useMotionTemplate`radial-gradient(circle at ${smoothX}% ${smoothY}%, rgba(190, 242, 100, 0.25), transparent 45%)`;

    const handleMouseMove = (event) => {
        if (reduceMotion) return;
        const rect = event.currentTarget.getBoundingClientRect();
        mouseX.set(((event.clientX - rect.left) / rect.width) * 100);
        mouseY.set(((event.clientY - rect.top) / rect.height) * 100);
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

    const companyPhone = [
        '+94 776 991 500',
        '+94 777 733 919'
    ];

    const companyEmail = 'agrolifeenterprise@gmail.com';

    const companyAddress =
        'No-05, 6th Cross Road, Weragampita, Matara, Sri Lanka';

    const workingHours = 'Mon - Fri: 8:30 AM - 5:30 PM';

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (formState === 'sending') return;

        const form = e.currentTarget;

        const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
        const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
        const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

        setErrorMessage('');

        if (!serviceId || !templateId || !publicKey) {
            setErrorMessage(
                'The email service is currently unavailable. Please contact us directly.'
            );
            setFormState('error');
            return;
        }

        const formData = new FormData(form);

        const name = String(formData.get('name') || '').trim();
        const email = String(formData.get('email') || '').trim();
        const phone = String(formData.get('phone') || '').trim();
        const subject = String(formData.get('subject') || '').trim();
        const message = String(formData.get('message') || '').trim();

        if (!name || !email || !phone || !subject || !message) {
            setErrorMessage('Please complete all required fields.');
            setFormState('error');
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phonePattern = /^\+?[\d\s()-]{7,25}$/;

        if (!emailPattern.test(email)) {
            setErrorMessage('Please enter a valid email address.');
            setFormState('error');
            return;
        }

        if (
            !phonePattern.test(phone) ||
            phone.replace(/\D/g, '').length < 7 ||
            phone.replace(/\D/g, '').length > 15
        ) {
            setErrorMessage('Please enter a valid phone number.');
            setFormState('error');
            return;
        }

        setFormState('sending');

        try {
            await emailjs.send(
                serviceId,
                templateId,
                {
                    name,
                    email,
                    phone,
                    subject,
                    message
                },
                {
                    publicKey
                }
            );

            form.reset();
            setFormState('success');
        } catch (error) {
            console.error('Email sending failed:', error);

            setErrorMessage(
                'Unable to send your message. Please try again or contact us directly.'
            );

            setFormState('error');
        }
    };

    return (
        <>
            <SeoHead
                title="Contact Us"
                description="Get in touch with Agro Life Enterprise for product inquiries or dealer opportunities."
            />

           <section
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className="relative isolate overflow-hidden pt-32 pb-20 bg-gradient-to-br from-[#062D20] via-[#14532D] to-[#477C26] border-b border-lime-200/20"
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
                    <Badge variant="accent" className="mb-4">
                        Get In Touch
                    </Badge>

                    <h1 className="text-4xl md:text-6xl font-black text-white drop-shadow-lg">
                        Contact Our Team
                    </h1>

                    <div
                        aria-hidden="true"
                        className="mt-6 h-1 w-24 rounded-full bg-gradient-to-r from-lime-300 to-yellow-300"
                    />
                </div>
            </section>

            <section
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className="relative isolate overflow-hidden section-padding bg-gradient-to-br from-[#062D20] via-[#14532D] to-[#477C26]"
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
                        backgroundImage: 'radial-gradient(#D7EFB5 1px, transparent 1px)',
                        backgroundSize: '28px 28px'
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
                        animate={reduceMotion ? { x: 0, y: 0, rotate: leaf.rotate } : {
                            x: [0, 25, 0],
                            y: [0, -35, 0],
                            rotate: [leaf.rotate, leaf.rotate + 25, leaf.rotate]
                        }}
                        transition={reduceMotion ? { duration: 0 } : {
                            duration: 8 + i * 2,
                            repeat: Infinity,
                            ease: 'easeInOut',
                            delay: i * 0.5
                        }}
                    >
                        <svg viewBox="0 0 80 120" className="w-full h-full">
                            <path d="M10 110 Q-15 15 75 5 Q95 95 10 110" fill="#A3D65C" />
                            <path d="M10 110 Q40 60 75 5" stroke="#E5F5C9" strokeWidth="2" fill="none" />
                            <path d="M25 85 L15 45 M40 60 L65 65 M50 40 L40 20" stroke="#E5F5C9" strokeWidth="1.5" fill="none" />
                        </svg>
                    </motion.div>
                ))}

                <div className="container-custom relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

                        <div className="lg:col-span-1 space-y-6">

                            <div className="bg-white/10 backdrop-blur-md p-8 rounded-[2rem] shadow-lg border border-white/20 flex items-start gap-4 transition-colors duration-300 hover:bg-white/20">
                                <div className="w-12 h-12 bg-lime-200/15 text-lime-200 rounded-xl flex items-center justify-center shrink-0">
                                    <Phone size={24} />
                                </div>

                                <div>
                                    <h4 className="font-bold text-lime-200 uppercase text-xs tracking-widest mb-1">
                                        Call Us
                                    </h4>

                                    <div className="flex flex-col text-lg font-black text-white">
                                        {companyPhone.map((phone) => (
                                            <a
                                                key={phone}
                                                href={`tel:${phone.replace(/\s/g, '')}`}
                                                className="hover:underline"
                                            >
                                                {phone}
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white/10 backdrop-blur-md p-8 rounded-[2rem] shadow-lg border border-white/20 flex items-start gap-4 transition-colors duration-300 hover:bg-white/20">
                                <div className="w-12 h-12 bg-lime-200/15 text-lime-200 rounded-xl flex items-center justify-center shrink-0">
                                    <Mail size={24} />
                                </div>

                                <div className="min-w-0">
                                    <h4 className="font-bold text-lime-200 uppercase text-xs tracking-widest mb-1">
                                        Email Us
                                    </h4>

                                    <a
                                        href={`mailto:${companyEmail}`}
                                        className="text-lg font-black text-white break-all hover:underline"
                                    >
                                        {companyEmail}
                                    </a>
                                </div>
                            </div>

                            <div className="bg-white/10 backdrop-blur-md p-8 rounded-[2rem] shadow-lg border border-white/20 flex items-start gap-4 transition-colors duration-300 hover:bg-white/20">
                                <div className="w-12 h-12 bg-lime-200/15 text-lime-200 rounded-xl flex items-center justify-center shrink-0">
                                    <MapPin size={24} />
                                </div>

                                <div>
                                    <h4 className="font-bold text-lime-200 uppercase text-xs tracking-widest mb-1">
                                        Office
                                    </h4>

                                    <p className="text-lg font-black text-white leading-tight">
                                        {companyAddress}
                                    </p>
                                </div>
                            </div>

                            <div className="bg-white/10 backdrop-blur-md p-8 rounded-[2rem] shadow-lg border border-white/20 flex items-start gap-4 transition-colors duration-300 hover:bg-white/20">
                                <div className="w-12 h-12 bg-lime-200/15 text-lime-200 rounded-xl flex items-center justify-center shrink-0">
                                    <Clock size={24} />
                                </div>

                                <div>
                                    <h4 className="font-bold text-lime-200 uppercase text-xs tracking-widest mb-1">
                                        Hours
                                    </h4>

                                    <p className="text-green-50 font-bold">
                                        {workingHours}
                                    </p>
                                </div>
                            </div>

                        </div>

                        <div className="lg:col-span-2">
                            <div className="bg-[#F7FAF3] p-8 md:p-12 rounded-[2.5rem] shadow-2xl border border-lime-200/60 relative overflow-hidden">

                                {formState === 'success' ? (
                                    <motion.div
                                        initial={{
                                            opacity: 0,
                                            scale: 0.9
                                        }}
                                        animate={{
                                            opacity: 1,
                                            scale: 1
                                        }}
                                        className="py-12 text-center"
                                    >
                                        <div className="w-20 h-20 bg-secondary text-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                                            <CheckCircle2 size={40} />
                                        </div>

                                        <h2 className="text-3xl font-black text-primary mb-4">
                                            Message Sent!
                                        </h2>

                                        <p className="text-gray-500 text-lg mb-8 max-w-md mx-auto">
                                            Thank you for contacting Agro Life.
                                            Our team will get back to you as soon as possible.
                                        </p>

                                        <Button
                                            variant="outline"
                                            onClick={() => {
                                                setFormState('idle');
                                                setErrorMessage('');
                                            }}
                                        >
                                            Send Another Message
                                        </Button>
                                    </motion.div>
                                ) : (
                                    <>
                                        <SectionHeading subtitle="Inquiry Form">
                                            How Can We Help?
                                        </SectionHeading>

                                        <form
                                            onSubmit={handleSubmit}
                                            className="space-y-6"
                                            aria-busy={formState === 'sending'}
                                        >
                                            <fieldset
                                                disabled={formState === 'sending'}
                                                className="space-y-6"
                                            >
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                                                    <div className="space-y-2">
                                                        <label
                                                            htmlFor="name"
                                                            className="text-sm font-bold text-gray-500 ml-1"
                                                        >
                                                            Full Name
                                                        </label>

                                                        <input
                                                            id="name"
                                                            name="name"
                                                            required
                                                            type="text"
                                                            autoComplete="name"
                                                            maxLength={100}
                                                            placeholder="John Doe"
                                                            className="w-full px-5 py-3 rounded-xl bg-white border border-green-200 focus:ring-2 focus:ring-primary outline-none transition-all"
                                                        />
                                                    </div>

                                                    <div className="space-y-2">
                                                        <label
                                                            htmlFor="email"
                                                            className="text-sm font-bold text-gray-500 ml-1"
                                                        >
                                                            Email Address
                                                        </label>

                                                        <input
                                                            id="email"
                                                            name="email"
                                                            required
                                                            type="email"
                                                            autoComplete="email"
                                                            maxLength={254}
                                                            placeholder="john@example.com"
                                                            className="w-full px-5 py-3 rounded-xl bg-white border border-green-200 focus:ring-2 focus:ring-primary outline-none transition-all"
                                                        />
                                                    </div>

                                                </div>

                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                                                    <div className="space-y-2">
                                                        <label
                                                            htmlFor="phone"
                                                            className="text-sm font-bold text-gray-500 ml-1"
                                                        >
                                                            Phone Number
                                                        </label>

                                                        <input
                                                            id="phone"
                                                            name="phone"
                                                            required
                                                            type="tel"
                                                            autoComplete="tel"
                                                            maxLength={25}
                                                            placeholder="+94 77 XXX XXXX"
                                                            className="w-full px-5 py-3 rounded-xl bg-white border border-green-200 focus:ring-2 focus:ring-primary outline-none transition-all"
                                                        />
                                                    </div>

                                                    <div className="space-y-2">
                                                        <label
                                                            htmlFor="subject"
                                                            className="text-sm font-bold text-gray-500 ml-1"
                                                        >
                                                            Subject
                                                        </label>

                                                        <select
                                                            id="subject"
                                                            name="subject"
                                                            required
                                                            defaultValue=""
                                                            className="w-full px-5 py-3 rounded-xl bg-white border border-green-200 focus:ring-2 focus:ring-primary outline-none transition-all"
                                                        >
                                                            <option value="">
                                                                Select a reason
                                                            </option>

                                                            <option value="Product Information">
                                                                Product Information
                                                            </option>

                                                            <option value="Become a Dealer">
                                                                Become a Dealer
                                                            </option>

                                                            <option value="Agronomy Specialist">
                                                                Agronomy Specialist
                                                            </option>

                                                            <option value="General Inquiry">
                                                                General Inquiry
                                                            </option>
                                                        </select>
                                                    </div>

                                                </div>

                                                <div className="space-y-2">
                                                    <label
                                                        htmlFor="message"
                                                        className="text-sm font-bold text-gray-500 ml-1"
                                                    >
                                                        Message
                                                    </label>

                                                    <textarea
                                                        id="message"
                                                        name="message"
                                                        required
                                                        rows={4}
                                                        maxLength={3000}
                                                        placeholder="How can we assist you today?"
                                                        className="w-full px-5 py-3 rounded-xl bg-white border border-green-200 focus:ring-2 focus:ring-primary outline-none transition-all resize-none"
                                                    />
                                                </div>
                                            </fieldset>

                                            {formState === 'error' && (
                                                <div
                                                    role="alert"
                                                    className="bg-red-50 border border-red-200 text-red-600 p-4 rounded-xl text-sm"
                                                >
                                                    {errorMessage}
                                                </div>
                                            )}

                                            <Button
                                                type="submit"
                                                size="lg"
                                                className="w-full md:w-auto px-12 py-4 shadow-lg shadow-green-900/20"
                                                disabled={formState === 'sending'}
                                            >
                                                {formState === 'sending'
                                                    ? 'Sending...'
                                                    : 'Send Message'}

                                                {formState === 'sending' ? (
                                                    <span className="ml-2 w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                                                ) : (
                                                    <Send
                                                        className="ml-2"
                                                        size={18}
                                                    />
                                                )}
                                            </Button>
                                        </form>
                                    </>
                                )}
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* <section className="section-padding bg-white">
                <div className="container-custom">
                    <div className="p-8 md:p-12 bg-site-bg rounded-[2.5rem] flex flex-col md:flex-row items-center justify-between gap-8 border border-gray-100">

                        <div className="flex items-center gap-6">
                            <div className="w-16 h-16 bg-white rounded-2xl shadow-md flex items-center justify-center text-primary">
                                <HelpCircle size={32} />
                            </div>

                            <div>
                                <h3 className="text-2xl font-black text-primary mb-1">
                                    Regional Dealer Program
                                </h3>

                                <p className="text-gray-500">
                                    Interested in distributing our products?
                                    Check our wholesale terms.
                                </p>
                            </div>
                        </div>

                        <Button variant="outline">
                            Learn More
                        </Button>

                    </div>
                </div>
            </section> */}
        </>
    );
}