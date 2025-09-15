import { useState, useRef, useEffect } from "react";
import { Star, Sparkles, Crown, Award, Lock, Tent, Leaf, Car, Shield, Flower2 } from "lucide-react";
import poolImage from "@assets/pool-torrentera.png";
import gymImage from "@assets/gym-torrentera.png";
import playgroundImage from "@assets/playground-torrentera.png";
import sportsImage from "@assets/sports-torrentera.png";

interface Amenity {
  title: string;
  description: string;
  image: string;
  features: string[];
  size: "hero" | "large" | "medium" | "small";
  position: { row: number; col: number; span?: { row?: number; col?: number }};
  icon?: any;
}

const amenities: Amenity[] = [
  {
    title: "Alberca Resort",
    description: "Experimenta el lujo de un resort privado en tu propio hogar con nuestra alberca de diseño contemporáneo.",
    image: poolImage,
    features: ["Diseño contemporáneo", "Área de descanso", "Paisajismo profesional", "Iluminación nocturna"],
    size: "hero",
    position: { row: 1, col: 1, span: { row: 2, col: 2 }},
    icon: Crown
  },
  {
    title: "Gimnasio Premium",
    description: "Mantente en forma en nuestro gimnasio de última generación.",
    image: gymImage,
    features: ["Equipamiento moderno", "Amplio espacio", "Iluminación natural"],
    size: "large", 
    position: { row: 1, col: 3 },
    icon: Award
  },
  {
    title: "Juegos Infantiles",
    description: "Un espacio seguro diseñado para los más pequeños.",
    image: playgroundImage,
    features: ["Equipamiento seguro", "Área techada", "Superficie anti-derrapante"],
    size: "medium",
    position: { row: 2, col: 3 },
    icon: Star
  },
  {
    title: "Cancha Deportiva",
    description: "Cancha multiusos profesional para basketball y fútbol.",
    image: sportsImage,
    features: ["Superficie sintética", "Iluminación LED", "Gradas espectadores"],
    size: "large",
    position: { row: 3, col: 1, span: { col: 2 }},
    icon: Sparkles
  }
];

const additionalFeatures = [
  { title: "Acceso Controlado 24/7", icon: Lock },
  { title: "Terraza de Eventos", icon: Tent },
  { title: "Áreas Verdes Extensas", icon: Leaf },
  { title: "Estacionamiento Visitas", icon: Car },
  { title: "Seguridad Privada", icon: Shield },
  { title: "Jardines Paisajísticos", icon: Flower2 }
];

