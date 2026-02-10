import dynamic from 'next/dynamic';
import type { ComponentType } from 'react';
import type { PrototypeComponentProps } from './types';

interface PrototypeEntry {
    component: ComponentType<PrototypeComponentProps>;
}

const registry: Record<string, PrototypeEntry> = {
    'tech-startup-branding': {
        component: dynamic(() =>
            import('./fintech-dashboard/FintechDashboard').then(
                (mod) => mod.FintechDashboard
            )
        ),
    },
    'fashion-ecommerce': {
        component: dynamic(() =>
            import('./fashion-store/FashionStore').then(
                (mod) => mod.FashionStore
            )
        ),
    },
    'cosmetic-marketing': {
        component: dynamic(() =>
            import('./cosmetic-campaign/CosmeticCampaign').then(
                (mod) => mod.CosmeticCampaign
            )
        ),
    },
    'edutech-platform': {
        component: dynamic(() =>
            import('./edutech-platform/EdutechPlatform').then(
                (mod) => mod.EdutechPlatform
            )
        ),
    },
    'healthcare-app': {
        component: dynamic(() =>
            import('./healthcare-app/HealthcareApp').then(
                (mod) => mod.HealthcareApp
            )
        ),
    },
    'restaurant-franchise': {
        component: dynamic(() =>
            import('./restaurant-franchise/RestaurantFranchise').then(
                (mod) => mod.RestaurantFranchise
            )
        ),
    },
    'saas-b2b-dashboard': {
        component: dynamic(() =>
            import('./saas-dashboard/SaasDashboard').then(
                (mod) => mod.SaasDashboard
            )
        ),
    },
    'real-estate-platform': {
        component: dynamic(() =>
            import('./real-estate/RealEstatePlatform').then(
                (mod) => mod.RealEstatePlatform
            )
        ),
    },
};

export function getPrototype(slug: string): PrototypeEntry | null {
    return registry[slug] ?? null;
}

export function hasPrototype(slug: string): boolean {
    return slug in registry;
}
