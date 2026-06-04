export const masterTemplate = `<!DOCTYPE html>
<html lang="fr" class="scroll-smooth">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{{name}} - {{location}}</title>
  
  <!-- Font Awesome -->
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
  
  <!-- Google Fonts Link -->
  {{font_links}}
  
  <!-- Tailwind CSS CDN -->
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      theme: {
        extend: {
          fontFamily: {
            sans: ['{{font_sans}}', 'sans-serif'],
            heading: ['{{font_heading}}', 'sans-serif'],
          },
          colors: {
            primary: {
              50: '{{color_50}}',
              100: '{{color_100}}',
              500: '{{color_500}}',
              600: '{{color_600}}',
              700: '{{color_700}}',
              900: '{{color_900}}',
            },
            accent: {
              500: '{{accent_500}}',
              600: '{{accent_600}}',
            }
          }
        }
      }
    }
  </script>
  
  <style>
    .reveal { opacity: 0; transform: translateY(30px); transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1); }
    .reveal.visible { opacity: 1; transform: translateY(0); }
    .reveal-left { opacity: 0; transform: translateX(-40px); transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1); }
    .reveal-left.visible { opacity: 1; transform: translateX(0); }
    .reveal-right { opacity: 0; transform: translateX(40px); transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1); }
    .reveal-right.visible { opacity: 1; transform: translateX(0); }
    .reveal-scale { opacity: 0; transform: scale(0.92); transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1); }
    .reveal-scale.visible { opacity: 1; transform: scale(1); }
    
    /* Additional Custom CSS overrides */
    {{custom_css}}
  </style>
</head>
<body class="{{body_bg_class}} {{body_text_class}} font-sans antialiased overflow-x-hidden">

  <!-- Header / Navigation -->
  <header class="fixed top-0 left-0 right-0 z-50 backdrop-blur-md {{header_bg_class}} border-b {{header_border_class}} py-4 px-6 flex justify-between items-center transition-all duration-300">
    <div class="flex items-center space-x-3">
      {{logo_svg}}
      <span class="font-heading font-extrabold text-xl tracking-tight text-white">{{name}}</span>
    </div>
    <nav class="hidden md:flex space-x-8 text-sm font-medium {{nav_link_class}}">
      <a href="#problem" class="hover:text-primary-500 transition">Problème</a>
      <a href="#solution" class="hover:text-primary-500 transition">Solution</a>
      <a href="#offre" class="hover:text-primary-500 transition">Notre Offre</a>
      <a href="#testimonials" class="hover:text-primary-500 transition">Avis</a>
    </nav>
    <a href="{{whatsapp_url}}" target="_blank" class="bg-primary-600 hover:bg-primary-700 text-white px-5 py-2 {{button_rounded_class}} text-sm font-semibold transition flex items-center gap-2 shadow-lg shadow-primary-600/20">
      <i class="fa-brands fa-whatsapp"></i> WhatsApp
    </a>
  </header>

  <!-- Hero Section -->
  {{hero_section_html}}

  <!-- Problem Section -->
  <section id="problem" class="py-24 px-6 max-w-6xl mx-auto border-t {{section_border_class}}">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
      <div class="reveal-left">
        <h2 class="font-heading text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-6">
          Le Problème
        </h2>
        <p class="text-lg {{text_muted_class}} leading-relaxed mb-6">
          {{problem_description}}
        </p>
        <div class="flex items-center gap-3 text-red-400 font-semibold">
          <i class="fa-solid fa-circle-exclamation text-xl"></i>
          <span>Une réalité complexe à laquelle notre solution s'attaque.</span>
        </div>
      </div>
      <div class="reveal-right">
        <div class="{{card_bg_class}} border {{card_border_class}} {{card_rounded_class}} p-8 relative overflow-hidden backdrop-blur-sm">
          <div class="absolute top-0 right-0 w-48 h-48 bg-red-500/10 rounded-full blur-3xl"></div>
          <div class="space-y-6">
            <div class="flex items-start gap-4">
              <span class="w-8 h-8 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center shrink-0">1</span>
              <div>
                <h4 class="font-bold text-white text-lg">Perte de temps</h4>
                <p class="text-sm {{text_muted_class}}">{{problem_point_1}}</p>
              </div>
            </div>
            <div class="flex items-start gap-4">
              <span class="w-8 h-8 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center shrink-0">2</span>
              <div>
                <h4 class="font-bold text-white text-lg">Frais superflus</h4>
                <p class="text-sm {{text_muted_class}}">{{problem_point_2}}</p>
              </div>
            </div>
            <div class="flex items-start gap-4">
              <span class="w-8 h-8 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center shrink-0">3</span>
              <div>
                <h4 class="font-bold text-white text-lg">Absence d'alternative</h4>
                <p class="text-sm {{text_muted_class}}">{{problem_point_3}}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Solution Section -->
  <section id="solution" class="py-24 px-6 {{alt_bg_class}} border-t {{section_border_class}}">
    <div class="max-w-6xl mx-auto">
      <div class="text-center max-w-3xl mx-auto mb-16 reveal">
        <h2 class="font-heading text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-6">
          Notre Solution
        </h2>
        <p class="text-lg {{text_muted_class}} leading-relaxed">
          {{solution_description}}
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <!-- Benefit 1 -->
        <div class="{{card_bg_class}} border {{card_border_class}} {{card_rounded_class}} p-8 hover:border-primary-500/30 transition reveal-scale">
          <div class="w-12 h-12 rounded-xl bg-primary-500/10 text-primary-500 flex items-center justify-center text-2xl mb-6">
            <i class="{{benefit_1_icon}}"></i>
          </div>
          <h3 class="font-bold text-xl text-white mb-3">{{benefit_1_title}}</h3>
          <p class="{{text_muted_class}} text-sm leading-relaxed">{{benefit_1_desc}}</p>
        </div>

        <!-- Benefit 2 -->
        <div class="{{card_bg_class}} border {{card_border_class}} {{card_rounded_class}} p-8 hover:border-primary-500/30 transition reveal-scale" style="transition-delay: 0.1s">
          <div class="w-12 h-12 rounded-xl bg-primary-500/10 text-primary-500 flex items-center justify-center text-2xl mb-6">
            <i class="{{benefit_2_icon}}"></i>
          </div>
          <h3 class="font-bold text-xl text-white mb-3">{{benefit_2_title}}</h3>
          <p class="{{text_muted_class}} text-sm leading-relaxed">{{benefit_2_desc}}</p>
        </div>

        <!-- Benefit 3 -->
        <div class="{{card_bg_class}} border {{card_border_class}} {{card_rounded_class}} p-8 hover:border-primary-500/30 transition reveal-scale" style="transition-delay: 0.2s">
          <div class="w-12 h-12 rounded-xl bg-primary-500/10 text-primary-500 flex items-center justify-center text-2xl mb-6">
            <i class="{{benefit_3_icon}}"></i>
          </div>
          <h3 class="font-bold text-xl text-white mb-3">{{benefit_3_title}}</h3>
          <p class="{{text_muted_class}} text-sm leading-relaxed">{{benefit_3_desc}}</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Offer Details Section -->
  <section id="offre" class="py-24 px-6 max-w-6xl mx-auto border-t {{section_border_class}}">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
      <div class="reveal-left">
        <h2 class="font-heading text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-6">
          Notre Offre Unique
        </h2>
        <p class="text-lg {{text_muted_class}} leading-relaxed mb-8">
          {{offer_description}}
        </p>
        <ul class="space-y-4">
          <li class="flex items-center gap-3">
            <i class="fa-solid fa-circle-check text-green-400 text-lg"></i>
            <span class="text-slate-200">{{offer_bullet_1}}</span>
          </li>
          <li class="flex items-center gap-3">
            <i class="fa-solid fa-circle-check text-green-400 text-lg"></i>
            <span class="text-slate-200">{{offer_bullet_2}}</span>
          </li>
          <li class="flex items-center gap-3">
            <i class="fa-solid fa-circle-check text-green-400 text-lg"></i>
            <span class="text-slate-200">{{offer_bullet_3}}</span>
          </li>
        </ul>
      </div>
      <div class="reveal-right">
        <div class="relative {{card_rounded_class}} overflow-hidden shadow-2xl">
          <img src="{{gallery_image_1}}" alt="Offer presentation" class="w-full h-80 object-cover" />
          <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
        </div>
      </div>
    </div>
  </section>

  <!-- Gallery Section -->
  <section class="py-24 px-6 {{alt_bg_class}} border-t {{section_border_class}}">
    <div class="max-w-6xl mx-auto">
      <div class="text-center max-w-3xl mx-auto mb-16 reveal">
        <h2 class="font-heading text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-6">
          Aperçu de notre univers
        </h2>
        <p class="text-lg {{text_muted_class}}">Découvrez comment notre solution se matérialise pour transformer votre quotidien.</p>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div class="overflow-hidden {{card_rounded_class}} reveal-scale">
          <img src="{{gallery_image_1}}" alt="Gallery 1" class="w-full h-64 object-cover hover:scale-105 transition duration-500" />
        </div>
        <div class="overflow-hidden {{card_rounded_class}} reveal-scale" style="transition-delay: 0.1s">
          <img src="{{gallery_image_2}}" alt="Gallery 2" class="w-full h-64 object-cover hover:scale-105 transition duration-500" />
        </div>
        <div class="overflow-hidden {{card_rounded_class}} reveal-scale" style="transition-delay: 0.2s">
          <img src="{{gallery_image_3}}" alt="Gallery 3" class="w-full h-64 object-cover hover:scale-105 transition duration-500" />
        </div>
      </div>
    </div>
  </section>

  <!-- Why Choose Us / Trust Section -->
  <section class="py-24 px-6 max-w-6xl mx-auto border-t {{section_border_class}}">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
      <div class="reveal-left">
        <div class="bg-gradient-to-br from-primary-600/10 to-transparent border {{card_border_class}} {{card_rounded_class}} p-8">
          <h3 class="font-heading text-2xl font-bold text-white mb-6">Pourquoi nous faire confiance ?</h3>
          <div class="space-y-6">
            <div class="flex items-start gap-4">
              <i class="{{trust_point_1_icon}} text-primary-500 text-2xl shrink-0 mt-1"></i>
              <div>
                <h4 class="font-bold text-white">{{trust_point_1_title}}</h4>
                <p class="text-sm {{text_muted_class}} mt-1">{{trust_point_1_desc}}</p>
              </div>
            </div>
            <div class="flex items-start gap-4">
              <i class="{{trust_point_2_icon}} text-primary-500 text-2xl shrink-0 mt-1"></i>
              <div>
                <h4 class="font-bold text-white">{{trust_point_2_title}}</h4>
                <p class="text-sm {{text_muted_class}} mt-1">{{trust_point_2_desc}}</p>
              </div>
            </div>
            <div class="flex items-start gap-4">
              <i class="{{trust_point_3_icon}} text-primary-500 text-2xl shrink-0 mt-1"></i>
              <div>
                <h4 class="font-bold text-white">{{trust_point_3_title}}</h4>
                <p class="text-sm {{text_muted_class}} mt-1">{{trust_point_3_desc}}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="reveal-right">
        <h2 class="font-heading text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-6">
          Une réponse locale à {{location}}
        </h2>
        <p class="text-lg {{text_muted_class}} leading-relaxed mb-6">
          Nous croyons en la proximité et le service de proximité. En proposant cette offre à {{location}}, nous répondons directement aux besoins de la communauté locale avec pertinence et efficacité.
        </p>
        <div class="flex items-center gap-4 border-t {{section_border_class}} pt-6">
          <div class="w-12 h-12 rounded-full bg-primary-500/20 text-primary-500 flex items-center justify-center text-xl">
            <i class="fa-solid fa-location-dot"></i>
          </div>
          <div>
            <h4 class="font-bold text-white">Service de Proximité</h4>
            <p class="text-sm {{text_muted_class}}">Intervention rapide partout à {{location}}.</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- How It Works Section -->
  <section class="py-24 px-6 {{alt_bg_class}} border-t {{section_border_class}}">
    <div class="max-w-6xl mx-auto">
      <div class="text-center max-w-3xl mx-auto mb-16 reveal">
        <h2 class="font-heading text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-6">
          Comment ça marche ?
        </h2>
        <p class="text-lg {{text_muted_class}}">En quelques étapes simples, démarrez l'aventure en toute sérénité.</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-12">
        <!-- Step 1 -->
        <div class="text-center reveal-scale">
          <div class="w-16 h-16 rounded-full {{card_bg_class}} border-2 border-primary-500/30 text-white font-extrabold text-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-primary-500/10">
            1
          </div>
          <h3 class="font-bold text-xl text-white mb-3">{{step_1_title}}</h3>
          <p class="{{text_muted_class}} text-sm leading-relaxed max-w-xs mx-auto">{{step_1_desc}}</p>
        </div>

        <!-- Step 2 -->
        <div class="text-center reveal-scale" style="transition-delay: 0.1s">
          <div class="w-16 h-16 rounded-full {{card_bg_class}} border-2 border-primary-500/30 text-white font-extrabold text-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-primary-500/10">
            2
          </div>
          <h3 class="font-bold text-xl text-white mb-3">{{step_2_title}}</h3>
          <p class="{{text_muted_class}} text-sm leading-relaxed max-w-xs mx-auto">{{step_2_desc}}</p>
        </div>

        <!-- Step 3 -->
        <div class="text-center reveal-scale" style="transition-delay: 0.2s">
          <div class="w-16 h-16 rounded-full {{card_bg_class}} border-2 border-primary-500/30 text-white font-extrabold text-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-primary-500/10">
            3
          </div>
          <h3 class="font-bold text-xl text-white mb-3">{{step_3_title}}</h3>
          <p class="{{text_muted_class}} text-sm leading-relaxed max-w-xs mx-auto">{{step_3_desc}}</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Testimonials Section -->
  <section id="testimonials" class="py-24 px-6 max-w-6xl mx-auto border-t {{section_border_class}}">
    <div class="text-center max-w-3xl mx-auto mb-16 reveal">
      <h2 class="font-heading text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-6">
        Ce qu'en disent nos clients
      </h2>
      <p class="text-lg {{text_muted_class}}">Découvrez les retours d'expérience et témoignages de clients basés à {{location}}.</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
      <!-- Testimonial 1 -->
      <div class="{{card_bg_class}} border {{card_border_class}} {{card_rounded_class}} p-8 reveal-scale">
        <div class="flex items-center gap-1 text-amber-400 mb-4">
          <i class="fa-solid fa-star"></i>
          <i class="fa-solid fa-star"></i>
          <i class="fa-solid fa-star"></i>
          <i class="fa-solid fa-star"></i>
          <i class="fa-solid fa-star"></i>
        </div>
        <p class="{{body_text_class}} text-sm leading-relaxed italic mb-6">
          "{{testimonial_1_quote}}"
        </p>
        <div class="mt-4">
            <h4 class="font-bold text-white text-sm">{{testimonial_1_name}}</h4>
            <p class="{{text_muted_class}} text-xs">{{testimonial_1_role}}</p>
          </div>
      </div>

      <!-- Testimonial 2 -->
      <div class="{{card_bg_class}} border {{card_border_class}} {{card_rounded_class}} p-8 reveal-scale" style="transition-delay: 0.1s">
        <div class="flex items-center gap-1 text-amber-400 mb-4">
          <i class="fa-solid fa-star"></i>
          <i class="fa-solid fa-star"></i>
          <i class="fa-solid fa-star"></i>
          <i class="fa-solid fa-star"></i>
          <i class="fa-solid fa-star"></i>
        </div>
        <p class="{{body_text_class}} text-sm leading-relaxed italic mb-6">
          "{{testimonial_2_quote}}"
        </p>
        <div class="mt-4">
            <h4 class="font-bold text-white text-sm">{{testimonial_2_name}}</h4>
            <p class="{{text_muted_class}} text-xs">{{testimonial_2_role}}</p>
          </div>
      </div>

      <!-- Testimonial 3 -->
      <div class="{{card_bg_class}} border {{card_border_class}} {{card_rounded_class}} p-8 reveal-scale" style="transition-delay: 0.2s">
        <div class="flex items-center gap-1 text-amber-400 mb-4">
          <i class="fa-solid fa-star"></i>
          <i class="fa-solid fa-star"></i>
          <i class="fa-solid fa-star"></i>
          <i class="fa-solid fa-star"></i>
          <i class="fa-solid fa-star"></i>
        </div>
        <p class="{{body_text_class}} text-sm leading-relaxed italic mb-6">
          "{{testimonial_3_quote}}"
        </p>
        <div class="mt-4">
            <h4 class="font-bold text-white text-sm">{{testimonial_3_name}}</h4>
            <p class="{{text_muted_class}} text-xs">{{testimonial_3_role}}</p>
          </div>
      </div>
    </div>
  </section>

  <!-- Final CTA Section -->
  <section class="py-24 px-6 bg-gradient-to-t {{cta_gradient_class}} border-t {{section_border_class}} text-center relative overflow-hidden">
    <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary-500/10 rounded-full blur-3xl"></div>
    <div class="relative z-10 max-w-3xl mx-auto reveal">
      <h2 class="font-heading text-3xl md:text-6xl font-extrabold text-white tracking-tight mb-6">
        Prêt à démarrer ?
      </h2>
      <p class="text-lg md:text-xl {{text_muted_class}} mb-10 max-w-2xl mx-auto">
        Entrez en contact avec nous pour obtenir des réponses rapides et lancer votre projet.
      </p>
      <a href="{{whatsapp_url}}" target="_blank" class="inline-block bg-primary-600 hover:bg-primary-700 text-white px-10 py-5 {{button_rounded_class}} font-extrabold text-xl transition shadow-lg shadow-primary-600/30">
        <i class="fa-brands fa-whatsapp mr-2"></i> Lancer sur WhatsApp
      </a>
    </div>
  </section>

  <!-- Contact Section -->
  <section id="contact" class="py-24 px-6 border-t {{section_border_class}} max-w-6xl mx-auto reveal">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-12">
      <div>
        <h2 class="font-heading text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-6">Contactez-nous</h2>
        <p class="text-lg {{text_muted_class}} mb-8">Posez-nous vos questions directement par messagerie ou par email, notre équipe locale est à votre écoute.</p>
        <div class="space-y-4">
          <a href="{{whatsapp_url}}" target="_blank" class="flex items-center gap-4 text-slate-300 hover:text-green-400 transition">
            <i class="fa-brands fa-whatsapp text-2xl text-green-500 shrink-0"></i>
            <span>WhatsApp : +212 {{phone}}</span>
          </a>
          <div class="flex items-center gap-4 text-slate-300">
            <i class="fa-solid fa-envelope text-xl text-primary-500 shrink-0"></i>
            <span>{{email}}</span>
          </div>
          <div class="flex items-center gap-4 text-slate-300">
            <i class="fa-solid fa-location-dot text-xl text-primary-500 shrink-0"></i>
            <span>{{location}}, Maroc</span>
          </div>
        </div>
      </div>
      <div class="{{card_bg_class}} border {{card_border_class}} {{card_rounded_class}} p-8">
        <h3 class="text-xl font-bold text-white mb-6">Envoyez-nous un message</h3>
        <p class="{{text_muted_class}} text-sm mb-6">Une réponse personnalisée sous 24 heures pour concrétiser vos idées.</p>
        <a href="{{whatsapp_url}}" target="_blank" class="w-full bg-green-600 hover:bg-green-700 text-white py-4 {{button_rounded_class}} font-bold transition flex items-center justify-center gap-2 shadow-lg shadow-green-600/20">
          <i class="fa-brands fa-whatsapp"></i> Démarrer sur WhatsApp
        </a>
      </div>
    </div>
  </section>

  <!-- Footer -->
  <footer class="bg-slate-950 border-t {{section_border_class}} pt-16 pb-8 reveal">
    <div class="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
      <div>
        <div class="flex items-center space-x-3 mb-4">
          {{logo_svg}}
          <span class="font-heading font-extrabold text-xl tracking-tight text-white">{{name}}</span>
        </div>
        <p class="text-sm {{text_muted_class}} leading-relaxed">
          Propulsé par la Station Entrepreneur. Votre site vitrine localisé à {{location}}.
        </p>
      </div>
      <div>
        <h4 class="font-bold text-white mb-4">Navigation</h4>
        <ul class="space-y-2 text-sm {{text_muted_class}}">
          <li><a href="#problem" class="hover:text-white transition">Problème</a></li>
          <li><a href="#solution" class="hover:text-white transition">Solution</a></li>
          <li><a href="#offre" class="hover:text-white transition">Notre Offre</a></li>
          <li><a href="#testimonials" class="hover:text-white transition">Avis</a></li>
        </ul>
      </div>
      <div>
        <h4 class="font-bold text-white mb-4">Contact</h4>
        <ul class="space-y-2 text-sm {{text_muted_class}}">
          <li>📍 {{location}}</li>
          <li>📞 +212 {{phone}}</li>
          <li>✉️ {{email}}</li>
        </ul>
      </div>
      <div>
        <h4 class="font-bold text-white mb-4">Suivez-nous</h4>
        <div class="flex space-x-4">
          <a href="{{whatsapp_url}}" target="_blank" class="w-10 h-10 rounded-full bg-white/5 hover:bg-green-500/20 hover:text-green-500 transition flex items-center justify-center text-lg text-slate-400">
            <i class="fa-brands fa-whatsapp"></i>
          </a>
          <a href="#" class="w-10 h-10 rounded-full bg-white/5 hover:bg-primary-500/20 hover:text-primary-500 transition flex items-center justify-center text-lg text-slate-400">
            <i class="fa-brands fa-instagram"></i>
          </a>
          <a href="#" class="w-10 h-10 rounded-full bg-white/5 hover:bg-blue-500/20 hover:text-blue-500 transition flex items-center justify-center text-lg text-slate-400">
            <i class="fa-brands fa-facebook"></i>
          </a>
        </div>
      </div>
    </div>
    <div class="border-t {{section_border_class}} pt-8 text-center text-xs {{text_muted_class}}">
      <p>© ${new Date().getFullYear()} {{name}} — Tous droits réservés.</p>
      <p class="mt-2 text-[10px] opacity-40">Images par Unsplash, Pixabay & Freepik. Icônes par Font Awesome & Flat Icon.</p>
    </div>
  </footer>

  <!-- Animation Script -->
  <script>
    document.addEventListener('DOMContentLoaded', function() {
      // Intersection Observer for animations
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      }, { threshold: 0.12 });

      document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach(el => observer.observe(el));

      // Header background transition on scroll
      const header = document.querySelector('header');
      window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
          header.classList.add('{{header_scroll_bg_class}}', 'border-white/10');
          header.classList.remove('{{header_bg_class}}', 'border-white/5');
        } else {
          header.classList.add('{{header_bg_class}}', 'border-white/5');
          header.classList.remove('{{header_scroll_bg_class}}', 'border-white/10');
        }
      });
    });
  </script>
</body>
</html>`;
