export interface TemplatePreset {
  font_links: string;
  font_sans: string;
  font_heading: string;
  color_50: string;
  color_100: string;
  color_505: string; // fallback in prompt/merger or just standard tailwind colors
  color_500: string;
  color_600: string;
  color_700: string;
  color_900: string;
  accent_500: string;
  accent_600: string;
  body_bg_class: string;
  body_text_class: string;
  header_bg_class: string;
  header_scroll_bg_class: string;
  header_border_class: string;
  nav_link_class: string;
  section_border_class: string;
  card_bg_class: string;
  card_border_class: string;
  card_rounded_class: string;
  button_rounded_class: string;
  text_muted_class: string;
  alt_bg_class: string;
  cta_gradient_class: string;
  custom_css: string;
  hero_section_html: string;
}

// Custom Hero Layout helper templates
const getCenteredHero = (overlayClass: string) => `
  <!-- Centered Hero -->
  <section class="relative min-h-screen flex items-center justify-center text-center px-6 overflow-hidden">
    <img src="{{hero_image_url}}" alt="Hero background" class="absolute inset-0 w-full h-full object-cover select-none pointer-events-none" />
    <div class="absolute inset-0 ${overlayClass}"></div>
    <div class="relative z-10 max-w-4xl mx-auto pt-20">
      <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-xs text-primary-100 mb-6 backdrop-blur-sm reveal">
        <span class="w-2 h-2 rounded-full bg-primary-500 animate-pulse"></span>
        Nouveau à {{location}}
      </div>
      <h1 class="font-heading text-4xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-tight reveal">
        {{hero_title}}
      </h1>
      <p class="text-lg md:text-xl text-slate-200 mb-10 max-w-2xl mx-auto leading-relaxed reveal" style="transition-delay: 0.1s">
        {{hero_subtitle}}
      </p>
      <div class="flex flex-col sm:flex-row justify-center gap-4 reveal" style="transition-delay: 0.2s">
        <a href="{{whatsapp_url}}" target="_blank" class="bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 {{button_rounded_class}} font-bold text-lg transition shadow-lg shadow-primary-600/30 flex items-center justify-center gap-2">
          <i class="fa-brands fa-whatsapp"></i> WhatsApp
        </a>
        <a href="#offre" class="border border-white/10 bg-white/5 hover:bg-white/10 text-white px-8 py-4 {{button_rounded_class}} font-bold text-lg transition backdrop-blur-sm">
          Découvrir l'offre
        </a>
      </div>
    </div>
  </section>
`;

const getSplitHero = (overlayClass: string) => `
  <!-- Split Hero -->
  <section class="relative min-h-screen flex items-center px-6 pt-24 overflow-hidden">
    <div class="absolute inset-0 bg-slate-950">
      <img src="{{hero_image_url}}" alt="Hero background" class="w-full h-full object-cover opacity-35" />
      <div class="absolute inset-0 ${overlayClass}"></div>
    </div>
    <div class="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
      <div class="text-left">
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-xs text-primary-100 mb-6 backdrop-blur-sm reveal">
          <span class="w-2 h-2 rounded-full bg-primary-500 animate-pulse"></span>
          Disponible à {{location}}
        </div>
        <h1 class="font-heading text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight reveal">
          {{hero_title}}
        </h1>
        <p class="text-lg text-slate-300 mb-10 leading-relaxed reveal" style="transition-delay: 0.1s">
          {{hero_subtitle}}
        </p>
        <div class="flex flex-col sm:flex-row gap-4 reveal" style="transition-delay: 0.2s">
          <a href="{{whatsapp_url}}" target="_blank" class="bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 {{button_rounded_class}} font-bold text-lg transition shadow-lg shadow-primary-600/30 flex items-center justify-center gap-2">
            <i class="fa-brands fa-whatsapp"></i> Écrire sur WhatsApp
          </a>
          <a href="#offre" class="border border-white/10 bg-white/5 hover:bg-white/10 text-white px-8 py-4 {{button_rounded_class}} font-bold text-lg transition backdrop-blur-sm text-center">
            Notre offre
          </a>
        </div>
      </div>
      <div class="reveal-scale hidden lg:block">
        <div class="relative p-2 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm">
          <img src="{{hero_image_url}}" alt="Hero screenshot" class="rounded-2xl w-full h-[450px] object-cover" />
        </div>
      </div>
    </div>
  </section>
`;

