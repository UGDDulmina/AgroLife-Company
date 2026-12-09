import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { motion } from 'framer-motion';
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

            <section className="bg-primary pt-32 pb-20">
                <div className="container-custom">
                    <Badge variant="accent" className="mb-4">
                        Get In Touch
                    </Badge>

                    <h1 className="text-4xl md:text-6xl font-black text-white">
                        Contact Our Team
                    </h1>
                </div>
            </section>

            <section className="section-padding bg-site-bg">
                <div className="container-custom">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

                        <div className="lg:col-span-1 space-y-6">

                            <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 flex items-start gap-4">
                                <div className="w-12 h-12 bg-primary/5 text-primary rounded-xl flex items-center justify-center shrink-0">
                                    <Phone size={24} />
                                </div>

                                <div>
                                    <h4 className="font-bold text-gray-400 uppercase text-xs tracking-widest mb-1">
                                        Call Us
                                    </h4>

                                    <div className="flex flex-col text-lg font-black text-primary">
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

                            <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 flex items-start gap-4">
                                <div className="w-12 h-12 bg-primary/5 text-primary rounded-xl flex items-center justify-center shrink-0">
                                    <Mail size={24} />
                                </div>

                                <div className="min-w-0">
                                    <h4 className="font-bold text-gray-400 uppercase text-xs tracking-widest mb-1">
                                        Email Us
                                    </h4>

                                    <a
                                        href={`mailto:${companyEmail}`}
                                        className="text-lg font-black text-primary break-all hover:underline"
                                    >
                                        {companyEmail}
                                    </a>
                                </div>
                            </div>

                            <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 flex items-start gap-4">
                                <div className="w-12 h-12 bg-primary/5 text-primary rounded-xl flex items-center justify-center shrink-0">
                                    <MapPin size={24} />
                                </div>

                                <div>
                                    <h4 className="font-bold text-gray-400 uppercase text-xs tracking-widest mb-1">
                                        Office
                                    </h4>

                                    <p className="text-lg font-black text-primary leading-tight">
                                        {companyAddress}
                                    </p>
                                </div>
                            </div>

                            <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 flex items-start gap-4">
                                <div className="w-12 h-12 bg-primary/5 text-primary rounded-xl flex items-center justify-center shrink-0">
                                    <Clock size={24} />
                                </div>

                                <div>
                                    <h4 className="font-bold text-gray-400 uppercase text-xs tracking-widest mb-1">
                                        Hours
                                    </h4>

                                    <p className="text-gray-600 font-bold">
                                        {workingHours}
                                    </p>
                                </div>
                            </div>

                        </div>

                        <div className="lg:col-span-2">
                            <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl border border-gray-100 relative overflow-hidden">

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
                                                            className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary outline-none transition-all"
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
                                                            className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary outline-none transition-all"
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
                                                            className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary outline-none transition-all"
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
                                                            className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary outline-none transition-all bg-white"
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
                                                        className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary outline-none transition-all resize-none"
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
                                                className="w-full md:w-auto px-12 py-4"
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