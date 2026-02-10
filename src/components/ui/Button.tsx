import { ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';
import { Link } from '@/navigation';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'ghost' | 'outline';
    href?: string;
    className?: string;
}

export function Button({ variant = 'primary', href, className, children, ...props }: ButtonProps) {
    const baseStyles = "inline-flex items-center justify-center rounded-md px-6 py-3 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer";

    const variants = {
        primary: "bg-primary text-white hover:bg-primary/90 shadow-sm",
        ghost: "bg-transparent hover:bg-slate-100 text-slate-700",
        outline: "border border-slate-200 bg-background hover:bg-slate-100 text-slate-900"
    };

    const styles = cn(baseStyles, variants[variant], className);

    if (href) {
        return (
            <Link href={href} className={styles}>
                {children}
            </Link>
        );
    }

    return (
        <button className={styles} {...props}>
            {children}
        </button>
    );
}
