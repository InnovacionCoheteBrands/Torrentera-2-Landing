import { useState, useRef, useEffect } from "react";
import { Star, Sparkles, Crown, Award, Lock, Tent, Leaf, Car, Shield, Flower2 } from "lucide-react";
import poolImage from "@assets/Terraza 8 noche_1757796915951.png";
import gymImage from "@assets/Admin-gym noche_1757796027575.png";
import playgroundImage from "@assets/Terraza 8 noche (1)_1757795988063.png";
import sportsImage from "@assets/Cancha noche_1757796950472.png";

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

    revealRefs.current.forEach((ref) => {
      if (ref) {
        observer.observe(ref);
      }
    });

    return () => observer.disconnect();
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
    <section className="py-24 bg-gradient-to-b from-muted/20 via-background to-muted/10 diagonal-divider-reverse relative overflow-hidden" id="amenidades">
      {/* Sophisticated Background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(45deg, hsl(var(--primary)) 25%, transparent 25%), linear-gradient(-45deg, hsl(var(--primary)) 25%, transparent 25%)',
          backgroundSize: '60px 60px',
          backgroundPosition: '0 0, 30px 30px'
        }}></div>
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

        {/* Pinterest-style Asymmetric Mosaic */}
        <div className="relative mb-20">
          
          {/* CSS Grid Masonry Alternative */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-min">
            
            {/* Hero Amenity - Alberca (Spans 2x2) */}
            <div 
              className="lg:col-span-2 lg:row-span-2 scroll-reveal"
              ref={(el) => revealRefs.current[1] = el}
              onMouseMove={(e) => handleMouseMove(e, 0)}
              onMouseLeave={() => { handleMouseLeave(0); setHoveredIndex(null); }}
              onMouseEnter={() => setHoveredIndex(0)}
              data-testid="card-amenity-0"
            >
              <div className="relative rounded-2xl overflow-hidden group cursor-pointer h-96 lg:h-full min-h-[500px]">
                <div 
                  ref={(el) => parallaxRefs.current[0] = el}
                  className="w-full h-full transition-transform duration-300 ease-out"
                >
                  <img 
                    src={amenities[0].image} 
                    alt={amenities[0].title}
                    className="w-full h-full object-cover"
                    data-testid="image-amenity-0"
                  />
                </div>
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
                
                {/* Floating Glass Caption */}
                <div className="absolute bottom-8 left-8 right-8">
                  <div className="glass-card rounded-xl p-6 backdrop-blur-xl">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                          <Crown className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-display-bold text-2xl text-white mb-1" data-testid="title-amenity-0">
                            {amenities[0].title}
                          </h3>
                          <div className="glass-card rounded-full px-3 py-1 inline-block">
                            <span className="text-xs text-primary font-semibold tracking-wide">PRINCIPAL</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <p className="text-gray-200 mb-4 leading-relaxed" data-testid="description-amenity-0">
                      {amenities[0].description}
                    </p>
                    
                    {hoveredIndex === 0 && (
                      <div className="grid grid-cols-2 gap-2 animate-in fade-in duration-300">
                        {amenities[0].features.map((feature, idx) => (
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

            {/* Gimnasio - Large */}
            <div 
              className="lg:col-span-1 scroll-reveal"
              ref={(el) => revealRefs.current[2] = el}
              onMouseMove={(e) => handleMouseMove(e, 1)}
              onMouseLeave={() => { handleMouseLeave(1); setHoveredIndex(null); }}
              onMouseEnter={() => setHoveredIndex(1)}
              data-testid="card-amenity-1"
            >
              <div className="relative rounded-xl overflow-hidden group cursor-pointer h-80">
                <div 
                  ref={(el) => parallaxRefs.current[1] = el}
                  className="w-full h-full transition-transform duration-300 ease-out"
                >
                  <img 
                    src={amenities[1].image} 
                    alt={amenities[1].title}
                    className="w-full h-full object-cover"
                    data-testid="image-amenity-1"
                  />
                </div>
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="glass-card rounded-lg p-4">
                    <div className="flex items-center space-x-3 mb-3">
                      <Award className="w-5 h-5 text-primary" />
                      <h4 className="font-display text-lg text-white" data-testid="title-amenity-1">{amenities[1].title}</h4>
                    </div>
                    
                    {hoveredIndex === 1 && (
                      <p className="text-sm text-gray-200 animate-in fade-in duration-300" data-testid="description-amenity-1">
                        {amenities[1].description}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Juegos Infantiles - Medium */}
            <div 
              className="lg:col-span-1 scroll-reveal"
              ref={(el) => revealRefs.current[3] = el}
              onMouseMove={(e) => handleMouseMove(e, 2)}
              onMouseLeave={() => { handleMouseLeave(2); setHoveredIndex(null); }}
              onMouseEnter={() => setHoveredIndex(2)}
              data-testid="card-amenity-2"
            >
              <div className="relative rounded-xl overflow-hidden group cursor-pointer h-64">
                <div 
                  ref={(el) => parallaxRefs.current[2] = el}
                  className="w-full h-full transition-transform duration-300 ease-out"
                >
                  <img 
                    src={amenities[2].image} 
                    alt={amenities[2].title}
                    className="w-full h-full object-cover"
                    data-testid="image-amenity-2"
                  />
                </div>
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="glass-card rounded-lg p-3">
                    <div className="flex items-center space-x-2 mb-2">
                      <Star className="w-4 h-4 text-primary" />
                      <h4 className="font-display text-sm text-white" data-testid="title-amenity-2">{amenities[2].title}</h4>
                    </div>
                    
                    {hoveredIndex === 2 && (
                      <p className="text-xs text-gray-200 animate-in fade-in duration-300" data-testid="description-amenity-2">
                        {amenities[2].description}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Cancha Deportiva - Wide */}
            <div 
              className="lg:col-span-2 scroll-reveal"
              ref={(el) => revealRefs.current[4] = el}
              onMouseMove={(e) => handleMouseMove(e, 3)}
              onMouseLeave={() => { handleMouseLeave(3); setHoveredIndex(null); }}
              onMouseEnter={() => setHoveredIndex(3)}
              data-testid="card-amenity-3"
            >
              <div className="relative rounded-xl overflow-hidden group cursor-pointer h-72">
                <div 
                  ref={(el) => parallaxRefs.current[3] = el}
                  className="w-full h-full transition-transform duration-300 ease-out"
                >
                  <img 
                    src={amenities[3].image} 
                    alt={amenities[3].title}
                    className="w-full h-full object-cover"
                    data-testid="image-amenity-3"
                  />
                </div>
                
                <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent"></div>
                
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="glass-card rounded-lg p-5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <Sparkles className="w-5 h-5 text-primary" />
                        <h4 className="font-display text-lg text-white" data-testid="title-amenity-3">{amenities[3].title}</h4>
                      </div>
                      
                      {hoveredIndex === 3 && (
                        <div className="glass-card rounded-full px-3 py-1 animate-in fade-in duration-300">
                          <span className="text-xs text-primary font-semibold">PROFESIONAL</span>
                        </div>
                      )}
                    </div>
                    
                    {hoveredIndex === 3 && (
                      <p className="text-sm text-gray-200 mt-3 animate-in fade-in duration-300" data-testid="description-amenity-3">
                        {amenities[3].description}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Premium Features Carousel */}
        <div 
          className="scroll-reveal"
          ref={(el) => revealRefs.current[5] = el}
        >
          <h3 className="font-display text-3xl text-center mb-12 text-foreground signature-underline">
            Características Adicionales
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {additionalFeatures.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div 
                  key={index}
                  className="glass-card rounded-xl p-6 text-center hover-tilt group cursor-pointer"
                  data-testid={`additional-feature-${index}`}
                >
                  <div className="mb-4 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="w-8 h-8 text-primary mx-auto" />
                  </div>
                  <p className="text-sm font-semibold text-foreground leading-tight" data-testid={`feature-title-${index}`}>
                    {feature.title}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Signature Hairline */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-32 h-px bg-gradient-to-r from-transparent via-primary to-transparent"></div>
    </section>
  );
}