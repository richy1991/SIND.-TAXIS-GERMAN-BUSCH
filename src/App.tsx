import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Car, MapPin, Phone, Users, Image, Menu, X, 
  ChevronDown, Clock, Shield, Star, 
  MessageCircle, Facebook, Video, Camera, Navigation,
  ArrowRight, Mail, MapPinned
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

// ============================================
// ANIMATED BACKGROUND COMPONENT
// ============================================
function AnimatedBackground() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Aplicar cámara lenta al video (0.5 = mitad de velocidad)
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.5;
    }
  }, []);

  return (
    <div className="animated-background">
      {/* Video de Fondo en Cámara Lenta */}
      <div className="video-background">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          className="background-video"
        >
          <source src="/videos/Generar_Video_de_Carretera_en_Cámara_Lenta.mp4" type="video/mp4" />
        </video>
        <div className="video-overlay" />
      </div>
      
      {/* Gradient Orbs */}
      <div className="gradient-orb orb-1" />
      <div className="gradient-orb orb-2" />
      <div className="gradient-orb orb-3" />
      <div className="gradient-orb orb-4" />
      
      {/* Subtle Grid */}
      <div className="subtle-grid" />
      
      {/* Floating Particles */}
      <div className="particles-container">
        {[...Array(10)].map((_, i) => (
          <div key={i} className="particle" />
        ))}
      </div>
      
      {/* Wave Effect */}
      <div className="wave-container">
        <div className="wave" />
        <div className="wave" />
        <div className="wave" />
      </div>
    </div>
  );
}

