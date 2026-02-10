import { z } from 'zod';

export const contactFormSchema = z.object({
    name: z.string().min(2, { message: 'name_required' }),
    email: z.string().email({ message: 'email_invalid' }),
    phone: z.string().regex(/^[\d\s-]+$/, { message: 'phone_invalid' }).min(9),
    company: z.string().optional(),
    projectType: z.enum(['website', 'ecommerce', 'marketing', 'other']),
    budget: z.enum(['under500', '500to1000', '1000to3000', 'over3000', 'undecided']).optional(),
    timeline: z.enum(['within1month', '1to3months', 'over3months', 'undecided']).optional(),
    description: z.string().min(10, { message: 'description_required' }),
    referenceUrl: z.union([z.string().url({ message: 'url_invalid' }), z.literal('')]).optional(),
    // Honeypot field - must be empty for valid submissions
    website: z.string().max(0, { message: 'bot_detected' }).optional(),
    // Timestamp for time-based spam detection
    formLoadTime: z.number().optional(),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;