export default function Amenities() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const revealRefs = useRef<(HTMLDivElement | null)[]>([]);
  const parallaxRefs = useRef<(HTMLDivElement | null)[]>([]);
  const floatingIconRefs = useRef<(HTMLDivElement | null)[]>([]);
  const orbitalRefs = useRef<(HTMLDivElement | null)[]>([]);
  const rafIds = useRef<{ floating?: number }>({});

  useEffect(() => {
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

    // Optimized floating animations with proper cleanup and accessibility
    const startFloatingAnimations = () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      
      const animate = () => {
        const time = Date.now() * 0.001;
        
        // Floating icons with gentle movement
        floatingIconRefs.current.forEach((ref, index) => {
          if (ref) {
            const floatY = Math.sin(time + index * 0.8) * 6;
            const floatX = Math.cos(time * 0.6 + index * 0.5) * 3;
            ref.style.transform = `translateY(${floatY}px) translateX(${floatX}px) translateZ(0)`;
          }
        });

        // Orbital movement for decorative elements
        orbitalRefs.current.forEach((ref, index) => {
          if (ref) {
            const angle = time * 0.5 + index * (Math.PI / 3);
            const radius = 12 + index * 4;
            const orbitalX = Math.cos(angle) * radius;
            const orbitalY = Math.sin(angle) * radius;
            ref.style.transform = `translateX(${orbitalX}px) translateY(${orbitalY}px) translateZ(0)`;
          }
        });

        rafIds.current.floating = requestAnimationFrame(animate);
      };
      rafIds.current.floating = requestAnimationFrame(animate);
    };

    revealRefs.current.forEach((ref) => {
      if (ref) {
        observer.observe(ref);
      }
    });

    startFloatingAnimations();
    
    return () => {
      observer.disconnect();
      // Critical: Cancel floating animation RAF
      if (rafIds.current.floating) {
        cancelAnimationFrame(rafIds.current.floating);
      }
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent, index: number) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 20;

    if (parallaxRefs.current[index]) {
      parallaxRefs.current[index]!.style.transform = `translateX(${x}px) translateY(${y}px) scale(1.05)`;
    }
  };

  const handleMouseLeave = (index: number) => {
    if (parallaxRefs.current[index]) {
      parallaxRefs.current[index]!.style.transform = 'translateX(0px) translateY(0px) scale(1)';
    }
  };

  return (
    <section className="py-24 bg-gradient-to-b from-muted/20 via-background to-muted/10 diagonal-divider-reverse relative overflow-hidden perspective-cards" id="amenidades">
      {/* Enhanced Floating Background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(45deg, hsl(var(--primary)) 25%, transparent 25%), linear-gradient(-45deg, hsl(var(--primary)) 25%, transparent 25%)',
          backgroundSize: '60px 60px',
          backgroundPosition: '0 0, 30px 30px'
        }}></div>
      </div>

      {/* Floating Orbital Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div 
          ref={(el) => orbitalRefs.current[0] = el}
          className="absolute top-1/4 left-1/6 w-3 h-3 bg-primary/30 rounded-full gpu-accelerated"
        ></div>
        <div 
          ref={(el) => orbitalRefs.current[1] = el}
          className="absolute top-2/3 right-1/4 w-2 h-2 bg-secondary/40 rounded-full gpu-accelerated"
        ></div>
        <div 
          ref={(el) => orbitalRefs.current[2] = el}
          className="absolute bottom-1/3 left-1/3 gpu-accelerated"
        >
          <Star className="w-4 h-4 text-primary/20" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Editorial Header */}
        <div 
          className="max-w-4xl mb-20 scroll-reveal"
          ref={(el) => revealRefs.current[0] = el}
        >
          <h2 className="font-display-bold text-5xl md:text-7xl text-secondary mb-6 signature-underline tracking-tighter leading-tight">
            Amenidades
            <span className="block text-primary font-display italic">Premium</span>
          </h2>
          
          <p className="text-xl lg:text-2xl text-muted-foreground leading-relaxed tracking-tight max-w-3xl">
            Todo está diseñado para que cada miembro de tu familia tenga un espacio donde disfrutar y relajarse. 
            Vive la experiencia de un resort privado en tu propio hogar.
          </p>
        </div>

        {/* Uniform Grid Layout */}
        <div className="relative mb-20">
          
          {/* 2x2 Uniform Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {amenities.map((amenity, index) => (
              <div 
                key={index}
                className="scroll-reveal"
                ref={(el) => revealRefs.current[index + 1] = el}
                onMouseMove={(e) => handleMouseMove(e, index)}
                onMouseLeave={() => { handleMouseLeave(index); setHoveredIndex(null); }}
                onMouseEnter={() => setHoveredIndex(index)}
                data-testid={`card-amenity-${index}`}
              >
                <div className="relative rounded-2xl overflow-hidden group cursor-pointer aspect-[4/3] h-80 lg:h-96">
                  <div 
                    ref={(el) => parallaxRefs.current[index] = el}
                    className="w-full h-full transition-transform duration-300 ease-out"
                  >
                    <img 
                      src={amenity.image} 
                      alt={amenity.title}
                      className="w-full h-full object-cover"
                      data-testid={`image-amenity-${index}`}
                    />
                  </div>
                  
                  {/* Consistent Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
                  
                  {/* Standardized Glass Caption */}
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="glass-card rounded-xl p-8 backdrop-blur-xl">
                      <div className="flex items-center space-x-3 mb-3">
                        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                          {amenity.icon && <amenity.icon className="w-5 h-5 text-primary" />}
                        </div>
                        <h3 className="font-display-bold text-2xl text-white" data-testid={`title-amenity-${index}`}>
                          {amenity.title}
                        </h3>
                      </div>
                      
                      <p className="text-gray-200 mb-4 leading-relaxed text-base" data-testid={`description-amenity-${index}`}>
                        {amenity.description}
                      </p>
                      
                      {hoveredIndex === index && (
                        <div className="grid grid-cols-1 gap-2 animate-in fade-in duration-300">
                          {amenity.features.map((feature, idx) => (
                            <div key={idx} className="flex items-center text-sm text-gray-300">
                              <Star className="w-3 h-3 mr-2 text-primary fill-current" />
                              {feature}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}

          </div>
        </div>

        {/* Premium Features Enhanced */}
        <div 
          className="scroll-reveal"
          ref={(el) => revealRefs.current[5] = el}
        >
          <h3 className="font-display text-3xl text-center mb-16 text-foreground signature-underline">
            Características Adicionales
          </h3>
          
          {/* Background Container */}
          <div className="bg-muted/30 rounded-3xl p-8 lg:p-12">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-10">
              {additionalFeatures.map((feature, index) => {
                const IconComponent = feature.icon;
                return (
                  <div 
                    key={index}
                    className="group cursor-pointer"
                    data-testid={`additional-feature-${index}`}
                  >
                    {/* Icon Container with Subtle Background */}
                    <div className="bg-background/60 backdrop-blur-sm rounded-2xl p-6 text-center hover-elevate transition-all duration-300 group-hover:bg-primary/5 border border-border/50">
                      <div className="mb-4 group-hover:scale-110 transition-transform duration-300">
                        <div className="w-12 h-12 rounded-full bg-primary/10 mx-auto flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                          <IconComponent className="w-6 h-6 text-primary" />
                        </div>
                      </div>
                      <p className="text-base font-semibold text-foreground leading-tight" data-testid={`feature-title-${index}`}>
                        {feature.title}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Signature Hairline */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-32 h-px bg-gradient-to-r from-transparent via-primary to-transparent"></div>
    </section>
  );
}