// ============================================
// NAVBAR COMPONENT
// ============================================
function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'Paradas', href: '#paradas' },
    { name: 'Servicios', href: '#servicios' },
    { name: 'Directivos', href: '#directivos' },
    { name: 'Galería', href: '#galeria' },
    { name: 'Contacto', href: '#contacto' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled 
          ? 'backdrop-blur-2xl bg-gradient-to-r from-[#14532d] via-[#22c55e] to-[#14532d] border-b border-white/20' 
          : 'bg-gradient-to-r from-[#14532d] via-[#22c55e] to-[#14532d]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <motion.a 
            href="#inicio"
            className="flex items-center gap-3 group"
            whileHover={{ scale: 1.02 }}
          >
            <div className="relative">
              <img src="/logo.svg" alt="Logo" className="w-20 h-20 object-contain" />
            </div>
            <div 
              className="hidden sm:block"
              style={{
                textShadow: '-1px -1px 0 #fbbf24, 1px -1px 0 #fbbf24, -1px 1px 0 #fbbf24, 1px 1px 0 #fbbf24, 0 0 10px rgba(251,191,36,0.9)'
              }}
            >
              <p className="text-xs text-[#1e3a5f] tracking-widest uppercase">Sindicato de Taxis</p>
              <p className="text-lg font-bold text-[#1e3a5f] leading-tight">Tte. Gral. German Busch</p>
            </div>
          </motion.a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item, index) => (
              <motion.a
                key={item.name}
                href={item.href}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="px-4 py-2 text-sm font-medium text-white/80 hover:text-white transition-colors relative group"
              >
                {item.name}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-white group-hover:w-3/4 transition-all duration-300" />
              </motion.a>
            ))}
          </div>

          {/* CTA Button */}
          <motion.a
            href="https://wa.me/59134620009"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="hidden sm:flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#25d366] text-white font-semibold text-sm btn-whatsapp-animated"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Solicitar Taxi</span>
          </motion.a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-xl bg-white/20 border border-white/30"
          >
            {isOpen ? <X className="w-6 h-6 text-white" /> : <Menu className="w-6 h-6 text-white" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden backdrop-blur-2xl bg-gradient-to-b from-[#22c55e] to-[#14532d] border-t border-white/20"
          >
            <div className="px-4 py-6 space-y-2">
              {navItems.map((item, index) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => setIsOpen(false)}
                  className="block px-4 py-3 rounded-xl text-white/80 hover:text-white hover:bg-white/10 transition-all"
                >
                  {item.name}
                </motion.a>
              ))}
              <motion.a
                href="https://wa.me/59134620009"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center justify-center gap-2 mt-4 px-4 py-3 rounded-xl bg-[#25d366] text-white font-semibold btn-whatsapp-animated"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Solicitar Taxi Ahora</span>
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

// ============================================
// HERO SECTION
// ============================================
function HeroSection() {
  const [count, setCount] = useState(0);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const targetYear = 1966;

  useEffect(() => {
    const timer = setInterval(() => {
      setCount(prev => {
        if (prev >= targetYear) {
          clearInterval(timer);
          return targetYear;
        }
        return prev + 10;
      });
    }, 20);
    return () => clearInterval(timer);
  }, []);

  const stats = [
    { icon: Clock, value: '24/7', label: 'Atención Continua' },
    { icon: MapPin, value: '3+', label: 'Paradas Clave' },
    { icon: Users, value: '58+', label: 'Años de Servicio' },
  ];

  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#d4a853]/10 border border-[#d4a853]/25 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-[#d4a853] animate-pulse" />
              <span className="text-sm text-[#d4a853] font-medium">Pioneros del Auto Transporte Beniano</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-6xl sm:text-7xl lg:text-8xl leading-none mb-4"
              style={{
                textShadow: '-2px -2px 0 #fff, 2px -2px 0 #fff, -2px 2px 0 #fff, 2px 2px 0 #fff, 0 0 10px rgba(255,255,255,0.8)'
              }}
            >
              <span className="block text-[#1e3a5f]">TTE. GRAL.</span>
              <span className="block text-[#1e3a5f]">GERMAN BUSCH</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg sm:text-xl text-white/60 max-w-xl mx-auto lg:mx-0 mb-8"
            >
              Casi seis décadas conectando a <span className="text-[#d4a853] font-semibold">Trinidad</span> con un servicio de taxi 
              seguro, ágil y comprometido con nuestra gente del <span className="text-[#3b82f6] font-semibold">Beni</span>.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <a 
                href="https://wa.me/59134620009" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-[#25d366] text-white font-semibold text-lg btn-whatsapp-animated"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Solicitar Servicio</span>
              </a>
              <a href="#servicios" className="btn-secondary flex items-center justify-center gap-2">
                <span>Ver Servicios</span>
                <ArrowRight className="w-5 h-5" />
              </a>
            </motion.div>
          </div>

          {/* Right Content - Stats Card with History */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <div className={`backdrop-blur-xl bg-[#1a1f2e]/20 border border-white/10 relative overflow-hidden rounded-2xl transition-all duration-500 ${
              isHistoryOpen ? 'ring-1 ring-[#d4a853]/40' : ''
            }`}>
              {/* Decorative Elements */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#d4a853]/10 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-40 h-40 bg-[#3b82f6]/10 rounded-full blur-3xl" />
              
              <div className="p-8 relative">
                <AnimatePresence mode="wait">
                  {!isHistoryOpen ? (
                    <motion.div
                      key="stats"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {/* Stats Grid with Logo Background */}
                      <div className="relative mb-4">
                        {/* Logo as Background */}
                        <div className="flex items-center justify-center">
                          <img 
                            src="/images/logo.png" 
                            alt="" 
                            className="w-full max-w-sm h-auto object-contain"
                          />
                        </div>
                        
                        {/* Stats Grid */}
                        <div className="grid grid-cols-3 gap-4 mt-4">
                          {stats.map((stat, index) => (
                            <motion.div
                              key={stat.label}
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.8 + index * 0.1 }}
                              className="text-center p-4 rounded-xl bg-white/5 backdrop-blur-sm"
                            >
                              <stat.icon className="w-6 h-6 text-[#d4a853] mx-auto mb-2" />
                              <p className="font-display text-2xl text-white">{stat.value}</p>
                              <p className="text-xs text-white/40">{stat.label}</p>
                            </motion.div>
                          ))}
                        </div>
                      </div>

                      {/* Ver Reseña Button */}
                      <button
                        onClick={() => setIsHistoryOpen(true)}
                        className="w-full flex items-center justify-center gap-2 text-[#d4a853] text-sm hover:text-[#e5b964] transition-colors py-2"
                      >
                        <span>Ver Reseña Histórica</span>
                        <ChevronDown className="w-4 h-4" />
                      </button>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="history"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {/* Header */}
                      <div className="text-center mb-6">
                        <h3 className="text-xl font-bold text-white">Reseña Histórica</h3>
                      </div>

                      {/* Timeline */}
                      <div className="space-y-4 mb-6 max-h-[400px] overflow-y-auto pr-2">
                        {/* 1966 */}
                        <div className="flex gap-3">
                          <div className="flex-shrink-0 w-14 text-center">
                            <span className="text-[#d4a853] font-display text-xl">1966</span>
                          </div>
                          <div className="flex-1">
                            <h4 className="text-[#d4a853] font-semibold text-sm mb-1">Fundación</h4>
                            <p className="text-white/60 text-xs leading-relaxed">
                              Se fundó la primera institución de transporte con el nombre de <span className="text-white">Tte. Gral. German Busch</span>, 
                              integrada por choferes pioneros del transporte beniano que vieron la necesidad de organizar 
                              el servicio de taxi en la ciudad de Trinidad.
                            </p>
                          </div>
                        </div>

                        <div className="border-t border-white/10" />

                        {/* 1977 */}
                        <div className="flex gap-3">
                          <div className="flex-shrink-0 w-14 text-center">
                            <span className="text-[#d4a853] font-display text-xl">1977</span>
                          </div>
                          <div className="flex-1">
                            <h4 className="text-[#d4a853] font-semibold text-sm mb-1">Modernización de la Flota</h4>
                            <p className="text-white/60 text-xs leading-relaxed">
                              Llegaron los 40 automóviles <span className="text-[#3b82f6]">Datsun 120 Y</span> gracias a las gestiones de 
                              <span className="text-white"> Mario Uriona</span> y <span className="text-white">Omar Vignaud</span>, 
                              marcando un hito en la modernización del transporte público en Trinidad y 
                              mejorando significativamente la calidad del servicio a la ciudadanía.
                            </p>
                          </div>
                        </div>

                        <div className="border-t border-white/10" />

                        {/* 1988 */}
                        <div className="flex gap-3">
                          <div className="flex-shrink-0 w-14 text-center">
                            <span className="text-[#d4a853] font-display text-xl">1988</span>
                          </div>
                          <div className="flex-1">
                            <h4 className="text-[#d4a853] font-semibold text-sm mb-1">Constitución Legal</h4>
                            <p className="text-white/60 text-xs leading-relaxed">
                              Mediante <span className="text-white">Resolución Suprema N° 204263</span> del 29 de abril de 1988, 
                              se crea oficialmente el Sindicato de Transportistas en Automóvil "Tte. Gral. German Busch", 
                              otorgándole personería jurídica y reconocimiento legal ante las autoridades bolivianas.
                            </p>
                          </div>
                        </div>

                        <div className="border-t border-white/10" />

                        {/* Actualidad */}
                        <div className="flex gap-3">
                          <div className="flex-shrink-0 w-14 text-center">
                            <span className="text-[#d4a853] font-display text-xl">Hoy</span>
                          </div>
                          <div className="flex-1">
                            <h4 className="text-[#d4a853] font-semibold text-sm mb-1">Servicio Continuo</h4>
                            <p className="text-white/60 text-xs leading-relaxed">
                              Con más de <span className="text-white">58 años de trayectoria</span>, el sindicato continúa 
                              comprometido con brindar un servicio de transporte seguro, confiable y eficiente 
                              a todos los habitantes y visitantes de Trinidad, la capital del Beni.
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Volver Button */}
                      <button
                        onClick={() => setIsHistoryOpen(false)}
                        className="w-full flex items-center justify-center gap-2 text-[#d4a853] text-sm hover:text-[#e5b964] transition-colors py-2"
                      >
                        <ChevronDown className="w-4 h-4 rotate-180" />
                        <span>Volver</span>
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Floating Badge */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-4 -left-4 glass-card px-4 py-3"
            >
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#10b981] animate-pulse" />
                <span className="text-sm text-white/70">Servicio Activo</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-[#d4a853]/30 flex justify-center pt-2"
        >
          <motion.div 
            animate={{ opacity: [1, 0], y: [0, 12] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 h-1.5 rounded-full bg-[#d4a853]"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}

// ============================================
// EXPANDABLE SECTION COMPONENT
// ============================================
interface ExpandableItemProps {
  title: string;
  subtitle: string;
  icon: React.ElementType;
  image: string;
  children: React.ReactNode;
  isOpen: boolean;
  onToggle: () => void;
  index: number;
  imagePosition?: 'center' | 'top';
}

function ExpandableItem({ title, subtitle, icon: Icon, image, children, isOpen, onToggle, index, imagePosition = 'center' }: ExpandableItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className={`rounded-2xl overflow-hidden transition-all duration-500 relative ${
        isOpen ? 'ring-1 ring-[#d4a853]/40' : ''
      }`}
    >
      {/* Background Image - covers entire card when expanded */}
      <div className="absolute inset-0">
        <img 
          src={image} 
          alt={title} 
          className={`w-full h-full object-cover ${imagePosition === 'top' ? 'object-top' : 'object-center'}`} 
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0e14]/90 via-[#0a0e14]/85 to-[#0a0e14]/95" />
      </div>

      {/* Header */}
      <button
        onClick={onToggle}
        className="w-full relative"
      >
        <div className="relative p-6 sm:p-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className={`w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-300 ${
              isOpen ? 'bg-[#d4a853] text-[#0a0e14]' : 'bg-white/8 text-[#d4a853]'
            }`}>
              <Icon className="w-7 h-7" />
            </div>
            <div className="text-left">
              <h3 className="text-xl sm:text-2xl font-bold text-white">{title}</h3>
              <p className="text-white/50 text-sm">{subtitle}</p>
            </div>
          </div>
          
          <motion.div
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.3 }}
            className={`w-10 h-10 rounded-full flex items-center justify-center ${
              isOpen ? 'bg-[#d4a853] text-[#0a0e14]' : 'bg-white/8 text-[#d4a853]'
            }`}
          >
            <ChevronDown className="w-5 h-5" />
          </motion.div>
        </div>
      </button>

      {/* Expandable Content */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            className="relative"
          >
            <div className="p-6 sm:p-8">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ============================================
// PARADAS SECTION
// ============================================
function ParadasSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const paradas = [
    {
      title: 'Parada Aeropuerto',
      subtitle: 'Aeropuerto Jorge Henrich Arauz de Trinidad',
      icon: Navigation,
      image: '/images/aeropuerto.jpeg',
      content: {
        descripcion: 'Servicio especializado para llegadas y salidas de vuelos. Contamos con unidades disponibles las 24 horas para garantizar tu traslado desde y hacia el aeropuerto.',
        servicios: ['Traslado directo al centro', 'Espera programada', 'Atención a turistas', 'Reservas anticipadas'],
        horario: '24 horas - Todos los días',
        telefono: '46-20008',
        ubicacion: 'Terminal de llegadas del Aeropuerto'
      }
    },
    {
      title: 'Parada Terminal de Buses',
      subtitle: 'Terminal de Buses Edmundo vaca Medrano',
      icon: MapPinned,
      image: '/images/terminal.jpeg',
      content: {
        descripcion: 'Atención continua para viajeros interdepartamentales. Conexión directa con todos los barrios de Trinidad y zonas aledañas.',
        servicios: ['Conexión a todos los barrios', 'Servicio express', 'Maletas seguras', 'Atención grupal'],
        horario: '5:00 AM - 11:00 PM',
        telefono: '46-20009',
        ubicacion: 'Terminal de buses, zona de taxis autorizados'
      }
    },
    {
      title: 'Parada Plaza Principal',
      subtitle: 'Plaza Principal José Ballivián',
      icon: MapPin,
      image: '/images/plaza%20principal.jpeg',
      content: {
        descripcion: 'Servicio permanente en el corazón de Trinidad. Punto de referencia histórico desde 1966, ubicado estratégicamente para atender a locales y visitantes.',
        servicios: ['Servicio inmediato', 'Rutas turísticas', 'Atención preferencial', 'Información local'],
        horario: '6:00 AM - 10:00 PM',
        telefono: '46-20008',
        ubicacion: 'AV. 6 de Agosto, frente a la Plaza Principal'
      }
    }
  ];

  return (
    <section id="paradas" className="py-24 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-[#3b82f6]/15 text-[#60a5fa] text-sm font-medium mb-4">
            Puntos de Atención
          </span>
          <h2 className="section-title mb-4">Nuestras Paradas</h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            Estamos presentes en puntos clave de Trinidad para ofrecer atención rápida, 
            segura y cercana para toda la población.
          </p>
        </motion.div>

        {/* Expandable Paradas */}
        <div className="space-y-4">
          {paradas.map((parada, index) => (
            <ExpandableItem
              key={parada.title}
              {...parada}
              isOpen={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? null : index)}
              index={index}
            >
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-[#d4a853] font-semibold mb-3 flex items-center gap-2">
                    <Shield className="w-5 h-5" />
                    Descripción del Servicio
                  </h4>
                  <p className="text-white/60 mb-6">{parada.content.descripcion}</p>
                  
                  <h4 className="text-[#d4a853] font-semibold mb-3 flex items-center gap-2">
                    <Star className="w-5 h-5" />
                    Servicios Disponibles
                  </h4>
                  <ul className="space-y-2">
                    {parada.content.servicios.map((servicio, i) => (
                      <li key={i} className="flex items-center gap-2 text-white/60">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#3b82f6]" />
                        {servicio}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="glass-card p-6">
                  <h4 className="text-[#d4a853] font-semibold mb-4">Información de Contacto</h4>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <Clock className="w-5 h-5 text-[#3b82f6]" />
                      <div>
                        <p className="text-sm text-white/40">Horario de Atención</p>
                        <p className="text-white">{parada.content.horario}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="w-5 h-5 text-[#3b82f6]" />
                      <div>
                        <p className="text-sm text-white/40">Teléfono</p>
                        <p className="text-white">{parada.content.telefono}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <MapPin className="w-5 h-5 text-[#3b82f6]" />
                      <div>
                        <p className="text-sm text-white/40">Ubicación Exacta</p>
                        <p className="text-white">{parada.content.ubicacion}</p>
                      </div>
                    </div>
                  </div>
                  
                  <a
                    href={`https://wa.me/59134620009?text=Hola, solicito servicio desde ${parada.title}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary w-full mt-6 flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>Solicitar desde aquí</span>
                  </a>
                </div>
              </div>
            </ExpandableItem>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================
// SERVICIOS SECTION
// ============================================
function ServiciosSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const servicios = [
    {
      title: 'Traslado Urbano Seguro',
      subtitle: 'Movilidad eficiente para tu día a día',
      icon: Car,
      image: 'https://images.unsplash.com/photo-1566008885218-90abf9200ddb?w=800&q=80',
      content: {
        descripcion: 'Nuestro servicio principal: traslados seguros y rápidos por toda la ciudad de Trinidad. Conductores capacitados y unidades en óptimas condiciones.',
        caracteristicas: ['Conductores profesionales', 'Unidades verificadas', 'Rutas optimizadas', 'Tarifas justas'],
        cobertura: 'Todos los barrios de Trinidad y zonas aledañas',
        tarifa: 'Desde Bs. 10 por carrera'
      }
    },
    {
      title: 'Servicio Programado',
      subtitle: 'Reserva tus carreras con anticipación',
      icon: Clock,
      image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800&q=80',
      content: {
        descripcion: '¿Necesitas un taxi a una hora específica? Programa tu servicio con nosotros y te garantizamos puntualidad absoluta.',
        caracteristicas: ['Reserva 24h antes', 'Confirmación vía WhatsApp', 'Puntualidad garantizada', 'Ideal para citas médicas'],
        cobertura: 'Trinidad y alrededores',
        tarifa: 'Tarifa regular + Bs. 5 por programación'
      }
    },
    {
      title: 'Atención Corporativa',
      subtitle: 'Soluciones de transporte para empresas',
      icon: Users,
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
      content: {
        descripcion: 'Ofrecemos convenios con empresas, instituciones y organizaciones para servicio de transporte regular de personal.',
        caracteristicas: ['Contratos mensuales', 'Facturación disponible', 'Múltiples unidades', 'Reportes de servicio'],
        cobertura: 'Según necesidad de la empresa',
        tarifa: 'Convenios personalizados'
      }
    },
    {
      title: 'Conducción Responsable',
      subtitle: 'Compromiso con la seguridad vial',
      icon: Shield,
      image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800&q=80',
      content: {
        descripcion: 'Todos nuestros conductores están capacitados en seguridad vial, primeros auxilios y atención al cliente. Tu seguridad es nuestra prioridad.',
        caracteristicas: ['Capacitación continua', 'Vehículos asegurados', 'GPS en unidades', 'Protocolos de seguridad'],
        cobertura: 'Todos nuestros servicios',
        tarifa: 'Incluido en todas las carreras'
      }
    }
  ];

  return (
    <section id="servicios" className="py-24 relative">
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-[#d4a853]/15 text-[#d4a853] text-sm font-medium mb-4">
            Propuesta de Valor
          </span>
          <h2 className="section-title mb-4">Nuestros Servicios</h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            Diseñamos un servicio confiable para que cada viaje sea seguro, 
            cómodo y adaptado a las necesidades de nuestra gente.
          </p>
        </motion.div>

        {/* Expandable Services */}
        <div className="space-y-4">
          {servicios.map((servicio, index) => (
            <ExpandableItem
              key={servicio.title}
              {...servicio}
              isOpen={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? null : index)}
              index={index}
            >
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-[#d4a853] font-semibold mb-3">Descripción</h4>
                  <p className="text-white/60 mb-6">{servicio.content.descripcion}</p>
                  
                  <h4 className="text-[#d4a853] font-semibold mb-3">Características</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {servicio.content.caracteristicas.map((caracteristica, i) => (
                      <div key={i} className="flex items-center gap-2 text-white/60 text-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#d4a853]" />
                        {caracteristica}
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="glass-card p-6">
                  <div className="space-y-4 mb-6">
                    <div>
                      <p className="text-sm text-white/40">Cobertura</p>
                      <p className="text-white">{servicio.content.cobertura}</p>
                    </div>
                  </div>
                  
                  <a
                    href="https://wa.me/59134620009"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary w-full flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>Consultar por este servicio</span>
                  </a>
                </div>
              </div>
            </ExpandableItem>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================
// DIRECTIVOS SECTION
// ============================================
function DirectivosSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const directivos = [
    {
      nombre: 'Ysrrael Vargas Guardia',
      cargo: 'Secretario General',
      icon: Users,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80',
      bio: 'Líder con más de 20 años de experiencia en el sector del transporte. Su visión ha modernizado el sindicato manteniendo los valores tradicionales.',
      responsabilidades: ['Gestión institucional', 'Representación sindical', 'Relaciones gubernamentales', 'Planificación estratégica'],
      contacto: 'secretario@taxigermanbusch.com'
    },
    {
      nombre: 'Baldemar Suarez Soliz',
      cargo: 'Secretario de Relaciones',
      icon: MessageCircle,
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=800&q=80',
      bio: 'Encargado de fortalecer los vínculos entre el sindicato, la comunidad y las instituciones. Su trabajo ha logrado importantes alianzas.',
      responsabilidades: ['Vinculación institucional', 'Relaciones públicas', 'Comunicación social', 'Eventos comunitarios'],
      contacto: 'relaciones@taxigermanbusch.com'
    },
    {
      nombre: 'Mario Gutierres Copa',
      cargo: 'Secretario de Hacienda',
      icon: Shield,
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800&q=80',
      bio: 'Responsable de la salud financiera del sindicato. Su gestión transparente ha garantizado la sostenibilidad de la organización.',
      responsabilidades: ['Administración financiera', 'Transparencia', 'Presupuesto anual', 'Auditorías internas'],
      contacto: 'hacienda@taxigermanbusch.com'
    },
    {
      nombre: 'Damian Suarez Garcia',
      cargo: 'Secretario de Conflictos',
      icon: Star,
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=800&q=80',
      bio: 'Especialista en resolución de conflictos y mediación. Su labor mantiene la armonía entre los afiliados y la comunidad.',
      responsabilidades: ['Resolución de conflictos', 'Mediación sindical', 'Defensa de derechos', 'Conciliación'],
      contacto: 'conflictos@taxigermanbusch.com'
    },
    {
      nombre: 'Jesus Tapia Roman',
      cargo: 'Secretario de Transportes',
      icon: Car,
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&q=80',
      bio: 'Experto en logística y operaciones de transporte. Coordina las flotas y optimiza los servicios para la comunidad.',
      responsabilidades: ['Coordinación operativa', 'Logística del servicio', 'Mantenimiento de flota', 'Capacitación de conductores'],
      contacto: 'transportes@taxigermanbusch.com'
    }
  ];

  return (
    <section id="directivos" className="py-24 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-[#3b82f6]/15 text-[#60a5fa] text-sm font-medium mb-4">
            Liderazgo Institucional
          </span>
          <h2 className="section-title mb-4">Nuestros Directivos</h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            Un equipo comprometido con representar a nuestros afiliados 
            y elevar la calidad del transporte en Trinidad.
          </p>
        </motion.div>

        {/* Expandable Directivos */}
        <div className="space-y-4">
          {directivos.map((directivo, index) => {
            const isOpen = openIndex === index;
            
            return (
              <motion.div
                key={directivo.nombre}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`rounded-2xl overflow-hidden transition-all duration-500 ${
                  isOpen ? 'ring-1 ring-[#d4a853]/40' : ''
                }`}
              >
                {/* Header - Siempre visible */}
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full glass-card p-4 sm:p-6 flex items-center justify-between hover:bg-white/5 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="text-left">
                      <h3 className="text-lg sm:text-xl font-bold text-white">{directivo.nombre}</h3>
                      <p className="text-[#60a5fa] text-sm">{directivo.cargo}</p>
                    </div>
                  </div>
                  
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      isOpen ? 'bg-[#d4a853] text-[#0a0e14]' : 'bg-white/8 text-[#d4a853]'
                    }`}
                  >
                    <ChevronDown className="w-5 h-5" />
                  </motion.div>
                </button>

                {/* Contenido Expandible - Tarjeta de Perfil */}
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: 'easeInOut' }}
                      className="bg-[#111827]/60 backdrop-blur-xl"
                    >
                      <div className="p-6 sm:p-8">
                        <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
                          {/* Profile Photo */}
                          <div className="flex-shrink-0">
                            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[#d4a853] to-[#3b82f6] p-[3px]">
                              <div className="w-full h-full rounded-full overflow-hidden">
                                <img 
                                  src={directivo.image} 
                                  alt={directivo.nombre}
                                  className="w-full h-full object-cover object-top"
                                />
                              </div>
                            </div>
                          </div>

                          {/* Info */}
                          <div className="flex-1 text-center md:text-left">
                            <h4 className="text-[#d4a853] font-semibold mb-3">Biografía</h4>
                            <p className="text-white/60 mb-6">{directivo.bio}</p>
                            
                            <h4 className="text-[#d4a853] font-semibold mb-3">Responsabilidades</h4>
                            <div className="flex flex-wrap justify-center md:justify-start gap-2 mb-6">
                              {directivo.responsabilidades.map((resp, i) => (
                                <span key={i} className="px-3 py-1 rounded-full bg-[#3b82f6]/15 text-[#60a5fa] text-sm">
                                  {resp}
                                </span>
                              ))}
                            </div>

                            {/* Contact */}
                            <div className="glass-card p-4 inline-flex items-center gap-3">
                              <Mail className="w-5 h-5 text-[#d4a853]" />
                              <div>
                                <p className="text-xs text-white/40">Correo de contacto</p>
                                <p className="text-white text-sm">{directivo.contacto}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ============================================
// GALERIA SECTION
// ============================================
function GaleriaSection() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<'todos' | 'fotos' | 'videos'>('todos');

  const items = [
    { type: 'foto', src: '/images/WhatsApp%20Image%202026-02-17%20at%2010.03.10%20AM.jpeg', title: 'Nuestra Flota', desc: 'Unidades modernas y seguras' },
    { type: 'foto', src: '/images/WhatsApp%20Image%202026-02-17%20at%2010.06.41%20AM.jpeg', title: 'Trabajo Diario', desc: 'Servicio en las calles de Trinidad' },
    { type: 'foto', src: '/images/WhatsApp%20Image%202026-02-17%20at%2010.06.41%20AM%20(1).jpeg', title: 'Atención al Cliente', desc: 'Siempre con una sonrisa' },
    { type: 'foto', src: '/images/WhatsApp%20Image%202026-02-17%20at%2010.06.41%20AM%20(2).jpeg', title: 'Rutas Urbanas', desc: 'Conectando la ciudad' },
    { type: 'foto', src: '/images/WhatsApp%20Image%202026-02-19%20at%2012.16.16%20AM.jpeg', title: 'Eventos Comunitarios', desc: 'Apoyando a Trinidad' },
    { type: 'foto', src: '/images/aeropuerto1.jpeg', title: 'Aeropuerto', desc: 'Servicio de traslado' },
    { type: 'foto', src: '/images/aeropuerto2.jpeg', title: 'Llegadas', desc: 'Esperando pasajeros' },
  ];

  const filteredItems = activeFilter === 'todos' ? items : items.filter(item => item.type === activeFilter);

  return (
    <section id="galeria" className="py-24 relative">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-[#d4a853]/15 text-[#d4a853] text-sm font-medium mb-4">
            Momentos Especiales
          </span>
          <h2 className="section-title mb-4">Galería de Viajes</h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            Compartimos fotos y videos de nuestro día a día, 
            nuestras rutas y los momentos que vivimos con la comunidad.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center gap-3 mb-10"
        >
          {[
            { key: 'todos', label: 'Todos', icon: Image },
            { key: 'fotos', label: 'Fotos', icon: Camera },
            { key: 'videos', label: 'Videos', icon: Video },
          ].map((filter) => (
            <button
              key={filter.key}
              onClick={() => setActiveFilter(filter.key as any)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all ${
                activeFilter === filter.key
                  ? 'bg-[#d4a853] text-[#0a0e14]'
                  : 'bg-white/[0.05] text-white/60 hover:bg-white/[0.08] hover:text-white'
              }`}
            >
              <filter.icon className="w-4 h-4" />
              {filter.label}
            </button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode='popLayout'>
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.02 }}
                onClick={() => setSelectedImage(item.src)}
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer"
              >
                <img 
                  src={item.src} 
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e14] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Overlay Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex items-center gap-2 mb-2">
                    {item.type === 'video' ? (
                      <Video className="w-5 h-5 text-[#d4a853]" />
                    ) : (
                      <Camera className="w-5 h-5 text-[#d4a853]" />
                    )}
                    <span className="text-xs text-[#d4a853] uppercase tracking-wider">{item.type}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white">{item.title}</h3>
                  <p className="text-white/60 text-sm">{item.desc}</p>
                </div>

                {/* Play Button for Videos */}
                {item.type === 'video' && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-[#d4a853]/90 flex items-center justify-center opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all">
                      <Video className="w-7 h-7 text-[#0a0e14] ml-1" />
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Upload CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <div className="glass-card inline-flex flex-col sm:flex-row items-center gap-4 p-6">
            <div className="w-12 h-12 rounded-xl bg-[#d4a853]/15 flex items-center justify-center">
              <Camera className="w-6 h-6 text-[#d4a853]" />
            </div>
            <div className="text-center sm:text-left">
              <h4 className="text-white font-semibold">¿Tienes fotos de tu viaje?</h4>
              <p className="text-white/50 text-sm">Compártelas con nosotros y aparecerán en la galería</p>
            </div>
            <a
              href="https://wa.me/59134620009?text=Hola, quiero compartir fotos de mi viaje"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary flex items-center gap-2"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Compartir</span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4"
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              src={selectedImage}
              alt="Ampliada"
              className="max-w-full max-h-[90vh] rounded-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

// ============================================
// CONTACTO SECTION
// ============================================
function ContactoSection() {
  const [formData, setFormData] = useState({ nombre: '', email: '', mensaje: '' });
  const [enviado, setEnviado] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEnviado(true);
    setTimeout(() => {
      setEnviado(false);
      setFormData({ nombre: '', email: '', mensaje: '' });
    }, 3000);
  };

  const contactMethods = [
    { icon: MessageCircle, label: 'WhatsApp', value: '+591 34620009', href: 'https://wa.me/59134620009', color: '#25d366' },
    { icon: Phone, label: 'Teléfono Fijo', value: '46-20008 / 46-20009', href: 'tel:+59134620008', color: '#d4a853' },
    { icon: Facebook, label: 'Facebook', value: '@taxigermanbusch', href: 'https://facebook.com/taxigermanbusch', color: '#1877f2' },
    { icon: Video, label: 'TikTok', value: '@taxi.german.busch', href: 'https://tiktok.com/@taxi.german.busch', color: '#ff0050' },
  ];

  return (
    <section id="contacto" className="py-24 relative">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-[#3b82f6]/15 text-[#60a5fa] text-sm font-medium mb-4">
            Contacto Directo
          </span>
          <h2 className="section-title mb-4">Estamos Listos para Atenderte</h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            Si necesitas movilidad segura y rápida en Trinidad, 
            contáctanos y te asignaremos un taxi de manera oportuna.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="glass-card-strong p-8">
              <h3 className="text-2xl font-bold text-white mb-6">Envíanos un Mensaje</h3>
              
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm text-white/50 mb-2">Nombre completo</label>
                  <Input
                    type="text"
                    value={formData.nombre}
                    onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                    placeholder="Tu nombre"
                    className="bg-white/[0.05] border-white/10 text-white placeholder:text-white/25 focus:border-[#d4a853] focus:ring-[#d4a853]/20"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm text-white/50 mb-2">Correo electrónico</label>
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="tu@email.com"
                    className="bg-white/[0.05] border-white/10 text-white placeholder:text-white/25 focus:border-[#d4a853] focus:ring-[#d4a853]/20"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm text-white/50 mb-2">Mensaje</label>
                  <Textarea
                    value={formData.mensaje}
                    onChange={(e) => setFormData({ ...formData, mensaje: e.target.value })}
                    placeholder="¿En qué podemos ayudarte?"
                    rows={4}
                    className="bg-white/[0.05] border-white/10 text-white placeholder:text-white/25 focus:border-[#d4a853] focus:ring-[#d4a853]/20 resize-none"
                    required
                  />
                </div>
                
                <Button
                  type="submit"
                  disabled={enviado}
                  className="w-full btn-primary disabled:opacity-70"
                >
                  {enviado ? (
                    <span className="flex items-center gap-2">
                      <Shield className="w-5 h-5" />
                      ¡Mensaje enviado!
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Mail className="w-5 h-5" />
                      Enviar Mensaje
                    </span>
                  )}
                </Button>
              </form>
            </div>
          </motion.div>

          {/* Contact Methods */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h3 className="text-2xl font-bold text-white mb-6">Otros Canales de Contacto</h3>
            
            {contactMethods.map((method, index) => (
              <motion.a
                key={method.label}
                href={method.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02, x: 5 }}
                className="glass-card p-5 flex items-center gap-4 group"
              >
                <div 
                  className="w-14 h-14 rounded-xl flex items-center justify-center transition-all group-hover:scale-110"
                  style={{ backgroundColor: `${method.color}15` }}
                >
                  <method.icon className="w-7 h-7" style={{ color: method.color }} />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-white/40">{method.label}</p>
                  <p className="text-white font-semibold text-lg">{method.value}</p>
                </div>
                <ArrowRight className="w-5 h-5 text-white/25 group-hover:text-[#d4a853] group-hover:translate-x-1 transition-all" />
              </motion.a>
            ))}

          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ============================================
// FOOTER
// ============================================
function Footer() {
  return (
    <footer className="relative py-16 border-t border-white/[0.05]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#d4a853] to-[#b8862a] flex items-center justify-center">
                <Car className="w-7 h-7 text-[#0a0e14]" />
              </div>
              <div>
                <p className="text-xs text-[#d4a853]/60 tracking-widest uppercase">Sindicato de Taxis</p>
                <p className="text-lg font-bold text-[#d4a853]">Tte. Gral. German Busch</p>
              </div>
            </div>
            <p className="text-white/50 max-w-md mb-6">
              Pioneros del Auto Transporte Beniano desde 1966. 
              Conectando a Trinidad con seguridad y compromiso.
            </p>
            <div className="flex gap-3">
              {[
                { icon: Facebook, href: 'https://facebook.com/taxigermanbusch' },
                { icon: Video, href: 'https://tiktok.com/@taxi.german.busch' },
                { icon: MessageCircle, href: 'https://wa.me/59134620009' },
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-xl bg-white/[0.05] flex items-center justify-center text-white/50 hover:text-[#d4a853] hover:bg-white/[0.08] transition-all"
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2">
              {['Inicio', 'Paradas', 'Servicios', 'Directivos', 'Galería', 'Contacto'].map((link) => (
                <li key={link}>
                  <a 
                    href={`#${link.toLowerCase()}`} 
                    className="text-white/50 hover:text-[#d4a853] transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contacto</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-white/50">
                <Phone className="w-4 h-4 text-[#d4a853]" />
                46-20008 / 46-20009
              </li>
              <li className="flex items-center gap-2 text-white/50">
                <MessageCircle className="w-4 h-4 text-[#25d366]" />
                +591 34620009
              </li>
              <li className="flex items-center gap-2 text-white/50">
                <MapPin className="w-4 h-4 text-[#3b82f6]" />
                Trinidad, Beni, Bolivia
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-white/[0.05] text-center">
          <p className="text-white/30 text-sm">
            © {new Date().getFullYear()} Sindicato de Taxis Tte. Gral. German Busch. 
            Todos los derechos reservados.
          </p>
        </div>
      </div>

      {/* WhatsApp Float */}
      <motion.a
        href="https://wa.me/59134620009"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.2 }}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-[#25d366] flex items-center justify-center shadow-lg shadow-[#25d366]/30 z-50 whatsapp-float-pulse"
      >
        <MessageCircle className="w-7 h-7 text-white" />
      </motion.a>
    </footer>
  );
}

// ============================================
// MAIN APP
// ============================================
function App() {
  return (
    <div className="min-h-screen text-white overflow-x-hidden">
      <AnimatedBackground />
      <Navbar />
      <main className="relative z-10">
        <HeroSection />
        <ParadasSection />
        <ServiciosSection />
        <DirectivosSection />
        <GaleriaSection />
        <ContactoSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
