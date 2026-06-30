import { useState, useEffect } from 'react';
import {
  Heart,
  Sparkles,
  Users,
  Calendar,
  Gift,
  Star,
  ChevronDown,
  Mail,
  Phone,
  MapPin,
  Globe,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  HandHeart,
  Trophy,
  Music,
  Plane,
  Dumbbell,
  UtensilsCrossed,
  Palette,
  Quote,
  Menu,
  X,
  Send,
  Clock,
  Target,
  Eye,
  HandshakeIcon,
  Shield,
  Award,
  type LucideProps,
} from 'lucide-react';

/* ───────────────────────────── PHOTOS (Pexels) ───────────────────────────── */
const PHOTOS = {
  community: 'https://images.pexels.com/photos/34412342/pexels-photo-34412342.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  smiling: 'https://images.pexels.com/photos/7221514/pexels-photo-7221514.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  food: 'https://images.pexels.com/photos/34104575/pexels-photo-34104575.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  dinner: 'https://images.pexels.com/photos/20488729/pexels-photo-20488729.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  entrepreneur: 'https://images.pexels.com/photos/8271815/pexels-photo-8271815.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  artisan: 'https://images.pexels.com/photos/5760814/pexels-photo-5760814.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  volunteers: 'https://images.pexels.com/photos/6646882/pexels-photo-6646882.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  donation: 'https://images.pexels.com/photos/6646926/pexels-photo-6646926.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
};

