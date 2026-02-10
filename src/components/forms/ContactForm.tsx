'use client';

import { useState, useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { contactFormSchema, ContactFormData } from '@/lib/validators/contact';
import { FormField } from './FormField';
import { SuccessMessage } from './SuccessMessage';


export function ContactForm() {
    const t = useTranslations('contact');
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const formLoadTime = useRef<number>(Date.now());

    useEffect(() => {
        formLoadTime.current = Date.now();
    }, []);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<ContactFormData>({
        resolver: zodResolver(contactFormSchema),
    });

    const onSubmit = async (data: ContactFormData) => {
        setError(null);
        try {
            // Add spam protection fields
            const submissionData = {
                ...data,
                formLoadTime: formLoadTime.current,
            };

            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(submissionData),
            });

            if (response.status === 429) {
                setError(t('errors.rate_limit'));
                return;
            }

            if (!response.ok) {
                throw new Error('Failed to submit');
            }

            setIsSubmitted(true);
        } catch {
            setError(t('errors.submit_failed'));
        }
    };

    if (isSubmitted) {
        return <SuccessMessage />;
    }

    const inputClass = "w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all placeholder:text-slate-400";

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 relative">
            <div className="grid md:grid-cols-2 gap-6">
                <FormField label={t('form.name')} error={errors.name?.message && t(`errors.${errors.name.message}`)}>
                    <input {...register('name')} className={inputClass} placeholder={t('form.name')} />
                </FormField>
                <FormField label={t('form.email')} error={errors.email?.message && t(`errors.${errors.email.message}`)}>
                    <input {...register('email')} type="email" className={inputClass} placeholder="example@company.com" />
                </FormField>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                <FormField label={t('form.phone')} error={errors.phone?.message && t(`errors.${errors.phone.message}`)}>
                    <input {...register('phone')} className={inputClass} placeholder="010-0000-0000" />
                </FormField>
                <FormField label={t('form.company')} optional>
                    <input {...register('company')} className={inputClass} placeholder={t('form.company')} />
                </FormField>
            </div>

            <FormField label={t('form.project_type')} error={errors.projectType?.message && t(`errors.${errors.projectType.message}`)}>
                <select {...register('projectType')} className={inputClass}>
                    <option value="">Select...</option>
                    <option value="website">{t('options.project_type.website')}</option>
                    <option value="ecommerce">{t('options.project_type.ecommerce')}</option>
                    <option value="marketing">{t('options.project_type.marketing')}</option>
                    <option value="other">{t('options.project_type.other')}</option>
                </select>
            </FormField>

            <div className="grid md:grid-cols-2 gap-6">
                <FormField label={t('form.budget')} optional>
                    <select {...register('budget')} className={inputClass}>
                        <option value="">Select...</option>
                        <option value="under500">{t('options.budget.under500')}</option>
                        <option value="500to1000">{t('options.budget.500to1000')}</option>
                        <option value="1000to3000">{t('options.budget.1000to3000')}</option>
                        <option value="over3000">{t('options.budget.over3000')}</option>
                        <option value="undecided">{t('options.budget.undecided')}</option>
                    </select>
                </FormField>
                <FormField label={t('form.timeline')} optional>
                    <select {...register('timeline')} className={inputClass}>
                        <option value="">Select...</option>
                        <option value="within1month">{t('options.timeline.within1month')}</option>
                        <option value="1to3months">{t('options.timeline.1to3months')}</option>
                        <option value="over3months">{t('options.timeline.over3months')}</option>
                        <option value="undecided">{t('options.timeline.undecided')}</option>
                    </select>
                </FormField>
            </div>

            <FormField label={t('form.description')} error={errors.description?.message && t(`errors.${errors.description.message}`)}>
                <textarea {...register('description')} rows={5} className={inputClass} placeholder={t('form.description')} />
            </FormField>

            <FormField label={t('form.reference_url')} optional error={errors.referenceUrl?.message && t(`errors.${errors.referenceUrl.message}`)}>
                <input {...register('referenceUrl')} className={inputClass} placeholder="https://" />
            </FormField>

            {/* Honeypot field - hidden from users, visible to bots */}
            <div className="absolute -left-[9999px] aria-hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                    {...register('website')}
                    type="text"
                    id="website"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                />
            </div>

            {error && <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg">{error}</div>}

            <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {isSubmitting ? t('form.submitting') : t('form.submit')}
            </button>
        </form>
    );
}
