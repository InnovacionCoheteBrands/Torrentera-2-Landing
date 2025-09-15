import { Button } from "@/components/ui/button";
import { useEffect, useRef, useState } from "react";
import aerialImage from "@assets/F-Exterior 1.0 noche_1757796330139.png";
import logoImage from "@assets/2 BLANCO PNG_1757795354845.png";

export default function Hero() {
  const parallaxRef = useRef<HTMLDivElement>(null);
  const revealRefs = useRef<(HTMLDivElement | null)[]>([]);
  const magneticRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [magneticPositions, setMagneticPositions] = useState<{ x: number; y: number }[]>([{x: 0, y: 0}, {x: 0, y: 0}]);

  const handleContactClick = () => {
    const contactSection = document.getElementById('contacto');
    contactSection?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleInfoClick = () => {
    const amenitiesSection = document.getElementById('amenidades');
    amenitiesSection?.scrollIntoView({ behavior: 'smooth' });
  };

  // Magnetic button effect
  const handleMouseMove = (e: MouseEvent, buttonIndex: number) => {
    const button = magneticRefs.current[buttonIndex];
    if (!button) return;

    const rect = button.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const deltaX = e.clientX - centerX;
    const deltaY = e.clientY - centerY;
    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
    
    // Attraction radius
    const attractionRadius = 100;
    
    if (distance < attractionRadius) {
      const strength = (attractionRadius - distance) / attractionRadius;
      const magneticX = deltaX * strength * 0.15;
      const magneticY = deltaY * strength * 0.15;
      
      setMagneticPositions(prev => {
        const newPositions = [...prev];
        newPositions[buttonIndex] = { x: magneticX, y: magneticY };
        return newPositions;
      });
    } else {
      setMagneticPositions(prev => {
        const newPositions = [...prev];
        newPositions[buttonIndex] = { x: 0, y: 0 };
        return newPositions;
      });
    }
  };

  useEffect(() => {
    // Parallax Effect
    const handleScroll = () => {
      if (parallaxRef.current) {
        const scrolled = window.pageYOffset;
        const speed = 0.5;
        parallaxRef.current.style.transform = `translateY(${scrolled * speed}px)`;
      }
    };

    // Magnetic buttons global mouse listener
    const handleGlobalMouseMove = (e: MouseEvent) => {
      magneticRefs.current.forEach((_, index) => {
        handleMouseMove(e, index);
      });
    };

    // Scroll Reveal Effect
    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    // Observe reveal elements
    revealRefs.current.forEach((ref) => {
      if (ref) {
        observer.observe(ref);
      }
    });

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleGlobalMouseMove, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleGlobalMouseMove);
      observer.disconnect();
    };
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden diagonal-divider">
      {/* Cinematic Background with Ken Burns Effect */}
      <div className="absolute inset-0 z-0">
        <div 
          ref={parallaxRef}
          className="w-full h-full overflow-hidden"
        >
          <img 
            src={aerialImage} 
            alt="Entrada principal Torrentera 2" 
            className="w-full h-full object-cover ken-burns scale-110"
          />
        </div>
        {/* Enhanced Gradient Overlay for Better Contrast */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/65 to-black/70"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/30"></div>
      </div>

      {/* Editorial Layout Container */}
      <div className="relative z-10 min-h-screen flex items-center py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column - Glass Card with Content */}
            <div className="lg:col-span-7 xl:col-span-6">
              <div 
                className="glass-card rounded-2xl p-8 lg:p-12 max-w-2xl scroll-reveal"
                ref={(el) => revealRefs.current[0] = el}
              >
                
                <h1 className="font-display-bold text-4xl md:text-5xl lg:text-6xl leading-tight text-white mb-6 signature-underline tracking-tighter">
                  CONSTRUYENDO TUS
                  <span className="block text-primary font-display italic">Sueños</span>
                </h1>
                
                <p className="text-xl lg:text-2xl text-gray-200 mb-8 leading-relaxed tracking-tight">
                  Regresa al lugar donde creciste y empieza a construir nuevas historias junto a las personas que más amas
                </p>

                {/* Magnetic Premium CTAs with Clear Hierarchy */}
                <div className="flex flex-col sm:flex-row gap-4 mb-8">
                  <Button 
                    ref={(el) => magneticRefs.current[0] = el}
                    size="lg" 
                    onClick={handleContactClick}
                    data-testid="button-contact-hero"
                    className="bg-primary hover:bg-primary/90 text-white text-lg font-semibold tracking-tight border border-primary-border magnetic-strong"
                    style={{
                      transform: `translate(${magneticPositions[0]?.x || 0}px, ${magneticPositions[0]?.y || 0}px)`,
                      transition: 'transform 0.15s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
                    }}
                  >
                    Solicitar Información
                  </Button>
                  
                  <Button 
                    ref={(el) => magneticRefs.current[1] = el}
                    size="lg" 
                    variant="ghost" 
                    onClick={handleInfoClick}
                    data-testid="button-info-hero"
                    className="border-2 border-primary text-primary hover:bg-primary/10 text-lg font-semibold tracking-tight backdrop-blur-sm magnetic"
                    style={{
                      transform: `translate(${magneticPositions[1]?.x || 0}px, ${magneticPositions[1]?.y || 0}px)`,
                      transition: 'transform 0.15s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
                    }}
                  >
                    Ver Amenidades
                  </Button>
                </div>

                <div className="text-primary/80 text-sm tracking-wider uppercase font-medium">
                  ✦ PREVENTA EXCLUSIVA • HUENTITÁN, GUADALAJARA ✦
                </div>
              </div>
            </div>

            {/* Right Column - Floating Metrics */}
            <div className="lg:col-span-5 xl:col-span-6 lg:pl-12">
              <div 
                className="space-y-8 scroll-reveal max-w-sm ml-auto mr-8" 
                ref={(el) => revealRefs.current[1] = el}
              >
                
                {/* Premium Stats Chips with Enhanced Spacing */}
                <div className="space-y-6">
                  <div className="glass-card-subtle rounded-xl p-8 hover-tilt group" data-testid="metric-terrenos">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-4xl font-display-bold text-white mb-1" data-testid="text-terrenos-count">82</div>
                        <div className="text-gray-300 text-sm tracking-wide" data-testid="text-terrenos-label">Terrenos Disponibles</div>
                      </div>
                      <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                        <svg className="w-6 h-6 text-primary" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z"/>
                        </svg>
                      </div>
                    </div>
                  </div>

                  <div className="glass-card-subtle rounded-xl p-8 hover-tilt group" data-testid="metric-casas">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-4xl font-display-bold text-white mb-1" data-testid="text-casas-count">5</div>
                        <div className="text-gray-300 text-sm tracking-wide" data-testid="text-casas-label">Casas Modelo</div>
                      </div>
                      <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                        <svg className="w-6 h-6 text-primary" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
                        </svg>
                      </div>
                    </div>
                  </div>

                  <div className="glass-card-subtle rounded-xl p-8 hover-tilt group hairline-gold" data-testid="metric-ubicacion">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-4xl font-display-bold text-primary mb-1" data-testid="text-periferico-time">3 min</div>
                        <div className="text-gray-300 text-sm tracking-wide" data-testid="text-periferico-label">Del Periférico</div>
                      </div>
                      <div className="w-12 h-12 rounded-full bg-primary/30 flex items-center justify-center group-hover:bg-primary/40 transition-colors">
                        <svg className="w-6 h-6 text-primary" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12,11.5A2.5,2.5 0 0,1 9.5,9A2.5,2.5 0 0,1 12,6.5A2.5,2.5 0 0,1 14.5,9A2.5,2.5 0 0,1 12,11.5M12,2A7,7 0 0,0 5,9C5,14.25 12,22 12,22C12,22 19,14.25 19,9A7,7 0 0,0 12,2Z"/>
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
          </div>
        </div>
      </div>

      {/* Elegant Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="glass-card rounded-full p-3 animate-bounce">
          <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
        
        {/* Hairline Gold Progress Line */}
        <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-px h-8 bg-gradient-to-b from-primary to-transparent mt-4"></div>
      </div>
    </section>
  );
}