export const presets: Record<string, TemplatePreset> = {
  saas: {
    font_links: `<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;700;800&family=Outfit:wght@400;600;800&display=swap" rel="stylesheet">`,
    font_sans: 'DM Sans',
    font_heading: 'Outfit',
    color_50: '#eef2ff',
    color_100: '#e0e7ff',
    color_505: '#6366f1',
    color_500: '#6366f1',
    color_600: '#4f46e5',
    color_700: '#4338ca',
    color_900: '#312e81',
    accent_500: '#a855f7',
    accent_600: '#9333ea',
    body_bg_class: 'bg-slate-950',
    body_text_class: 'text-slate-100',
    header_bg_class: 'bg-slate-950/70',
    header_scroll_bg_class: 'bg-slate-950',
    header_border_class: 'border-white/5',
    nav_link_class: 'text-slate-300',
    section_border_class: 'border-white/5',
    card_bg_class: 'bg-slate-900/50',
    card_border_class: 'border-white/5',
    card_rounded_class: 'rounded-2xl',
    button_rounded_class: 'rounded-full',
    text_muted_class: 'text-slate-400',
    alt_bg_class: 'bg-slate-900/20',
    cta_gradient_class: 'bg-slate-900',
    custom_css: `
      .reveal { transition-delay: 0.05s; }
    `,
    hero_section_html: getCenteredHero('bg-slate-950/70')
  },
  service: {
    font_links: `<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;700;800&family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap" rel="stylesheet">`,
    font_sans: 'DM Sans',
    font_heading: 'Plus Jakarta Sans',
    color_50: '#f0fdf4',
    color_100: '#dcfce7',
    color_505: '#10b981',
    color_500: '#10b981',
    color_600: '#059669',
    color_700: '#047857',
    color_900: '#064e3b',
    accent_500: '#3b82f6',
    accent_600: '#2563eb',
    body_bg_class: 'bg-slate-950',
    body_text_class: 'text-slate-200',
    header_bg_class: 'bg-slate-950/80',
    header_scroll_bg_class: 'bg-slate-900',
    header_border_class: 'border-white/5',
    nav_link_class: 'text-slate-300',
    section_border_class: 'border-white/5',
    card_bg_class: 'bg-slate-900/60',
    card_border_class: 'border-white/10',
    card_rounded_class: 'rounded-xl',
    button_rounded_class: 'rounded-lg',
    text_muted_class: 'text-slate-400',
    alt_bg_class: 'bg-slate-900/30',
    cta_gradient_class: 'bg-slate-900',
    custom_css: ``,
    hero_section_html: getSplitHero('bg-slate-950/70')
  },
  food: {
    font_links: `<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;700&family=Playfair+Display:ital,wght@0,600;0,800;1,600&display=swap" rel="stylesheet">`,
    font_sans: 'DM Sans',
    font_heading: 'Playfair Display',
    color_50: '#fffbeb',
    color_100: '#fef3c7',
    color_505: '#f59e0b',
    color_500: '#f59e0b',
    color_600: '#d97706',
    color_700: '#b45309',
    color_900: '#78350f',
    accent_500: '#ef4444',
    accent_600: '#dc2626',
    body_bg_class: 'bg-zinc-950',
    body_text_class: 'text-zinc-200',
    header_bg_class: 'bg-zinc-950/80',
    header_scroll_bg_class: 'bg-zinc-900',
    header_border_class: 'border-zinc-800',
    nav_link_class: 'text-zinc-300',
    section_border_class: 'border-zinc-800',
    card_bg_class: 'bg-zinc-900',
    card_border_class: 'border-zinc-800',
    card_rounded_class: 'rounded-none',
    button_rounded_class: 'rounded-none',
    text_muted_class: 'text-slate-400',
    alt_bg_class: 'bg-zinc-900/40',
    cta_gradient_class: 'bg-zinc-900',
    custom_css: `
      .font-heading { font-style: italic; }
    `,
    hero_section_html: getCenteredHero('bg-zinc-950/70')
  },
  beauty: {
    font_links: `<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;700&family=Cormorant+Garamond:ital,wght@0,500;0,700;1,500&display=swap" rel="stylesheet">`,
    font_sans: 'DM Sans',
    font_heading: 'Cormorant Garamond',
    color_50: '#fff1f2',
    color_100: '#ffe4e6',
    color_505: '#f43f5e',
    color_500: '#f43f5e',
    color_600: '#e11d48',
    color_700: '#be123c',
    color_900: '#881337',
    accent_500: '#fb7185',
    accent_600: '#fda4af',
    body_bg_class: 'bg-stone-950',
    body_text_class: 'text-stone-200',
    header_bg_class: 'bg-stone-950/75',
    header_scroll_bg_class: 'bg-stone-900',
    header_border_class: 'border-stone-800',
    nav_link_class: 'text-stone-300',
    section_border_class: 'border-stone-900',
    card_bg_class: 'bg-stone-900/60',
    card_border_class: 'border-stone-800',
    card_rounded_class: 'rounded-3xl',
    button_rounded_class: 'rounded-full',
    text_muted_class: 'text-stone-400',
    alt_bg_class: 'bg-stone-900/30',
    cta_gradient_class: 'bg-stone-900',
    custom_css: `
      h1, h2, h3 { font-family: 'Cormorant Garamond', serif; font-weight: 500; }
    `,
    hero_section_html: getCenteredHero('bg-stone-950/70')
  },
  commerce: {
    font_links: `<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;700;800&family=Montserrat:wght@400;600;700;800&display=swap" rel="stylesheet">`,
    font_sans: 'DM Sans',
    font_heading: 'Montserrat',
    color_50: '#f8fafc',
    color_100: '#f1f5f9',
    color_505: '#0f172a',
    color_500: '#334155',
    color_600: '#1e293b',
    color_700: '#0f172a',
    color_900: '#020617',
    accent_500: '#f97316',
    accent_600: '#ea580c',
    body_bg_class: 'bg-slate-950',
    body_text_class: 'text-slate-300',
    header_bg_class: 'bg-slate-950/80',
    header_scroll_bg_class: 'bg-slate-900',
    header_border_class: 'border-slate-800',
    nav_link_class: 'text-slate-400',
    section_border_class: 'border-slate-900',
    card_bg_class: 'bg-slate-900/60',
    card_border_class: 'border-slate-800',
    card_rounded_class: 'rounded-none',
    button_rounded_class: 'rounded-none',
    text_muted_class: 'text-slate-400',
    alt_bg_class: 'bg-slate-900/40',
    cta_gradient_class: 'bg-slate-900',
    custom_css: ``,
    hero_section_html: getSplitHero('bg-slate-950/70')
  },
  agency: {
    font_links: `<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;700&family=Syne:wght@600;700;800&display=swap" rel="stylesheet">`,
    font_sans: 'DM Sans',
    font_heading: 'Syne',
    color_50: '#faf5ff',
    color_100: '#f3e8ff',
    color_505: '#d946ef',
    color_500: '#d946ef',
    color_600: '#c084fc',
    color_700: '#a855f7',
    color_900: '#581c87',
    accent_500: '#06b6d4',
    accent_600: '#0891b2',
    body_bg_class: 'bg-zinc-950',
    body_text_class: 'text-zinc-300',
    header_bg_class: 'bg-zinc-950/90',
    header_scroll_bg_class: 'bg-zinc-900',
    header_border_class: 'border-zinc-800',
    nav_link_class: 'text-zinc-400',
    section_border_class: 'border-zinc-800',
    card_bg_class: 'bg-zinc-900',
    card_border_class: 'border-zinc-700',
    card_rounded_class: 'rounded-3xl',
    button_rounded_class: 'rounded-xl',
    text_muted_class: 'text-zinc-400',
    alt_bg_class: 'bg-zinc-900/50',
    cta_gradient_class: 'bg-zinc-900',
    custom_css: `
      .font-heading { text-transform: uppercase; }
    `,
    hero_section_html: getCenteredHero('bg-zinc-950/70')
  },
  health: {
    font_links: `<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;700&family=Cabin:wght@600;700&display=swap" rel="stylesheet">`,
    font_sans: 'DM Sans',
    font_heading: 'Cabin',
    color_50: '#f0fdfa',
    color_100: '#ccfbf1',
    color_505: '#14b8a6',
    color_500: '#14b8a6',
    color_600: '#0d9488',
    color_700: '#0f766e',
    color_900: '#115e59',
    accent_500: '#06b6d4',
    accent_600: '#0891b2',
    body_bg_class: 'bg-slate-950',
    body_text_class: 'text-slate-200',
    header_bg_class: 'bg-slate-950/80',
    header_scroll_bg_class: 'bg-slate-900',
    header_border_class: 'border-white/5',
    nav_link_class: 'text-slate-300',
    section_border_class: 'border-white/5',
    card_bg_class: 'bg-slate-900/50',
    card_border_class: 'border-white/10',
    card_rounded_class: 'rounded-2xl',
    button_rounded_class: 'rounded-full',
    text_muted_class: 'text-slate-400',
    alt_bg_class: 'bg-slate-900/30',
    cta_gradient_class: 'bg-slate-900',
    custom_css: ``,
    hero_section_html: getSplitHero('bg-slate-950/70')
  },
  estate: {
    font_links: `<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;700&family=Cinzel:wght@600;750&display=swap" rel="stylesheet">`,
    font_sans: 'DM Sans',
    font_heading: 'Cinzel',
    color_50: '#fafaf9',
    color_100: '#f5f5f4',
    color_505: '#78716c',
    color_500: '#78716c',
    color_600: '#57534e',
    color_700: '#44403c',
    color_900: '#292524',
    accent_500: '#d97706',
    accent_600: '#b45309',
    body_bg_class: 'bg-stone-950',
    body_text_class: 'text-stone-300',
    header_bg_class: 'bg-stone-950/85',
    header_scroll_bg_class: 'bg-stone-900',
    header_border_class: 'border-stone-900',
    nav_link_class: 'text-stone-400',
    section_border_class: 'border-stone-900',
    card_bg_class: 'bg-stone-900/60',
    card_border_class: 'border-stone-800',
    card_rounded_class: 'rounded-xl',
    button_rounded_class: 'rounded-none',
    text_muted_class: 'text-slate-400',
    alt_bg_class: 'bg-stone-900/30',
    cta_gradient_class: 'bg-stone-900',
    custom_css: ``,
    hero_section_html: getCenteredHero('bg-stone-950/70')
  },
  education: {
    font_links: `<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;700;800&family=Outfit:wght@500;700;800&display=swap" rel="stylesheet">`,
    font_sans: 'DM Sans',
    font_heading: 'Outfit',
    color_50: '#f5f3ff',
    color_100: '#ede9fe',
    color_505: '#8b5cf6',
    color_500: '#8b5cf6',
    color_600: '#7c3aed',
    color_700: '#6d28d9',
    color_900: '#4c1d95',
    accent_500: '#ec4899',
    accent_600: '#db2777',
    body_bg_class: 'bg-slate-950',
    body_text_class: 'text-slate-200',
    header_bg_class: 'bg-slate-950/80',
    header_scroll_bg_class: 'bg-slate-900',
    header_border_class: 'border-white/5',
    nav_link_class: 'text-slate-300',
    section_border_class: 'border-white/5',
    card_bg_class: 'bg-slate-900/50',
    card_border_class: 'border-white/10',
    card_rounded_class: 'rounded-2xl',
    button_rounded_class: 'rounded-xl',
    text_muted_class: 'text-slate-400',
    alt_bg_class: 'bg-slate-900/30',
    cta_gradient_class: 'bg-slate-900',
    custom_css: ``,
    hero_section_html: getSplitHero('bg-slate-950/70')
  },
  auto: {
    font_links: `<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;700&family=Kanit:wght@600;800&display=swap" rel="stylesheet">`,
    font_sans: 'DM Sans',
    font_heading: 'Kanit',
    color_50: '#fef2f2',
    color_100: '#fee2e2',
    color_505: '#ef4444',
    color_500: '#ef4444',
    color_600: '#dc2626',
    color_700: '#b91c1c',
    color_900: '#7f1d1d',
    accent_500: '#f97316',
    accent_600: '#ea580c',
    body_bg_class: 'bg-zinc-950',
    body_text_class: 'text-zinc-200',
    header_bg_class: 'bg-zinc-950/80',
    header_scroll_bg_class: 'bg-zinc-900',
    header_border_class: 'border-zinc-800',
    nav_link_class: 'text-zinc-300',
    section_border_class: 'border-zinc-900',
    card_bg_class: 'bg-zinc-900/60',
    card_border_class: 'border-zinc-800',
    card_rounded_class: 'rounded-none',
    button_rounded_class: 'rounded-none',
    text_muted_class: 'text-zinc-400',
    alt_bg_class: 'bg-zinc-900/40',
    cta_gradient_class: 'bg-zinc-900',
    custom_css: ``,
    hero_section_html: getSplitHero('bg-zinc-950/70')
  }
};