/* ───────────────────────────── CUSTOM SOCIAL ICONS ───────────────────────────── */
const Facebook = (props: LucideProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const Instagram = (props: LucideProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

/* ═══════════════════════════════════════════════════════════════════════════
   REUSABLE COMPONENTS
   ═══════════════════════════════════════════════════════════════════════════ */

function SectionWrapper({ id, className = '', children }: { id: string; className?: string; children: React.ReactNode }) {
  return (
    <section id={id} className={`py-24 md:py-32 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </section>
  );
}

function Eyebrow({ children, color = 'primary' }: { children: React.ReactNode; color?: 'primary' | 'accent' }) {
  const colors = {
    primary: 'bg-primary-50 text-primary-700 ring-1 ring-primary-100',
    accent: 'bg-accent-50 text-accent-700 ring-1 ring-accent-100',
  };
  return (
    <span className={`pill ${colors[color]} mb-5`}>
      <Sparkles className="w-3.5 h-3.5" />
      {children}
    </span>
  );
}

function SectionHeader({ eyebrow, eyebrowColor = 'primary', title, subtitle, center = true }: {
  eyebrow?: string;
  eyebrowColor?: 'primary' | 'accent';
  title: string | React.ReactNode;
  subtitle?: string;
  center?: boolean;
}) {
  return (
    <div className={`mb-16 ${center ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'}`}>
      {eyebrow && (
        <div className={`${center ? 'flex justify-center' : ''} mb-5`}>
          <div className="w-7 h-[3px] rounded-full bg-gradient-to-r from-primary-500 to-accent-500" />
        </div>
      )}
      {eyebrow && <Eyebrow color={eyebrowColor}>{eyebrow}</Eyebrow>}
      <h2 className="font-display text-3xl md:text-4xl lg:text-[2.75rem] font-semibold text-gray-900 mb-5 leading-[1.15] tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="text-lg text-gray-600 leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}

function Card({ children, className = '', hover = true }: { children: React.ReactNode; className?: string; hover?: boolean }) {
  return (
    <div className={`bg-white rounded-2xl p-6 md:p-8 shadow-[0_1px_3px_rgba(0,0,0,0.04)] border border-gray-100 ${hover ? 'card-hover' : ''} ${className}`}>
      {children}
    </div>
  );
}

function IconBox({ icon: Icon, color = 'primary', size = 'md' }: { icon: React.ElementType; color?: string; size?: 'sm' | 'md' | 'lg' }) {
  const sizes = { sm: 'w-10 h-10', md: 'w-12 h-12', lg: 'w-16 h-16' };
  const iconSizes = { sm: 'w-5 h-5', md: 'w-6 h-6', lg: 'w-8 h-8' };
  const colors: Record<string, string> = {
    primary: 'bg-gradient-to-br from-primary-50 to-primary-100 text-primary-600 ring-1 ring-primary-100/50',
    accent: 'bg-gradient-to-br from-accent-50 to-accent-100 text-accent-600 ring-1 ring-accent-100/50',
    mixed: 'bg-gradient-to-br from-primary-50 via-white to-accent-50 text-primary-600 ring-1 ring-gray-100',
  };
  return (
    <div className={`${sizes[size]} rounded-xl flex items-center justify-center ${colors[color]} shrink-0`}>
      <Icon className={iconSizes[size]} strokeWidth={1.75} />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   NAVBAR
   ═══════════════════════════════════════════════════════════════════════════ */

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Mission', href: '#mission' },
    { label: 'Actions', href: '#actions' },
    { label: 'Événements', href: '#evenements' },
    { label: 'Impact', href: '#impact' },
    { label: 'Galerie', href: '#galerie' },
    { label: 'Soutenir', href: '#dons' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/80 backdrop-blur-xl border-b border-gray-100/80' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 md:h-20 py-2">
          {/* Logo */}
          <a href="#" className="flex items-center group" aria-label="Life & Dream ASBL - Accueil">
            <img
              src="/logo-life-dream.png"
              alt="Life & Dream ASBL"
              className="h-12 md:h-14 w-auto transition-transform duration-300 group-hover:scale-105"
            />
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3.5 py-2 text-sm font-medium text-gray-700 hover:text-primary-600 rounded-lg transition-colors relative group"
              >
                {link.label}
                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            ))}
          </div>

          {/* CTA + Mobile toggle */}
          <div className="flex items-center gap-3">
            <a href="#dons" className="hidden md:inline-flex btn-primary !py-2.5 !px-5 !text-sm">
              <Heart className="w-4 h-4" strokeWidth={2.25} />
              Faire un don
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
              aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden pb-4 border-t border-gray-100 animate-fade-in">
            <div className="flex flex-col gap-1 pt-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-3 text-gray-700 hover:text-primary-600 hover:bg-gray-50 rounded-lg transition-colors font-medium"
                >
                  {link.label}
                </a>
              ))}
              <a href="#dons" onClick={() => setIsOpen(false)} className="mx-4 mt-3 btn-primary justify-center">
                <Heart className="w-4 h-4" />
                Faire un don
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   HERO
   ═══════════════════════════════════════════════════════════════════════════ */

function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-white pt-20">
      {/* Ultra-soft background decoration - barely perceptible tints */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 -right-32 w-[700px] h-[700px] rounded-full opacity-[0.04] blur-3xl"
             style={{ background: 'radial-gradient(circle, #ec4899, transparent 70%)' }} />
        <div className="absolute -bottom-40 -left-40 w-[700px] h-[700px] rounded-full opacity-[0.04] blur-3xl"
             style={{ background: 'radial-gradient(circle, #3b82f6, transparent 70%)' }} />
        {/* Very subtle corner tint top-left */}
        <div className="absolute top-0 left-0 w-64 h-64 rounded-full opacity-[0.03] blur-2xl"
             style={{ background: 'radial-gradient(circle, #a78bfa, transparent 70%)' }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 w-full">
        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-16 items-center">
          {/* Text content */}
          <div className="stagger-children">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-gray-200 text-xs font-medium text-gray-700 mb-7 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-500" />
              </span>
              ASBL active à Bruxelles · Saint-Gilles
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-semibold text-gray-900 leading-[1.05] tracking-tight mb-7">
              Vos rêves{' '}
              <span className="relative inline-block">
                <span className="gradient-text italic">méritent</span>
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 12" fill="none" aria-hidden="true">
                  <path d="M2 8C40 2 160 2 198 8" stroke="url(#underline-gradient)" strokeWidth="3" strokeLinecap="round" />
                  <defs>
                    <linearGradient id="underline-gradient" x1="0" y1="0" x2="200" y2="0">
                      <stop stopColor="#3b82f6" />
                      <stop offset="1" stopColor="#ec4899" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>
              <br />d'être vécus.
            </h1>

            <p className="text-lg text-gray-600 leading-relaxed mb-10 max-w-xl">
              Life & Dream est l'ASBL bruxelloise qui redonne confiance, crée du lien et fait vivre les rêves —
              notamment grâce à la richesse de la <span className="text-gray-900 font-medium">culture tunisienne</span> et à des événements solidaires et chaleureux.
            </p>

            <div className="flex flex-wrap gap-3 mb-12">
              <a href="#dons" className="btn-primary">
                <Heart className="w-4 h-4" fill="currentColor" />
                Soutenir nos actions
              </a>
              <a href="#mission" className="btn-outline">
                Découvrir l'ASBL
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Trust signals */}
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4 pt-8 border-t border-gray-100">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Shield className="w-4 h-4 text-green-500" />
                ASBL reconnue Belgique
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Award className="w-4 h-4 text-primary-500" />
                100% bénévole
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <MapPin className="w-4 h-4 text-accent-500" />
                Saint-Gilles · Bruxelles
              </div>
            </div>
          </div>

          {/* Hero visual - LOGO */}
          <div className="relative flex justify-center items-center order-first lg:order-last">
            <div className="relative">
              {/* Soft glow behind */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-300/20 to-accent-300/20 rounded-full blur-3xl scale-90" />
              {/* Decorative rings */}
              <div className="absolute inset-0 rounded-full border border-gray-100 scale-[1.15]" />
              <div className="absolute inset-0 rounded-full border border-gray-50 scale-[1.3]" />
              {/* Logo */}
              <img
                src="/logo-life-dream.png"
                alt="Life & Dream ASBL — Logo officiel"
                className="relative w-[20rem] sm:w-[24rem] lg:w-[28rem] h-auto object-contain animate-float"
                style={{ filter: 'drop-shadow(0 20px 40px rgba(59, 130, 246, 0.12))' }}
              />
              {/* Floating badges */}
              <div className="absolute top-6 -right-2 lg:-right-6 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-2.5 border border-gray-100 animate-fade-in" style={{ animationDelay: '0.5s' }}>
                <div className="w-9 h-9 rounded-full bg-pink-50 flex items-center justify-center">
                  <Heart className="w-4 h-4 text-pink-500" fill="currentColor" />
                </div>
                <div>
                  <div className="text-xs text-gray-500">Esprit</div>
                  <div className="text-sm font-semibold text-gray-900">Solidaire</div>
                </div>
              </div>
              <div className="absolute bottom-8 -left-2 lg:-left-6 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-2.5 border border-gray-100 animate-fade-in" style={{ animationDelay: '0.7s' }}>
                <div className="w-9 h-9 rounded-full bg-blue-50 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-blue-500" />
                </div>
                <div>
                  <div className="text-xs text-gray-500">Esprit</div>
                  <div className="text-sm font-semibold text-gray-900">Vivre-ensemble</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-gray-400 animate-bounce hidden lg:flex">
        <span className="text-[10px] uppercase tracking-[0.2em] font-medium">Découvrir</span>
        <ChevronDown className="w-4 h-4" />
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   MISSION + FONDATRICE
   ═══════════════════════════════════════════════════════════════════════════ */

function MissionSection() {
  return (
    <SectionWrapper id="mission" className="bg-white">
      <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Visual side - Real photo */}
        <div className="lg:col-span-5 relative">
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl image-frame">
            <img
              src={PHOTOS.entrepreneur}
              alt="Hayet Azouzi - Fondatrice de Life & Dream ASBL"
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary-900/40 via-transparent to-transparent" />
            {/* Floating quote card */}
            <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md rounded-2xl p-5 shadow-xl">
              <Quote className="w-6 h-6 text-accent-400 mb-2" />
              <p className="font-display text-lg italic text-gray-800 leading-snug mb-3">
                « On ne peut pas vivre sans rêver. »
              </p>
              <div className="flex items-center gap-3 pt-3 border-t border-gray-100">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-accent-400 flex items-center justify-center text-white font-semibold text-sm">
                  HA
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">Hayet Azouzi</div>
                  <div className="text-xs text-gray-500">Fondatrice & Présidente</div>
                </div>
              </div>
            </div>
          </div>
          {/* Decorative gradient blob */}
          <div className="absolute -z-10 -top-6 -right-6 w-32 h-32 rounded-full bg-gradient-to-br from-primary-200 to-accent-200 opacity-50 blur-2xl" />
        </div>

        {/* Content side */}
        <div className="lg:col-span-7">
          <Eyebrow>Notre Mission</Eyebrow>

          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-900 mb-6 leading-[1.1] tracking-tight">
            Quand les rêves <br className="hidden md:block" />
            deviennent <span className="gradient-text italic">réalité</span>.
          </h2>

          <p className="text-lg text-gray-600 leading-relaxed mb-6">
            Fondée en 2025 à Saint-Gilles par <strong className="text-gray-900">Hayet Azouzi</strong> — dont le prénom signifie « Vie » en arabe — Life & Dream part d'une idée simple : <em className="not-italic text-gray-900 font-medium">on ne peut pas vivre sans rêver</em>.
          </p>

          <p className="text-gray-600 leading-relaxed mb-8">
            L'ASBL rassemble les Bruxellois autour d'une mission chaleureuse : créer du lien, transmettre l'espoir et donner à chacun les moyens de s'épanouir, en célébrant la richesse de nos cultures — notamment la culture tunisienne qui nous est chère.
          </p>

          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { text: 'Soutenir les femmes entrepreneures', icon: Target },
              { text: 'Événements festifs et culturels', icon: Calendar },
              { text: 'Vivre-ensemble et diversité', icon: Users },
              { text: 'Tourisme solidaire pour les jeunes', icon: Plane },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 hover:bg-white hover:shadow-sm transition-all">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shrink-0">
                  <item.icon className="w-4 h-4 text-white" />
                </div>
                <p className="text-sm font-medium text-gray-700">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   VALEURS
   ═══════════════════════════════════════════════════════════════════════════ */

function ValeursSection() {
  const valeurs = [
    { icon: Heart, title: 'Solidarité', description: 'Créer du lien et soutenir les plus vulnérables dans leur parcours.', color: 'accent' },
    { icon: Eye, title: 'Inclusion', description: 'Valoriser la diversité et offrir à chacun une place dans notre projet.', color: 'primary' },
    { icon: Sparkles, title: 'Espoir', description: 'Inspirer confiance et donner les outils pour croire en ses rêves.', color: 'mixed' },
    { icon: HandshakeIcon, title: 'Partage', description: 'Favoriser les échanges culturels et humains avec respect mutuel.', color: 'primary' },
  ];

  return (
    <SectionWrapper id="valeurs" className="bg-gradient-to-b from-blue-50/25 via-white to-pink-50/15">
      <SectionHeader
        eyebrow="Nos Valeurs"
        eyebrowColor="accent"
        title={<>Les piliers qui guident <span className="gradient-text italic">notre action</span></>}
        subtitle="Chaque action que nous menons est inspirée par ces valeurs fondamentales qui définissent notre identité."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {valeurs.map((valeur, i) => (
          <Card key={i} className="text-left group">
            <IconBox icon={valeur.icon} color={valeur.color} size="lg" />
            <h3 className="font-display text-xl font-semibold text-gray-900 mt-5 mb-2">{valeur.title}</h3>
            <p className="text-gray-600 text-sm leading-relaxed">{valeur.description}</p>
            <div className="mt-5 pt-4 border-t border-gray-100 flex items-center text-xs font-medium text-gray-400 group-hover:text-primary-600 transition-colors">
              0{i + 1}
              <span className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity">→</span>
            </div>
          </Card>
        ))}
      </div>
    </SectionWrapper>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   ACTIONS
   ═══════════════════════════════════════════════════════════════════════════ */

function ActionsSection() {
  const actions = [
    { icon: Palette, title: 'Événements Culturels', description: 'Soirées, galas, spectacles et concerts célébrant la diversité culturelle, notamment tunisienne.', tags: ['Culture', 'Festif'] },
    { icon: UtensilsCrossed, title: 'Gastronomie & Partage', description: 'Repas musicaux et découvertes culinaires rassemblant les communautés autour de la table.', tags: ['Tunisie', 'Cuisine'] },
    { icon: Plane, title: 'Tourisme Solidaire', description: 'Voyages en Belgique et à l\'étranger pour les jeunes issus de milieux modestes.', tags: ['Voyage', 'Jeunesse'] },
    { icon: Dumbbell, title: 'Sport & Bien-être', description: 'Tournois et initiatives sportives accessibles aux jeunes et publics fragilisés.', tags: ['Sport', 'Santé'] },
    { icon: Target, title: 'Accompagnement', description: 'Soutien aux femmes entrepreneures et jeunes créateurs pour développer leurs projets.', tags: ['Entrepreneuriat', 'Femmes'] },
    { icon: Users, title: 'Vivre Ensemble', description: 'Activités de cohésion sociale favorisant les rencontres entre communautés bruxelloises.', tags: ['Social', 'Inclusion'] },
  ];

  return (
    <SectionWrapper id="actions" className="bg-white">
      <SectionHeader
        eyebrow="Nos Actions"
        title={<>Des initiatives qui <span className="gradient-text italic">font la différence</span></>}
        subtitle="De la culture au sport, de l'entrepreneuriat au tourisme solidaire — notre champ d'action est vaste et inclusif."
      />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {actions.map((action, i) => (
          <Card key={i} className="group">
            <div className="flex items-start gap-4 mb-4">
              <IconBox icon={action.icon} color={i % 2 === 0 ? 'primary' : 'accent'} />
              <h3 className="font-semibold text-lg text-gray-900 pt-2 group-hover:text-primary-600 transition-colors">
                {action.title}
              </h3>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed mb-4">{action.description}</p>
            <div className="flex flex-wrap gap-1.5">
              {action.tags.map((tag, j) => (
                <span key={j} className="px-2.5 py-1 text-xs font-medium rounded-full bg-gray-50 text-gray-600 ring-1 ring-gray-100">
                  {tag}
                </span>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </SectionWrapper>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   ÉVÉNEMENTS — Timeline visual
   ═══════════════════════════════════════════════════════════════════════════ */

function EvenementsSection() {
  const evenements = [
    { date: 'Janvier 2025', title: 'Lancement & Femmes Entrepreneures', description: 'Première activité rassemblant de jeunes entrepreneures issues de milieux artistiques.', icon: Palette, status: 'Réalisé' },
    { date: 'Mars 2025', title: 'Repas Musical à la salle Saada', description: 'Soirée musicale et gastronomique organisée à Molenbeek-Saint-Jean.', icon: Music, status: 'Réalisé' },
    { date: 'Avril 2025', title: 'Célébration de l\'Aïd', description: 'Grande fête communautaire pour célébrer ensemble cette occasion importante.', icon: Star, status: 'Réalisé' },
    { date: 'Juin 2025', title: 'Patrimoine & Gastronomie Tunisienne', description: 'Mise en lumière de la culture, du patrimoine et de la gastronomie tunisienne.', icon: UtensilsCrossed, status: 'À venir', highlight: true },
  ];

  return (
    <SectionWrapper id="evenements" className="bg-gradient-to-b from-pink-50/20 via-white to-blue-50/15">
      <SectionHeader
        eyebrow="Agenda"
        eyebrowColor="accent"
        title={<>Nos rendez-vous <span className="gradient-text italic">incontournables</span></>}
        subtitle="Chaque événement est une occasion de se rencontrer, de partager et de créer ensemble."
      />

      <div className="max-w-4xl mx-auto relative">
        {/* Vertical line */}
        <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary-200 via-accent-200 to-transparent md:-translate-x-px" />

        <div className="space-y-8">
          {evenements.map((evt, i) => (
            <div key={i} className={`relative flex flex-col md:flex-row gap-6 ${i % 2 === 0 ? '' : 'md:flex-row-reverse'}`}>
              {/* Timeline dot */}
              <div className="absolute left-6 md:left-1/2 top-6 -translate-x-1/2 z-10">
                <div className={`w-4 h-4 rounded-full ring-4 ring-white ${evt.highlight ? 'bg-gradient-to-br from-primary-500 to-accent-500' : 'bg-gray-300'}`} />
              </div>

              {/* Content */}
              <div className="md:w-1/2 pl-16 md:pl-0 md:px-8">
                <Card className={`${evt.highlight ? '!border-primary-200' : ''}`}>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-semibold tracking-widest text-gray-500 uppercase">{evt.date}</span>
                    <span className={`pill text-xs ${evt.highlight ? 'bg-accent-50 text-accent-700' : 'bg-gray-100 text-gray-600'}`}>
                      {evt.status}
                    </span>
                  </div>
                  <div className="flex items-start gap-3 mb-2">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${evt.highlight ? 'bg-gradient-to-br from-primary-500 to-accent-500 text-white' : 'bg-gray-100 text-gray-600'}`}>
                      <evt.icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-gray-900 pt-1.5">{evt.title}</h3>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">{evt.description}</p>
                  {evt.highlight && (
                    <a href="#contact" className="btn-ghost mt-4">
                      Je m'inscris <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </Card>
              </div>
              <div className="hidden md:block md:w-1/2" />
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   TOMBOLA / ENCHÈRES
   ═══════════════════════════════════════════════════════════════════════════ */

function TombolaSection() {
  const items = [
    { icon: Trophy, title: 'Tombolas', desc: 'Lots exceptionnels offerts par nos partenaires lors de nos événements.', color: 'from-amber-100 to-orange-50', iconColor: 'text-amber-600' },
    { icon: Gift, title: 'Ventes aux enchères', desc: 'Œuvres d\'art, expériences uniques et produits artisanaux à découvrir.', color: 'from-pink-100 to-rose-50', iconColor: 'text-pink-600' },
    { icon: Star, title: 'Concours créatifs', desc: 'Participez à nos concours artistiques et remportez des récompenses.', color: 'from-blue-100 to-cyan-50', iconColor: 'text-blue-600' },
  ];

  return (
    <SectionWrapper id="tombola" className="bg-white">
      <SectionHeader
        eyebrow="Participez & Gagnez"
        title={<>Tombolas, Enchères <span className="gradient-text italic">& Concours</span></>}
        subtitle="Soutenez nos actions tout en ayant la chance de remporter de magnifiques lots. Chaque participation contribue à nos projets solidaires."
      />

      <div className="grid md:grid-cols-3 gap-5 mb-12">
        {items.map((item, i) => (
          <div key={i} className={`relative rounded-2xl p-8 bg-gradient-to-br ${item.color} overflow-hidden card-hover cursor-pointer group`}>
            <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-white/30 blur-2xl" />
            <item.icon className={`w-10 h-10 ${item.iconColor} mb-5 relative`} strokeWidth={1.5} />
            <h3 className="font-display text-xl font-semibold text-gray-900 mb-2 relative">{item.title}</h3>
            <p className="text-gray-700 text-sm leading-relaxed relative">{item.desc}</p>
            <ArrowUpRight className={`w-5 h-5 ${item.iconColor} absolute top-6 right-6 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all`} />
          </div>
        ))}
      </div>

      <div className="relative rounded-3xl p-10 md:p-12 bg-gradient-to-br from-primary-600 via-primary-700 to-accent-600 text-white text-center overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-white/10 blur-3xl" />
        <div className="relative">
          <Calendar className="w-10 h-10 mx-auto mb-4 opacity-90" />
          <h3 className="font-display text-2xl md:text-3xl font-semibold mb-3">
            Ne manquez aucune occasion de gagner.
          </h3>
          <p className="text-white/85 mb-6 max-w-xl mx-auto">
            Inscrivez-vous à notre newsletter pour recevoir en avant-première nos prochaines tombolas et ventes aux enchères.
          </p>
          <a href="#contact" className="inline-flex items-center gap-2 bg-white text-primary-700 px-6 py-3 rounded-full font-semibold text-sm hover:bg-gray-50 transition-colors shadow-lg">
            <Mail className="w-4 h-4" />
            Recevoir les actualités
          </a>
        </div>
      </div>
    </SectionWrapper>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   IMPACT — Premium dark section
   ═══════════════════════════════════════════════════════════════════════════ */

function ImpactSection() {
  const stats = [
    { value: '500+', label: 'Personnes accompagnées', icon: Users },
    { value: '12+', label: 'Événements organisés', icon: Calendar },
    { value: '6', label: 'Domaines d\'action', icon: Sparkles },
    { value: '100%', label: 'Bénévoles engagés', icon: Heart },
  ];

  return (
    <section id="impact" className="py-24 md:py-32 relative overflow-hidden bg-gray-950">
      {/* Background gradients - ultra subtle */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-[0.12] blur-3xl"
             style={{ background: 'radial-gradient(circle, #ec4899, transparent)' }} />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full opacity-[0.12] blur-3xl"
             style={{ background: 'radial-gradient(circle, #3b82f6, transparent)' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-[0.04] blur-3xl"
             style={{ background: 'radial-gradient(circle, #ffffff, transparent)' }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <span className="pill bg-white/10 text-white ring-1 ring-white/10 mb-5">
            <Sparkles className="w-3.5 h-3.5" />
            Notre Impact
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold text-white mb-5 leading-[1.15] tracking-tight">
            L'impact, en <span className="gradient-text-soft italic">chiffres</span>.
          </h2>
          <p className="text-lg text-gray-400 leading-relaxed">
            Chaque chiffre représente une vie touchée, un rêve encouragé, un lien créé.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat, i) => (
            <div key={i} className="group relative p-8 rounded-2xl bg-white/[0.03] backdrop-blur-sm border border-white/[0.06] hover:bg-white/[0.06] transition-all hover:-translate-y-1">
              <stat.icon className="w-6 h-6 text-accent-400 mb-4 opacity-70" strokeWidth={1.5} />
              <div className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold mb-2 bg-gradient-to-br from-white via-white to-accent-200 bg-clip-text text-transparent">
                {stat.value}
              </div>
              <div className="text-sm text-gray-400 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Timeline 2025 */}
        <div className="mt-16 p-8 md:p-10 rounded-3xl bg-white/[0.03] border border-white/[0.06]">
          <div className="flex items-center justify-between mb-8 flex-wrap gap-3">
            <h3 className="font-display text-xl font-semibold text-white">Notre parcours en 2025</h3>
            <span className="text-xs text-gray-500 uppercase tracking-widest">Année de fondation</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { month: 'JAN', event: 'Création de l\'ASBL', color: 'from-blue-400 to-cyan-400' },
              { month: 'MAR', event: 'Premier repas musical', color: 'from-cyan-400 to-pink-400' },
              { month: 'AVR', event: 'Fête de l\'Aïd', color: 'from-pink-400 to-rose-400' },
              { month: 'JUIN', event: 'Culture Tunisienne', color: 'from-rose-400 to-orange-400' },
            ].map((item, i) => (
              <div key={i} className="relative">
                <div className={`h-1 w-12 rounded-full bg-gradient-to-r ${item.color} mb-3`} />
                <div className="text-xs text-gray-500 mb-1 tracking-wider">{item.month}</div>
                <div className="text-sm text-white font-medium">{item.event}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   TÉMOIGNAGES
   ═══════════════════════════════════════════════════════════════════════════ */

function TemoignagesSection() {
  const temoignages = [
    {
      quote: "Life & Dream m'a donné la confiance nécessaire pour lancer mon projet artisanal. L'accompagnement et le soutien de toute l'équipe ont été déterminants.",
      author: "Sarah M.",
      role: "Artisane bruxelloise",
      initials: "SM",
      color: "from-blue-400 to-cyan-400",
    },
    {
      quote: "Les événements sont toujours si chaleureux. On se sent accueilli, valorisé et connecté aux autres. Une vraie famille !",
      author: "Karim B.",
      role: "Participant régulier",
      initials: "KB",
      color: "from-pink-400 to-rose-400",
    },
    {
      quote: "En tant que jeune issue d'un milieu modeste, le voyage solidaire proposé par l'association a changé ma vision du monde. Merci infiniment.",
      author: "Amira T.",
      role: "Bénéficiaire tourisme solidaire",
      initials: "AT",
      color: "from-purple-400 to-pink-400",
    },
  ];

  return (
    <SectionWrapper id="temoignages" className="bg-white">
      <SectionHeader
        eyebrow="Témoignages"
        eyebrowColor="accent"
        title={<>Ils ont vécu <span className="gradient-text italic">l'expérience</span></>}
        subtitle="Découvrez les histoires de celles et ceux qui nous font confiance et témoignent de leur parcours."
      />

      <div className="grid md:grid-cols-3 gap-5">
        {temoignages.map((t, i) => (
          <Card key={i} className="relative flex flex-col">
            <Quote className="w-8 h-8 text-gray-200 mb-4" strokeWidth={1.5} />
            <p className="text-gray-700 leading-relaxed mb-6 flex-1 text-[15px]">
              {t.quote}
            </p>
            <div className="flex items-center gap-3 pt-5 border-t border-gray-100">
              <div className={`w-11 h-11 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white font-semibold text-sm shadow-md`}>
                {t.initials}
              </div>
              <div>
                <div className="font-semibold text-gray-900 text-sm">{t.author}</div>
                <div className="text-xs text-gray-500">{t.role}</div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </SectionWrapper>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   GALERIE — Real photos
   ═══════════════════════════════════════════════════════════════════════════ */

function GalerieSection() {
  const images = [
    { src: PHOTOS.community, title: 'Célébration communautaire', tag: 'Événement', span: 'md:col-span-2 md:row-span-2' },
    { src: PHOTOS.food, title: 'Repas partagé', tag: 'Gastronomie', span: '' },
    { src: PHOTOS.entrepreneur, title: 'Atelier créatif', tag: 'Entrepreneuriat', span: '' },
    { src: PHOTOS.volunteers, title: 'Solidarité en action', tag: 'Bénévolat', span: '' },
    { src: PHOTOS.dinner, title: 'Soirée conviviale', tag: 'Rencontre', span: '' },
    { src: PHOTOS.artisan, title: 'Ateliers d\'artisanat', tag: 'Création', span: 'md:col-span-2' },
    { src: PHOTOS.donation, title: 'Aide aux familles', tag: 'Solidarité', span: '' },
    { src: PHOTOS.smiling, title: 'Moments de joie', tag: 'Communauté', span: '' },
  ];

  return (
    <SectionWrapper id="galerie" className="bg-gradient-to-b from-blue-50/20 via-white to-pink-50/10">
      <SectionHeader
        eyebrow="Galerie"
        title={<>Nos moments <span className="gradient-text italic">partagés</span></>}
        subtitle="Un aperçu visuel des instants qui font l'âme de Life & Dream."
      />

      <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] md:auto-rows-[200px] gap-3 md:gap-4">
        {images.map((img, i) => (
          <div
            key={i}
            className={`relative rounded-2xl overflow-hidden group cursor-pointer card-hover ${img.span}`}
          >
            <img
              src={img.src}
              alt={img.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/0 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
              <span className="inline-block text-[10px] font-semibold tracking-widest uppercase bg-white/20 backdrop-blur-sm px-2 py-0.5 rounded mb-1.5">
                {img.tag}
              </span>
              <h4 className="font-medium text-sm md:text-base leading-snug">{img.title}</h4>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-10">
        <a
          href="https://www.instagram.com/lifedream.asbl/"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline"
        >
          <Instagram className="w-4 h-4" />
          Voir plus sur Instagram
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>
    </SectionWrapper>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   FAQ
   ═══════════════════════════════════════════════════════════════════════════ */

function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    { question: "Qu'est-ce que Life & Dream ASBL ?", answer: "Life & Dream est une ASBL basée à Saint-Gilles (Bruxelles), fondée en 2025 par Hayet Azouzi. Sa mission est d'aider chaque personne à croire en ses rêves, retrouver confiance et s'épanouir grâce à des événements solidaires, culturels et caritatifs." },
    { question: "Comment puis-je soutenir Life & Dream ?", answer: "Vous pouvez nous soutenir de plusieurs façons : faire un don financier, devenir bénévole, participer à nos événements, acheter des tickets de tombola, ou simplement partager nos activités autour de vous. Chaque geste compte !" },
    { question: "Quels types d'événements organisez-vous ?", answer: "Nous organisons des soirées festives, galas, spectacles, concerts, repas musicaux, tournois sportifs, ateliers créatifs, voyages solidaires et bien plus encore. Nos événements mettent souvent en valeur la culture tunisienne et favorisent le vivre-ensemble." },
    { question: "Qui peut devenir bénévole ?", answer: "Tout le monde ! Que vous ayez peu ou beaucoup de temps à donner, que vous soyez talentueux dans un domaine particulier ou simplement motivé par envie d'aider, votre contribution est précieuse. Contactez-nous pour en discuter." },
    { question: "Les dons sont-ils déductibles fiscalement ?", answer: "Life & Dream étant une ASBL reconnue, vos dons peuvent être déductibles de vos impôts selon la législation belge en vigueur. Nous fournissons une attestation fiscale pour tout don de 40€ ou plus." },
    { question: "Où se trouvent vos activités ?", answer: "Nos activités sont principalement basées à Bruxelles et sa région (Saint-Gilles, Molenbeek, etc.). Nous organisons également des voyages solidaires en Belgique et à l'étranger pour les jeunes publics." },
  ];

  return (
    <SectionWrapper id="faq" className="bg-gradient-to-b from-white via-blue-50/10 to-white">
      <div className="grid lg:grid-cols-[1fr_1.5fr] gap-12 lg:gap-16">
        <div>
          <Eyebrow>FAQ</Eyebrow>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-900 mb-5 leading-[1.1] tracking-tight">
            Questions <br />
            <span className="gradient-text italic">fréquentes</span>
          </h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Tout ce que vous devez savoir sur Life & Dream et comment participer à notre aventure.
          </p>
          <a href="#contact" className="btn-ghost">
            Une autre question ? <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`rounded-2xl border overflow-hidden transition-all ${
                openIndex === i ? 'border-primary-200 shadow-md bg-gradient-to-br from-primary-50/30 to-white' : 'border-gray-100 hover:border-gray-200'
              }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left"
                aria-expanded={openIndex === i}
              >
                <span className={`font-semibold pr-4 ${openIndex === i ? 'text-primary-700' : 'text-gray-900'}`}>
                  {faq.question}
                </span>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all ${
                  openIndex === i ? 'bg-primary-600 text-white rotate-180' : 'bg-gray-100 text-gray-500'
                }`}>
                  <ChevronDown className="w-4 h-4" />
                </div>
              </button>
              {openIndex === i && (
                <div className="px-5 pb-5 animate-fade-in">
                  <p className="text-gray-600 leading-relaxed text-[15px]">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   DONS
   ═══════════════════════════════════════════════════════════════════════════ */

function DonSection() {
  const montants = [10, 25, 50, 100, 250];
  const [selected, setSelected] = useState<number | null>(50);
  const [custom, setCustom] = useState('');

  return (
    <SectionWrapper id="dons" className="bg-gradient-to-br from-accent-50/40 via-white to-primary-50/40 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-accent-200/20 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-primary-200/20 blur-3xl" />

      <div className="relative max-w-5xl mx-auto">
        <SectionHeader
          eyebrow="Appel aux Dons"
          eyebrowColor="accent"
          title={<>Aidez-nous à faire <span className="gradient-text italic">vivre les rêves</span></>}
          subtitle="Chaque contribution, aussi modeste soit-elle, permet d'accompagner concrètement celles et ceux qui osent croire en leurs rêves."
        />

        <div className="grid lg:grid-cols-2 gap-8 items-stretch">
          {/* Left - Impact */}
          <div className="relative rounded-3xl overflow-hidden image-frame">
            <img src={PHOTOS.donation} alt="Action solidaire Life & Dream" className="w-full h-full object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-primary-900/90 via-primary-900/40 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
              <Heart className="w-8 h-8 text-accent-400 mb-3" fill="currentColor" />
              <h3 className="font-display text-2xl font-semibold mb-3">Ensemble, plus loin.</h3>
              <p className="text-white/90 text-sm leading-relaxed">
                Grâce à vos dons, nous organisons des événements gratuits pour les plus démunis, finançons des projets entrepreneuriaux et envoyons des jeunes en voyage solidaire.
              </p>
            </div>
          </div>

          {/* Right - Don form */}
          <Card className="!p-8 lg:!p-10 flex flex-col">
            <h3 className="font-display text-2xl font-semibold text-gray-900 mb-2">Faire un don</h3>
            <p className="text-sm text-gray-500 mb-6">Choisissez le montant que vous souhaitez offrir.</p>

            <div className="grid grid-cols-3 gap-2 mb-3">
              {montants.slice(0, 3).map((m) => (
                <button
                  key={m}
                  onClick={() => { setSelected(m); setCustom(''); }}
                  className={`py-3.5 rounded-xl text-base font-semibold transition-all ${
                    selected === m && !custom
                      ? 'bg-gradient-to-br from-primary-500 to-primary-700 text-white shadow-lg shadow-primary-500/30'
                      : 'bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-100'
                  }`}
                >
                  {m}€
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2 mb-5">
              {montants.slice(3).map((m) => (
                <button
                  key={m}
                  onClick={() => { setSelected(m); setCustom(''); }}
                  className={`py-3.5 rounded-xl text-base font-semibold transition-all ${
                    selected === m && !custom
                      ? 'bg-gradient-to-br from-primary-500 to-primary-700 text-white shadow-lg shadow-primary-500/30'
                      : 'bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-100'
                  }`}
                >
                  {m}€
                </button>
              ))}
            </div>

            <div className="relative mb-6">
              <input
                type="number"
                placeholder="Autre montant"
                value={custom}
                onChange={(e) => { setCustom(e.target.value); setSelected(null); }}
                className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none text-base"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium">€</span>
            </div>

            <button className="btn-primary w-full justify-center !py-4 !text-base mb-4">
              <Heart className="w-5 h-5" fill="currentColor" />
              Faire un don de {custom || selected || '—'}€
            </button>

            <div className="flex items-center justify-center gap-4 text-xs text-gray-500">
              <span className="flex items-center gap-1.5"><Shield className="w-3.5 h-3.5 text-green-500" /> Paiement sécurisé</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-green-500" /> Reçu fiscal ≥ 40€</span>
            </div>
          </Card>
        </div>
      </div>
    </SectionWrapper>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   BÉNÉVOLAT
   ═══════════════════════════════════════════════════════════════════════════ */

function BenevolatSection() {
  const opportunites = [
    { title: "Animation d'événements", description: "Accueillir, animer et assurer le bon déroulement de nos manifestations.", time: "Selon événements" },
    { title: "Communication & Réseaux", description: "Gérer nos réseaux sociaux, créer du contenu et faire connaître nos actions.", time: "2-4h/semaine" },
    { title: "Accompagnement", description: "Mentorer et conseiller les porteurs de projets entrepreneuriaux.", time: "Selon dispo." },
    { title: "Logistique", description: "Aider à l'organisation matérielle de nos événements et activités.", time: "Selon événements" },
  ];

  return (
    <SectionWrapper id="benevolat" className="bg-gradient-to-b from-white via-white to-pink-50/15">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="relative">
          <div className="aspect-[4/5] rounded-3xl overflow-hidden image-frame">
            <img src={PHOTOS.volunteers} alt="Bénévoles Life & Dream en action" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-5 shadow-xl border border-gray-100 max-w-[200px]">
            <div className="flex -space-x-2 mb-3">
              {['HA', 'KB', 'AT', '+'].map((init, i) => (
                <div key={i} className={`w-9 h-9 rounded-full border-2 border-white flex items-center justify-center text-xs font-semibold text-white ${
                  i === 3 ? 'bg-gray-700' : 'bg-gradient-to-br from-primary-400 to-accent-400'
                }`}>
                  {init}
                </div>
              ))}
            </div>
            <p className="text-xs text-gray-600 font-medium">Rejoignez une équipe passionnée</p>
          </div>
        </div>

        <div>
          <Eyebrow color="accent">Bénévolat</Eyebrow>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-900 mb-5 leading-[1.1] tracking-tight">
            Devenez <span className="gradient-text italic">bénévole</span>.
          </h2>
          <p className="text-gray-600 leading-relaxed mb-8">
            Rejoignez une équipe passionnée et engagez-vous pour une cause qui vous tient à cœur. Quelques heures par mois suffisent pour faire la différence.
          </p>

          <div className="space-y-3 mb-8">
            {opportunites.map((opp, i) => (
              <div key={i} className="flex items-start justify-between gap-4 p-4 rounded-xl bg-gray-50/50 hover:bg-white hover:shadow-sm border border-transparent hover:border-gray-100 transition-all">
                <div>
                  <h3 className="font-semibold text-gray-900 text-sm mb-0.5">{opp.title}</h3>
                  <p className="text-gray-500 text-sm">{opp.description}</p>
                </div>
                <span className="pill bg-white text-gray-600 text-xs shrink-0 ring-1 ring-gray-200">
                  <Clock className="w-3 h-3" />
                  {opp.time}
                </span>
              </div>
            ))}
          </div>

          <a href="#contact" className="btn-secondary">
            <HandHeart className="w-4 h-4" />
            Je veux m'engager
          </a>
        </div>
      </div>
    </SectionWrapper>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   CONTACT
   ═══════════════════════════════════════════════════════════════════════════ */

function ContactSection() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Merci pour votre message ! Nous vous répondrons dans les meilleurs délais.');
  };

  return (
    <SectionWrapper id="contact" className="bg-gradient-to-b from-pink-50/10 via-white to-blue-50/15">
      <SectionHeader
        eyebrow="Contact"
        eyebrowColor="accent"
        title={<>Restons <span className="gradient-text italic">en contact</span></>}
        subtitle="Une question, une idée, une proposition de partenariat ? Nous serions ravis de vous lire."
      />

      <div className="grid lg:grid-cols-[1.5fr_1fr] gap-8 max-w-6xl mx-auto">
        {/* Form */}
        <Card className="!p-8 lg:!p-10">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1.5">Nom complet</label>
                <input
                  type="text" id="name" value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all bg-white text-sm"
                  placeholder="Votre nom" required
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
                <input
                  type="email" id="email" value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all bg-white text-sm"
                  placeholder="votre@email.com" required
                />
              </div>
            </div>
            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1.5">Sujet</label>
              <select
                id="subject" value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all bg-white text-sm"
                required
              >
                <option value="">Choisir un sujet…</option>
                <option value="don">Faire un don</option>
                <option value="benevolat">Devenir bénévole</option>
                <option value="evenement">Question sur un événement</option>
                <option value="partenariat">Proposition de partenariat</option>
                <option value="autre">Autre demande</option>
              </select>
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1.5">Message</label>
              <textarea
                id="message" rows={5} value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all bg-white text-sm resize-none"
                placeholder="Comment pouvons-nous vous aider ?" required
              />
            </div>
            <button type="submit" className="btn-primary w-full justify-center !py-4">
              <Send className="w-4 h-4" />
              Envoyer le message
            </button>
          </form>
        </Card>

        {/* Info sidebar */}
        <div className="space-y-4">
          <Card className="!p-6">
            <h3 className="font-display text-lg font-semibold text-gray-900 mb-5">Coordonnées</h3>
            <div className="space-y-1">
              <a href="mailto:life.dream.asbl@hotmail.com" className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-gray-50 transition-colors group">
                <div className="w-10 h-10 rounded-xl bg-primary-50 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-primary-600" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs text-gray-500">Email</div>
                  <div className="text-sm font-medium text-gray-900 truncate group-hover:text-primary-600 transition-colors">life.dream.asbl@hotmail.com</div>
                </div>
              </a>
              <a href="tel:+32489301006" className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-gray-50 transition-colors group">
                <div className="w-10 h-10 rounded-xl bg-accent-50 flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-accent-600" />
                </div>
                <div>
                  <div className="text-xs text-gray-500">Téléphone</div>
                  <div className="text-sm font-medium text-gray-900 group-hover:text-accent-600 transition-colors">0489 301 006</div>
                </div>
              </a>
              <div className="flex items-center gap-3 p-2.5 rounded-xl">
                <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-gray-600" />
                </div>
                <div>
                  <div className="text-xs text-gray-500">Adresse</div>
                  <div className="text-sm font-medium text-gray-900">Saint-Gilles, Bruxelles</div>
                </div>
              </div>
            </div>
          </Card>

          <Card className="!p-6">
            <h3 className="font-display text-lg font-semibold text-gray-900 mb-4">Suivez-nous</h3>
            <div className="flex gap-2">
              <a href="https://www.facebook.com/people/Life-Dream-ASBL/61575668056402/" target="_blank" rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors text-sm font-medium"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
                Facebook
              </a>
              <a href="https://www.instagram.com/lifedream.asbl/" target="_blank" rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-pink-50 text-pink-700 hover:bg-pink-100 transition-colors text-sm font-medium"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
                Instagram
              </a>
            </div>
          </Card>

          <Card className="!p-6 bg-gradient-to-br from-gray-900 to-gray-800 !border-0 text-white">
            <h3 className="font-display text-lg font-semibold mb-2">Newsletter</h3>
            <p className="text-white/70 text-sm mb-4">Recevez nos actualités et événements.</p>
            <div className="flex gap-2">
              <input
                type="email" placeholder="votre@email.com"
                className="flex-1 px-3 py-2.5 rounded-lg bg-white/10 border border-white/10 text-white placeholder:text-white/50 text-sm focus:outline-none focus:border-white/30"
              />
              <button className="px-3 py-2.5 rounded-lg bg-white text-gray-900 hover:bg-gray-100 transition-colors" aria-label="S'inscrire">
                <Send className="w-4 h-4" />
              </button>
            </div>
          </Card>
        </div>
      </div>
    </SectionWrapper>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   FOOTER
   ═══════════════════════════════════════════════════════════════════════════ */

function Footer() {
  const footerLinks = {
    'Association': [
      { label: 'Notre mission', href: '#mission' },
      { label: 'Nos valeurs', href: '#valeurs' },
      { label: 'Notre équipe', href: '#mission' },
    ],
    'Actions': [
      { label: 'Événements', href: '#evenements' },
      { label: 'Tombolas & Enchères', href: '#tombola' },
      { label: 'Galerie', href: '#galerie' },
    ],
    'Participer': [
      { label: 'Faire un don', href: '#dons' },
      { label: 'Devenir bénévole', href: '#benevolat' },
      { label: 'Contact', href: '#contact' },
    ],
  };

  return (
    <footer className="bg-gray-950 text-gray-300 pt-20 pb-8 relative overflow-hidden">
      {/* Subtle gradient at top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12 mb-16">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <img
              src="/logo-life-dream.png"
              alt="Life & Dream ASBL"
              className="h-16 w-auto mb-5 opacity-95"
            />
            <p className="text-sm text-gray-400 leading-relaxed mb-6 max-w-xs">
              Aider chacun à croire en ses rêves, retrouver confiance et s'épanouir grâce à des événements solidaires et culturels.
            </p>
            <div className="flex gap-2">
              <a href="https://www.facebook.com/people/Life-Dream-ASBL/61575668056402/" target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-blue-600 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a href="https://www.instagram.com/lifedream.asbl/" target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-pink-600 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://www.companyweb.be/fr/1016340264/life-dream" target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-gray-600 transition-colors"
                aria-label="Companyweb"
              >
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold text-white mb-4 text-sm">{title}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* CTA strip */}
        <div className="rounded-2xl bg-gradient-to-r from-primary-600/20 to-accent-600/20 border border-white/10 p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-4 mb-12">
          <div>
            <h3 className="font-display text-xl font-semibold text-white mb-1">Prêt à faire la différence ?</h3>
            <p className="text-sm text-gray-400">Un don, un peu de temps, une idée — toute contribution compte.</p>
          </div>
          <div className="flex gap-3 shrink-0">
            <a href="#dons" className="btn-primary !text-sm">
              <Heart className="w-4 h-4" />
              Faire un don
            </a>
            <a href="#contact" className="px-5 py-2.5 rounded-full font-semibold text-sm border border-white/20 text-white hover:bg-white/5 transition-colors inline-flex items-center gap-2">
              Nous contacter
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Life & Dream ASBL. Tous droits réservés.</p>
          <div className="flex items-center gap-6">
            <span>🇧🇪 Bruxelles, Belgique</span>
            <span>N° entreprise · BE 1016340264</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   APP
   ═══════════════════════════════════════════════════════════════════════════ */

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans antialiased">
      <Navbar />
      <main>
        <HeroSection />
        <MissionSection />
        <ValeursSection />
        <ActionsSection />
        <EvenementsSection />
        <ImpactSection />
        <TombolaSection />
        <TemoignagesSection />
        <GalerieSection />
        <DonSection />
        <BenevolatSection />
        <FAQSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
