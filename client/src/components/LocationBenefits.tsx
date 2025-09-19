import { MapPin, Clock, TrendingUp, Shield, Star, Sparkles } from "lucide-react";
import croquisImage from "@assets/Gemini_Generated_Image_aqaog7aqaog7aqao_1757796799438.png";
import { useState, useRef, useEffect } from "react";

interface LocationPoint {
  name: string;
  distance: string;
  time: string;
}

const locationPoints: LocationPoint[] = [
  { name: "Zoológico de GDL", distance: "1.7 km", time: "4 min" },
  { name: "Acceso GDL", distance: "1.2 km", time: "3 min" },
  { name: "Home Depot/Sam's Club", distance: "2.7 km", time: "5 min" },
  { name: "Estadio Jalisco", distance: "4.7 km", time: "8 min" },
  { name: "CUAAD UDG", distance: "4.7 km", time: "14 min" },
  { name: "Centro Guadalajara", distance: "8.6 km", time: "18 min" },
  { name: "Auditorio Telmex", distance: "9.9 km", time: "16 min" },
  { name: "Conjunto Santander", distance: "10 km", time: "17 min" },
];

const benefits = [
  {
    icon: MapPin,
    title: "Ubicación Privilegiada",
    description: "Cerca de las avenidas principales y a solo 3 minutos del Periférico"
  },
  {
    icon: TrendingUp,
    title: "Inversión Inteligente",
    description: "Huentitán es una de las zonas con mayor crecimiento gracias a proyectos como Arena Guadalajara"
  },
  {
    icon: Clock,
    title: "Conectividad Total",
    description: "Nuevas vías de acceso que te conectan fácilmente con toda la ciudad"
  },
  {
    icon: Shield,
    title: "Desarrollo Exclusivo",
    description: "Coto privado exclusivo con acceso controlado y seguridad 24/7"
  }
];

