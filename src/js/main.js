/**
 * ================================================================
 * HummingX BI — JavaScript principal (orquestador)
 * Importa cada módulo (una responsabilidad por archivo) y los
 * inicializa. Cada módulo revisa si su sección existe en la página.
 * ================================================================
 */
import { BlockersModule } from './modules/blockers.js';
import { TestimonialsCarouselModule } from './modules/carousel.js';
import { CasesModule } from './modules/cases.js';
import { FaqModule } from './modules/faq.js';
import { ContactFormModule } from './modules/form.js';
import { HeroModule } from './modules/hero.js';
import { MethodModule } from './modules/method.js';
import { NavbarModule } from './modules/navbar.js';
import { PartnersModule } from './modules/partners.js';
import { ProblemModule } from './modules/problem.js';
import { ProgressBarModule } from './modules/progressBar.js';
import { ServicesModule } from './modules/services.js';
import { SmoothScrollModule } from './modules/smoothScroll.js';
import { TrustModule } from './modules/trust.js';
import { WhatsappFloatModule } from './modules/whatsappFloat.js';

const MODULES = [
  // Base de la página
  SmoothScrollModule,
  ProgressBarModule,
  NavbarModule,
  WhatsappFloatModule,
  // Secciones, en orden de aparición (importa para los pins de ScrollTrigger)
  HeroModule,
  ProblemModule,
  BlockersModule,
  ServicesModule,
  TrustModule,
  CasesModule,
  MethodModule,
  TestimonialsCarouselModule,
  PartnersModule,
  FaqModule,
  ContactFormModule,
];

MODULES.forEach((module) => module.init());
