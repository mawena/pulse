/**
 * Jeu d'icônes Vuetify « lucide » — charte « Graphite » : icônes Lucide au
 * trait (1,75 px), couleur héritée (currentColor).
 *
 * Les vues gardent les noms Material Design (`mdi-refresh`, …) : la table
 * ci-dessous les traduit en composants Lucide. Les alias internes de Vuetify
 * (`$close`, `$checkboxOn`, …) pointent eux aussi vers des noms `mdi-…`
 * (objet `aliases` de `vuetify/iconsets/mdi`), couverts par la même table.
 *
 * N'importer que les icônes utilisées (imports nommés → tree-shaking).
 */
import { defineComponent, h } from 'vue';
import { aliases as aliasesMdi } from 'vuetify/iconsets/mdi';
import {
    ArrowBigUp,
    ArrowDown,
    ArrowLeft,
    ArrowLeftRight,
    ArrowRight,
    ArrowUp,
    ArrowUpDown,
    Calendar,
    Check,
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    ChevronsLeft,
    ChevronsRight,
    ChevronsUpDown,
    ChevronUp,
    Circle,
    CircleAlert,
    CircleCheck,
    CircleDot,
    CircleX,
    ClipboardClock,
    Clock,
    CloudUpload,
    Command,
    CornerDownLeft,
    Cpu,
    Crown,
    Database,
    Delete,
    Ellipsis,
    Eye,
    EyeOff,
    FileCode,
    Globe,
    HardDrive,
    Inbox,
    Infinity as InfinityIcon,
    Info,
    LayoutDashboard,
    LoaderCircle,
    Lock,
    LockKeyhole,
    LogOut,
    Mail,
    Maximize,
    MemoryStick,
    Menu,
    Minimize,
    Minus,
    OctagonX,
    Option,
    Palette,
    Paperclip,
    Pause,
    Pencil,
    Pipette,
    Play,
    Plus,
    RefreshCw,
    RotateCcw,
    RotateCcwKey,
    RotateCw,
    Search,
    Server,
    Settings,
    ShieldCheck,
    ShieldEllipsis,
    ShieldPlus,
    ShieldUser,
    Space,
    Square,
    SquareCheck,
    SquareMinus,
    Star,
    StarHalf,
    Trash2,
    UserPlus,
    Users,
    Volume,
    Volume1,
    Volume2,
    VolumeX,
    TriangleAlert,
    X,
} from 'lucide-vue-next';

/** Épaisseur du trait (charte Graphite). */
const EPAISSEUR = 1.75;

/** Icône de repli pour un nom absent de la table. */
const REPLI = Circle;

