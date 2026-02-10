import { NextRequest, NextResponse } from 'next/server';
import { contactFormSchema } from '@/lib/validators/contact';

// Simple in-memory rate limiting (use Redis in production)
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT_WINDOW = 60 * 1000; // 1 minute
const MAX_REQUESTS = 5; // 5 requests per minute

function getRateLimitInfo(ip: string): { allowed: boolean; remaining: number } {
    const now = Date.now();
    const record = rateLimitMap.get(ip);

    if (!record || now > record.resetTime) {
        rateLimitMap.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW });
        return { allowed: true, remaining: MAX_REQUESTS - 1 };
    }

    if (record.count >= MAX_REQUESTS) {
        return { allowed: false, remaining: 0 };
    }

    record.count++;
    return { allowed: true, remaining: MAX_REQUESTS - record.count };
}

// Minimum time (ms) between form load and submission to detect bots
const MIN_SUBMISSION_TIME = 3000;

export async function POST(request: NextRequest) {
    try {
        // Rate limiting
        const ip = request.headers.get('x-forwarded-for')?.split(',')[0] ||
                   request.headers.get('x-real-ip') ||
                   'unknown';
        const rateLimit = getRateLimitInfo(ip);

        if (!rateLimit.allowed) {
            return NextResponse.json(
                { error: 'Too many requests. Please try again later.' },
                { status: 429 }
            );
        }

        const body = await request.json();

        // Honeypot check - if 'website' field has value, it's a bot
        if (body.website && body.website.length > 0) {
            // Silently reject bot submissions
            return NextResponse.json({ success: true });
        }

        // Time-based spam check
        if (body.formLoadTime) {
            const submissionTime = Date.now() - body.formLoadTime;
            if (submissionTime < MIN_SUBMISSION_TIME) {
                // Too fast - likely a bot
                return NextResponse.json({ success: true });
            }
        }

        // Server-side validation
        const result = contactFormSchema.safeParse(body);
        if (!result.success) {
            return NextResponse.json(
                { error: 'Validation failed', details: result.error.flatten() },
                { status: 400 }
            );
        }

        // Remove honeypot fields before processing
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { website, formLoadTime, ...cleanData } = result.data;

        // Mock DB insertion / Email sending
        // In real implementation:
        // 1. await supabase.from('leads').insert(cleanData)
        // 2. await resend.emails.send(...)

        // Simulate processing delay
        await new Promise(resolve => setTimeout(resolve, 500));

        return NextResponse.json({ success: true });
    } catch {
        // Error logged server-side only in production via monitoring
        return NextResponse.json(
            { error: 'Internal Server Error' },
            { status: 500 }
        );
    }
}
