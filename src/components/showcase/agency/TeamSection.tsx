'use client';

import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'framer-motion';
import { Linkedin, Twitter, Dribbble } from 'lucide-react';

interface TeamMember {
    id: string;
    nameKey: string;
    roleKey: string;
    bioKey: string;
    color: string;
    initial: string;
    socials: { type: 'linkedin' | 'twitter' | 'dribbble'; url: string }[];
}

const socialIcons = {
    linkedin: Linkedin,
    twitter: Twitter,
    dribbble: Dribbble,
};

const team: TeamMember[] = [
    {
        id: 'member1',
        nameKey: 'member1_name',
        roleKey: 'member1_role',
        bioKey: 'member1_bio',
        color: 'from-[#4F46E5] to-[#6366F1]',
        initial: 'JK',
        socials: [
            { type: 'linkedin', url: '#' },
            { type: 'twitter', url: '#' },
        ],
    },
    {
        id: 'member2',
        nameKey: 'member2_name',
        roleKey: 'member2_role',
        bioKey: 'member2_bio',
        color: 'from-[#FF6B6B] to-[#ee5a5a]',
        initial: 'SY',
        socials: [
            { type: 'dribbble', url: '#' },
            { type: 'linkedin', url: '#' },
        ],
    },
    {
        id: 'member3',
        nameKey: 'member3_name',
        roleKey: 'member3_role',
        bioKey: 'member3_bio',
        color: 'from-emerald-500 to-teal-500',
        initial: 'MH',
        socials: [
            { type: 'linkedin', url: '#' },
            { type: 'twitter', url: '#' },
        ],
    },
    {
        id: 'member4',
        nameKey: 'member4_name',
        roleKey: 'member4_role',
        bioKey: 'member4_bio',
        color: 'from-amber-500 to-orange-500',
        initial: 'HJ',
        socials: [
            { type: 'dribbble', url: '#' },
            { type: 'twitter', url: '#' },
        ],
    },
];

export function TeamSection() {
    const t = useTranslations('showcase.agency.team');
    const prefersReducedMotion = useReducedMotion();

    return (
        <section className="py-28 md:py-36 bg-[#fafafa]">
            <div className="container mx-auto px-4 md:px-6">
                {/* Header */}
                <div className="max-w-3xl mb-16 md:mb-20">
                    <motion.p
                        initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-sm font-semibold text-[#FF6B6B] tracking-widest uppercase mb-3"
                    >
                        {t('label')}
                    </motion.p>
                    <motion.h2
                        initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight"
                    >
                        {t('title')}
                    </motion.h2>
                    <motion.p
                        initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="mt-5 text-lg text-slate-500 max-w-xl"
                    >
                        {t('description')}
                    </motion.p>
                </div>

                {/* Team Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {team.map((member, idx) => (
                        <motion.div
                            key={member.id}
                            initial={prefersReducedMotion ? {} : { opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="group"
                        >
                            {/* Avatar placeholder */}
                            <div className="relative mb-6 aspect-[3/4] rounded-2xl overflow-hidden">
                                <div className={`absolute inset-0 bg-gradient-to-br ${member.color}`} />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <span className="text-5xl font-bold text-white/60">{member.initial}</span>
                                </div>

                                {/* Social overlay on hover */}
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-end justify-center pb-6 opacity-0 group-hover:opacity-100">
                                    <div className="flex gap-3">
                                        {member.socials.map((social) => {
                                            const Icon = socialIcons[social.type];
                                            return (
                                                <a
                                                    key={social.type}
                                                    href={social.url}
                                                    className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center hover:bg-white transition-colors"
                                                    aria-label={social.type}
                                                >
                                                    <Icon className="w-4 h-4 text-slate-800" />
                                                </a>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>

                            {/* Info */}
                            <h3 className="text-lg font-bold text-slate-900">{t(member.nameKey)}</h3>
                            <p className="text-sm font-medium text-[#4F46E5] mb-2">{t(member.roleKey)}</p>
                            <p className="text-sm text-slate-500 leading-relaxed">{t(member.bioKey)}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