export default function LocationBenefits() {
  const [visibleNodes, setVisibleNodes] = useState<boolean[]>([]);
  const revealRefs = useRef<(HTMLDivElement | null)[]>([]);
  const sectionRef = useRef<HTMLElement | null>(null);
  const parallaxBgRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    let animationFrameId: number;
    let lastScrollY = window.scrollY;

    // Optimized parallax with accessibility support
    const handleParallax = () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      
      const scrolled = window.scrollY;
      
      if (Math.abs(scrolled - lastScrollY) > 1) {
        lastScrollY = scrolled;
        
        cancelAnimationFrame(animationFrameId);
        animationFrameId = requestAnimationFrame(() => {
          // Background elements parallax
          parallaxBgRefs.current.forEach((ref, index) => {
            if (ref) {
              const speed = (index + 1) * 0.1;
              ref.style.transform = `translateY(${scrolled * speed}px) translateZ(0)`;
            }
          });

          // Card 3D tilt on scroll proximity
          cardRefs.current.forEach((ref, index) => {
            if (ref && sectionRef.current) {
              const rect = ref.getBoundingClientRect();
              const sectionRect = sectionRef.current.getBoundingClientRect();
              
              // Calculate proximity to viewport center
              const cardCenter = rect.top + rect.height / 2;
              const viewportCenter = window.innerHeight / 2;
              const distance = Math.abs(cardCenter - viewportCenter);
              const maxDistance = window.innerHeight / 2;
              
              if (distance < maxDistance) {
                const proximity = 1 - (distance / maxDistance);
                const tiltX = (cardCenter - viewportCenter) * 0.02;
                const tiltY = proximity * 2;
                
                ref.style.transform = `perspective(1000px) rotateX(${tiltY}deg) rotateY(${tiltX}deg) translateZ(0)`;
              }
            }
          });
        });
      }
    };

    const observerOptions = {
      threshold: 0.2,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, entryIndex) => {
        if (entry.isIntersecting) {
          const element = entry.target as HTMLElement;
          element.classList.add('revealed');
          
          // Enhanced staggered reveal with 3D effects
          setTimeout(() => {
            element.classList.add(`reveal-up-stagger`);
          }, entryIndex * 100);
          
          // Get the node index for progressive reveal
          const nodeIndex = parseInt(element.dataset.nodeIndex || '0');
          setVisibleNodes(prev => {
            const newVisible = [...prev];
            newVisible[nodeIndex] = true;
            return newVisible;
          });
        }
      });
    }, observerOptions);

    // Observe all reveal elements
    revealRefs.current.forEach(ref => {
      if (ref) observer.observe(ref);
    });

    // Throttled scroll listener for parallax
    let ticking = false;
    const throttledScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handleParallax();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', throttledScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', throttledScroll);
      observer.disconnect();
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="py-20 bg-gradient-to-b from-background via-muted/20 to-background relative overflow-hidden perspective-cards" 
      id="ubicacion"
      data-testid="location-benefits-section"
    >
      {/* Enhanced Parallax Background */}
      <div className="absolute inset-0 opacity-5">
        <div 
          ref={(el) => parallaxBgRefs.current[0] = el}
          className="absolute top-20 left-10 w-32 h-32 bg-primary rounded-full blur-3xl parallax-slow gpu-accelerated"
        ></div>
        <div 
          ref={(el) => parallaxBgRefs.current[1] = el}
          className="absolute bottom-40 right-20 w-48 h-48 bg-secondary rounded-full blur-3xl parallax-ultra-slow gpu-accelerated"
        ></div>
        <div 
          ref={(el) => parallaxBgRefs.current[2] = el}
          className="absolute top-1/2 left-1/3 w-24 h-24 bg-gradient-radial from-primary/20 via-primary/10 to-transparent rounded-full blur-2xl parallax-medium gpu-accelerated"
        ></div>
      </div>

      <div className="max-w-6xl mx-auto px-6">
        {/* Editorial Hero */}
        <div className="text-center mb-12 scroll-reveal" ref={(el) => revealRefs.current[0] = el} data-node-index="0">
          <div className="inline-flex items-center space-x-3 mb-8">
            <Star className="w-6 h-6 text-primary animate-pulse" />
            <span className="font-display text-lg text-primary tracking-wide">El corazón de Huentitán, dentro de Guadalajara</span>
            <Star className="w-6 h-6 text-primary animate-pulse" />
          </div>
          
          <h2 className="font-display font-display-bold text-4xl md:text-6xl lg:text-7xl text-foreground mb-8 leading-tight signature-underline">
            El Corazón de
            <span className="block text-transparent bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text signature-underline">
              Huentitán
            </span>
          </h2>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed font-light">
            Donde la tranquilidad de un desarrollo exclusivo se encuentra con la conectividad de una ubicación privilegiada.
          </p>
        </div>

        {/* Benefits List - Left Aligned F-Pattern Layout */}
        <div className="max-w-4xl mx-auto">
          <div className="space-y-4">
            {benefits.map((benefit, index) => {
              const IconComponent = benefit.icon;
              const isVisible = visibleNodes[index + 1];
              
              return (
                <div 
                  key={index}
                  className={`group transition-all duration-700 ${
                    isVisible 
                      ? 'translate-y-0 opacity-100' 
                      : 'translate-y-4 opacity-0'
                  }`}
                  ref={(el) => revealRefs.current[index + 1] = el}
                  data-node-index={index + 1}
                  data-testid={`benefit-item-${index}`}
                >
                  <div 
                    ref={(el) => cardRefs.current[index] = el}
                    className="flex items-start space-x-6 p-6 glass-card rounded-2xl perspective-card magnetic-enhanced cursor-pointer gpu-accelerated"
                  >
                    {/* Enhanced Icon Bullet Point */}
                    <div className="flex-shrink-0 mt-1">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center group-hover:scale-110 transition-all duration-300 float-gentle">
                        <IconComponent className="w-6 h-6 text-primary" />
                      </div>
                    </div>
                    
                    {/* Content - Left Aligned */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-3 mb-3">
                        <h3 className="font-display font-display-bold text-xl md:text-2xl text-foreground">
                          {benefit.title}
                        </h3>
                        <div className="w-6 h-6 rounded-full bg-gradient-to-r from-primary to-secondary text-white text-xs font-bold flex items-center justify-center flex-shrink-0 leading-none">
                          <span className="relative" style={{ top: '0.5px' }}>{index + 1}</span>
                        </div>
                      </div>
                      
                      <p className="text-muted-foreground text-base md:text-lg leading-relaxed font-light">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Summary Card */}
          <div 
            className={`mt-6 p-8 bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10 rounded-2xl text-center transition-all duration-700 ${
              visibleNodes[benefits.length + 1] 
                ? 'translate-y-0 opacity-100' 
                : 'translate-y-4 opacity-0'
            }`}
            ref={(el) => revealRefs.current[benefits.length + 1] = el}
            data-node-index={benefits.length + 1}
            data-testid="benefits-summary"
          >
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Sparkles className="w-5 h-5 text-primary animate-pulse" />
              <span className="font-display font-semibold text-lg text-foreground">La Elección Inteligente</span>
              <Sparkles className="w-5 h-5 text-primary animate-pulse" />
            </div>
            <p className="text-muted-foreground leading-relaxed max-w-3xl mx-auto">
              Torrentera 2 combina la exclusividad de un desarrollo privado con la conectividad estratégica 
              que necesitas. Una inversión que crece contigo en el corazón de Huentitán.
            </p>
          </div>
        </div>

        {/* Map Integration */}
        <div className="mt-16 scroll-reveal" ref={(el) => revealRefs.current[benefits.length + 2] = el} data-node-index={benefits.length + 2}>
          <div className="text-center mb-10">
            <div className="inline-flex items-center space-x-3 mb-6">
              <MapPin className="w-6 h-6 text-primary animate-bounce" />
              <span className="font-display text-lg text-primary tracking-wide">CONECTIVIDAD TOTAL</span>
              <MapPin className="w-6 h-6 text-primary animate-bounce" />
            </div>
            
            <h3 className="font-display font-display-bold text-4xl md:text-5xl text-foreground mb-6 signature-underline">
              Todo a tu Alcance
            </h3>
            
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed font-light">
              Descubre la perfecta combinación entre exclusividad y accesibilidad en el corazón de Huentitán.
            </p>
          </div>

          <div className="glass-card rounded-3xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* Map Hero with Overlay - Más Compacto */}
              <div className="relative p-6">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                  <img 
                    src={croquisImage}
                    alt="Croquis de ubicación Torrentera 2"
                    className="w-full h-auto object-contain bg-gradient-to-br from-muted/20 to-secondary/10"
                    data-testid="location-map"
                  />
                  
                  {/* Floating Badge */}
                  <div className="absolute bottom-4 right-4 glass-card px-4 py-2 rounded-xl shadow-xl">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                      <div>
                        <p className="text-xs font-semibold text-foreground">Torrentera 2</p>
                        <p className="text-xs text-muted-foreground">Huentitán Alto</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Editorial Points Grid */}
              <div className="p-6">
                <h4 className="font-display font-display-bold text-2xl text-foreground mb-8 text-center">
                  Destinos Cercanos
                </h4>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {locationPoints.slice(0, 6).map((point, index) => (
                    <div 
                      key={index} 
                      className="group glass-card p-4 rounded-xl hover-elevate cursor-pointer transition-all duration-300"
                      data-testid={`location-point-${index}`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                            <MapPin className="w-5 h-5 text-primary" />
                          </div>
                          <div>
                            <p className="font-semibold text-foreground text-sm">{point.name}</p>
                            <div className="flex items-center space-x-2 text-xs text-muted-foreground mt-1">
                              <span>{point.distance}</span>
                              <div className="w-1 h-1 bg-muted-foreground/40 rounded-full"></div>
                              <div className="flex items-center space-x-1">
                                <Clock className="w-3 h-3" />
                                <span>{point.time}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* CTA Footer */}
                <div className="mt-8 p-6 bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10 rounded-xl text-center">
                  <p className="text-muted-foreground leading-relaxed">
                    <span className="font-semibold text-foreground">Ubicación estratégica:</span> 
                    Torrentera 2 te conecta con los principales destinos de Guadalajara, 
                    combinando la exclusividad de un desarrollo privado con la comodidad de tenerlo todo cerca.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}