/** Correspondance nom Material Design → composant Lucide. */
export const correspondance = {
    // — Icônes de l'application —
    'mdi-account-group-outline': Users,
    'mdi-account-plus': UserPlus,
    'mdi-alert': TriangleAlert,
    'mdi-alert-circle': CircleAlert,
    'mdi-arrow-down-thin': ArrowDown,
    'mdi-arrow-up-thin': ArrowUp,
    'mdi-check-circle': CircleCheck,
    'mdi-check-circle-outline': CircleCheck,
    'mdi-chevron-down': ChevronDown,
    'mdi-chevron-left': ChevronLeft,
    'mdi-chevron-right': ChevronRight,
    'mdi-chip': Cpu,
    'mdi-clipboard-text-clock-outline': ClipboardClock,
    'mdi-clock-outline': Clock,
    'mdi-close-circle': CircleX,
    'mdi-close-octagon': OctagonX,
    'mdi-cog': Settings,
    'mdi-cog-outline': Settings,
    'mdi-database': Database,
    'mdi-delete': Trash2,
    'mdi-dots-horizontal': Ellipsis,
    'mdi-email-outline': Mail,
    'mdi-eye': Eye,
    'mdi-eye-off': EyeOff,
    'mdi-harddisk': HardDrive,
    'mdi-infinity': InfinityIcon,
    'mdi-language-php': FileCode,
    'mdi-lock-check-outline': ShieldCheck,
    'mdi-lock-outline': Lock,
    'mdi-lock-plus-outline': LockKeyhole,
    'mdi-lock-reset': RotateCcwKey,
    'mdi-logout': LogOut,
    'mdi-magnify': Search,
    'mdi-memory': MemoryStick,
    'mdi-pencil': Pencil,
    'mdi-refresh': RefreshCw,
    'mdi-reload': RotateCw,
    'mdi-restart': RotateCcw,
    'mdi-server-network': Server,
    'mdi-shield-account-outline': ShieldUser,
    'mdi-shield-crown-outline': Crown,
    'mdi-shield-lock-outline': ShieldEllipsis,
    'mdi-shield-plus-outline': ShieldPlus,
    'mdi-swap-horizontal': ArrowLeftRight,
    'mdi-swap-vertical-bold': ArrowUpDown,
    'mdi-tray-full': Inbox,
    'mdi-view-dashboard-outline': LayoutDashboard,
    'mdi-web': Globe,

    // — Alias internes de Vuetify (vuetify/iconsets/mdi) —
    'mdi-chevron-up': ChevronUp,
    'mdi-check': Check,
    'mdi-close': X,
    'mdi-information': Info,
    'mdi-checkbox-marked': SquareCheck,
    'mdi-checkbox-blank-outline': Square,
    'mdi-minus-box': SquareMinus,
    'mdi-circle': Circle,
    'mdi-arrow-up': ArrowUp,
    'mdi-arrow-down': ArrowDown,
    'mdi-arrow-left': ArrowLeft,
    'mdi-arrow-right': ArrowRight,
    'mdi-menu': Menu,
    'mdi-menu-down': ChevronDown,
    'mdi-menu-right': ChevronRight,
    'mdi-radiobox-marked': CircleDot,
    'mdi-radiobox-blank': Circle,
    'mdi-star-outline': Star,
    'mdi-star': Star,
    'mdi-star-half-full': StarHalf,
    'mdi-cached': LoaderCircle,
    'mdi-page-first': ChevronsLeft,
    'mdi-page-last': ChevronsRight,
    'mdi-unfold-more-horizontal': ChevronsUpDown,
    'mdi-paperclip': Paperclip,
    'mdi-plus': Plus,
    'mdi-minus': Minus,
    'mdi-calendar': Calendar,
    'mdi-eyedropper': Pipette,
    'mdi-cloud-upload': CloudUpload,
    'mdi-palette': Palette,
    'mdi-apple-keyboard-command': Command,
    'mdi-apple-keyboard-control': ChevronUp,
    'mdi-keyboard-space': Space,
    'mdi-apple-keyboard-shift': ArrowBigUp,
    'mdi-apple-keyboard-option': Option,
    'mdi-keyboard-return': CornerDownLeft,
    'mdi-backspace': Delete,
    'mdi-play': Play,
    'mdi-pause': Pause,
    'mdi-fullscreen': Maximize,
    'mdi-fullscreen-exit': Minimize,
    'mdi-volume-high': Volume2,
    'mdi-volume-medium': Volume1,
    'mdi-volume-low': Volume,
    'mdi-volume-variant-off': VolumeX,
};

/** Alias Vuetify inchangés : ils mènent à des noms `mdi-…` de la table. */
export const aliases = { ...aliasesMdi };

const dejaSignales = new Set();

/** Composant du jeu d'icônes : contrat Vuetify (props `icon`, `tag`). */
const LucideIcon = defineComponent({
    name: 'LucideIcon',
    props: {
        icon: { type: [String, Object, Function], default: undefined },
        tag: { type: [String, Object, Function], default: 'i' },
    },
    setup(props) {
        return () => {
            let composant = typeof props.icon === 'string' ? correspondance[props.icon] : props.icon;
            if (!composant) {
                if (import.meta.env.DEV && !dejaSignales.has(props.icon)) {
                    dejaSignales.add(props.icon);
                    console.warn(`[lucide] Icône sans équivalent Lucide : « ${props.icon} » (repli : Circle).`);
                }
                composant = REPLI;
            }
            return h(props.tag, null, [
                h(composant, { size: '100%', strokeWidth: EPAISSEUR, 'aria-hidden': 'true' }),
            ]);
        };
    },
});

export const lucide = { component: LucideIcon };
