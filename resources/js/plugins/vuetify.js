import 'vuetify/styles';
import { createVuetify } from 'vuetify';
import { aliases, lucide } from './lucide';

/**
 * Vuetify — charte « Graphite » : gris neutres (zinc), l'accent est l'encre
 * (quasi noir en clair, quasi blanc en sombre). La couleur est réservée aux
 * états (succès, alerte, erreur). Le thème suit celui du système.
 */
const commun = { 'border-opacity': 1, 'medium-emphasis-opacity': 0.68 };

export default createVuetify({
    icons: {
        // Lucide au trait (charte Graphite) ; les vues gardent les noms mdi-….
        defaultSet: 'lucide',
        aliases,
        sets: { lucide },
    },
    theme: {
        defaultTheme: 'system',
        themes: {
            light: {
                dark: false,
                colors: {
                    background: '#F7F7F8',
                    surface: '#FFFFFF',
                    'surface-variant': '#EFEFF1',
                    'on-surface-variant': '#52525B',
                    'on-background': '#18181B',
                    'on-surface': '#18181B',
                    primary: '#18181B',
                    'on-primary': '#FFFFFF',
                    secondary: '#52525B',
                    'on-secondary': '#FFFFFF',
                    success: '#2F7D4F',
                    warning: '#B26B00',
                    error: '#C0392B',
                    info: '#52525B',
                },
                variables: { ...commun, 'border-color': '#18181B', 'border-opacity': 0.12 },
            },
            dark: {
                dark: true,
                colors: {
                    background: '#0E0E10',
                    surface: '#161618',
                    'surface-variant': '#1C1C1F',
                    'on-surface-variant': '#A1A1AA',
                    'on-background': '#ECECEE',
                    'on-surface': '#ECECEE',
                    primary: '#ECECEE',
                    'on-primary': '#111113',
                    secondary: '#A1A1AA',
                    'on-secondary': '#111113',
                    success: '#4CAF7A',
                    warning: '#D9A03F',
                    error: '#E5685C',
                    info: '#A1A1AA',
                },
                variables: { ...commun, 'border-color': '#FFFFFF', 'border-opacity': 0.08 },
            },
        },
    },
    defaults: {
        VCard: { elevation: 0, rounded: 'lg' },
        VBtn: { rounded: 'lg', elevation: 0, style: 'text-transform: none; letter-spacing: 0;' },
        VTextField: { variant: 'outlined', density: 'comfortable' },
        VSelect: { variant: 'outlined', density: 'comfortable' },
        VChip: { rounded: 'lg' },
        VAlert: { rounded: 'lg' },
        VDialog: { scrim: '#000000' },
        VDataTable: { hover: true },
        VDataTableServer: { hover: true },
    },
})
