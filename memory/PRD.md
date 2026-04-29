# PRD — Craftiapps Landing Page

## Original problem statement
Créer une landing page complète en HTML/CSS/JS, fichier unique responsive, pour Craftiapps : freelance développeuse spécialisée dans les sites web et applications mobiles sur mesure pour restaurants. Positionnement : remplacer les plateformes comme Uber Eats / Deliveroo par une solution propriétaire sans commissions tierces, ton professionnel accessible, orienté résultats. Contact : Mourad Amami, contact@craftiapps.fr, WhatsApp 0780885479. SEO à maximiser.

## Architecture decisions
- Landing page autonome livrée dans `/app/frontend/public/craftiapps.html` avec CSS et JS intégrés.
- L'app React existante redirige simplement la racine vers le fichier HTML autonome pour rendre la page visible sur l'URL principale.
- Aucune dépendance ajoutée ; seules les Google Fonts demandées sont chargées.
- SEO inclus : balises title/meta/canonical/OG/Twitter, données structurées JSON-LD ProfessionalService et FAQPage, contenu sémantique.

## Implemented
- Sections complètes dans l'ordre demandé : Hero, Problèmes, Solution, Offres, Processus, Témoignages, FAQ, CTA final/formulaire, Footer.
- Design chaud restaurant avec bordeaux/deep orange, fond blanc cassé, mockup mobile stylisé, animations fade-in au scroll.
- Interactions : menu mobile, FAQ accordéon, CTA vers formulaire, sélection d'offre depuis les cards pricing, formulaire avec feedback et mailto prérempli.
- Responsive desktop/mobile vérifié sans débordement horizontal.

## Prioritized backlog
### P0
- Aucun bug bloquant identifié après validation frontend.

### P1
- Ajouter une image sociale dédiée `og:image` / `twitter:image` si un visuel de marque est fourni.
- Brancher le formulaire à un service d'envoi réel si souhaité.

### P2
- Ajouter des variations A/B de l'accroche et du CTA.
- Ajouter une section portfolio/cas client réels lorsque disponibles.
