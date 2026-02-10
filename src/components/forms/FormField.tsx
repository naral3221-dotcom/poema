'use client';

import { ReactNode, useId, cloneElement, isValidElement, ReactElement } from 'react';
import { cn } from '@/lib/utils';

interface FormFieldProps {
    label: string;
    error?: string;
    className?: string;
    children: ReactNode;
    optional?: boolean;
    hint?: string;
}

export function FormField({ label, error, className, children, optional, hint }: FormFieldProps) {
    const generatedId = useId();
    const inputId = `field-${generatedId}`;
    const errorId = error ? `error-${generatedId}` : undefined;
    const hintId = hint ? `hint-${generatedId}` : undefined;

    // Clone the child element to add accessibility attributes
    const enhancedChildren = isValidElement(children)
        ? cloneElement(children as ReactElement<{ id?: string; 'aria-invalid'?: boolean; 'aria-describedby'?: string }>, {
            id: inputId,
            'aria-invalid': !!error,
            'aria-describedby': [errorId, hintId].filter(Boolean).join(' ') || undefined,
        })
        : children;

    return (
        <div className={cn("flex flex-col gap-2", className)}>
            <label
                htmlFor={inputId}
                className="text-sm font-semibold text-slate-700 flex items-center justify-between"
            >
                <span>
                    {label}
                    {!optional && <span className="text-red-500 ml-1" aria-hidden="true">*</span>}
                    {!optional && <span className="sr-only">(필수)</span>}
                </span>
                {hint && (
                    <span id={hintId} className="text-xs font-normal text-slate-400">
                        {hint}
                    </span>
                )}
            </label>
            {enhancedChildren}
            {error && (
                <span id={errorId} className="text-sm text-red-500" role="alert">
                    {error}
                </span>
            )}
        </div>
    );
}
