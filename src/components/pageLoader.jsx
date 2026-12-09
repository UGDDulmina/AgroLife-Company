import { motion, useReducedMotion } from 'framer-motion';

export default function PageLoader() {
    const reduceMotion = useReducedMotion();

    return (
        <div
            role="status"
            aria-label="Loading page"
            className="min-h-[60vh] flex items-center justify-center bg-site-bg"
        >
            <div className="flex flex-col items-center gap-6">

                <motion.div
                    animate={reduceMotion ? {} : {
                        rotate: 360
                    }}
                    transition={{
                        duration: 1.2,
                        repeat: Infinity,
                        ease: 'linear'
                    }}
                    className="w-16 h-16 rounded-full border-4 border-green-100 border-t-primary border-r-lime-500"
                />

                <h2 className="text-xl font-bold text-primary">
                    AgroLife
                </h2>

                <p className="text-sm text-gray-500">
                    Loading...
                </p>

            </div>
        </div>
    );
}