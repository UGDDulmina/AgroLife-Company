import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
    return twMerge(clsx(inputs));
}

export const Button = React.forwardRef(({ className, variant = 'primary', size = 'md', asChild = false, ...props }, ref) => {
    const variants = {
        primary: 'bg-primary text-white hover:bg-primary/90',
        secondary: 'bg-secondary text-white hover:bg-secondary/90',
        outline: 'border-2 border-primary text-primary hover:bg-primary/5',
        ghost: 'text-primary hover:bg-primary/5',
        accent: 'bg-accent text-primary hover:bg-accent/90',
    };

    const sizes = {
        sm: 'px-3 py-1.5 text-sm',
        md: 'px-6 py-3',
        lg: 'px-8 py-4 text-lg',
    };

    return (
        <button
            className={cn(
                'inline-flex items-center justify-center rounded-lg font-semibold transition-all active:scale-95 disabled:opacity-50 disabled:pointer-events-none',
                variants[variant],
                sizes[size],
                className
            )}
            ref={ref}
            {...props}
        />
    );
});

export const Badge = ({ children, className, variant = 'primary' }) => {
    const variants = {
        primary: 'bg-primary/20 text-primary',
        secondary: 'bg-secondary/20 text-secondary',
        accent: 'bg-accent/40 text-primary',
    };

    return (
        <span className={cn('px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider', variants[variant], className)}>
            {children}
        </span>
    );
};

export const SectionHeading = ({ children, subtitle, centered = false, dark = false }) => {
    return (
        <div className={cn('mb-12', centered && 'text-center')}>
            {subtitle && (
                <span className={cn('block text-sm font-bold uppercase tracking-[0.2em] mb-3', dark ? 'text-secondary' : 'text-secondary')}>
                    {subtitle}
                </span>
            )}
            <h2 className={cn('text-3xl md:text-4xl lg:text-5xl font-extrabold', dark ? 'text-white' : 'text-primary')}>
                {children}
            </h2>
        </div>
    );
};
