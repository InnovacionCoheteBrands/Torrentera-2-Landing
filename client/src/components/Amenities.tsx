import { useState, useRef, useEffect } from "react";
import { 
  Star, Sparkles, Crown, Award, Lock, Tent, Leaf, Car, Shield, Flower2,
  Clock, Users, MapPin, Info, Camera, Calendar, Phone, ChevronDown, 
  ChevronUp, Eye, Maximize2, Check, X, Wifi, TreePine, Building2
} from "lucide-react";
import poolImage from "@assets/pool-torrentera.png";
import gymImage from "@assets/F-Gym 1.0 (1)_1758305253502.png";
import playgroundImage from "@assets/F-Parque 1.0 noche_1757796012276.png";
import sportsImage from "@assets/sports-torrentera.png";
import terraceImage from "@assets/Terraza 3 noche (1)_1758305118345.png";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

interface SimpleAmenity {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  features: string[];
  icon: any;
  size: "hero" | "large" | "medium" | "small";
  position: { row: number; col: number; span?: { row?: number; col?: number }};
}

const amenities: SimpleAmenity[] = [
  {
    id: "pool",
    title: "Alberca Resort",
    subtitle: "Experiencia de Resort Privado",
    description: "El corazón de nuestra comunidad y el lugar perfecto para refrescarte, relajarte y crear recuerdos inolvidables con tu familia.",
    image: poolImage,
    features: ["Diseño contemporáneo", "Área de descanso", "Paisajismo profesional", "Iluminación nocturna"],
    size: "hero",
    position: { row: 1, col: 1, span: { row: 2, col: 2 }},
    icon: Crown
  },
  {
    id: "gym",
    title: "Gimnasio Premium",
    subtitle: "Equipamiento de Última Generación",
    description: "Mantente en forma en nuestro gimnasio de última generación, equipado para que cumplas todas tus metas de bienestar.",
    image: gymImage,
    features: ["Equipamiento moderno", "Amplio espacio", "Iluminación natural", "Aire acondicionado"],
    size: "large", 
    position: { row: 1, col: 3 },
    icon: Award
  },
  {
    id: "playground",
    title: "Juegos Infantiles",
    subtitle: "Diversión Segura para los Pequeños",
    description: "Un espacio seguro y divertido, diseñado para que los más pequeños de la familia puedan jugar, explorar y hacer nuevos amigos.",
    image: playgroundImage,
    features: ["Equipamiento seguro", "Superficie anti-derrapante", "Iluminación LED"],
    size: "medium",
    position: { row: 2, col: 3 },
    icon: Star
  },
  {
    id: "sports",
    title: "Cancha de Usos Múltiples",
    subtitle: "Espacio Versátil",
    description: "Ideal para un partido de fútbol o básquetbol. Fomenta un estilo de vida activo y la convivencia entre vecinos.",
    image: sportsImage,
    features: ["Superficie profesional", "Iluminación LED", "Marcadores digitales"],
    size: "small",
    position: { row: 3, col: 1 },
    icon: Sparkles
  },
  {
    id: "terrace",
    title: "Terraza Premium",
    subtitle: "Área de Esparcimiento",
    description: "El espacio perfecto para tus eventos. Celebra tus momentos especiales en un ambiente exclusivo y con todas las comodidades.",
    image: terraceImage,
    features: ["Área de terraza especificada", "Vista panorámica", "Espacio para eventos", "Ambiente climatizado"],
    size: "medium",
    position: { row: 3, col: 2 },
    icon: Building2
  }
];

const additionalFeatures = [
  { title: "Seguridad 24/7", icon: Shield },
  { title: "Estacionamiento", icon: Car },
  { title: "WiFi Gratuito", icon: Wifi },
  { title: "Áreas Verdes", icon: TreePine },
  { title: "Mantenimiento", icon: Leaf },
  { title: "Eventos Privados", icon: Tent }
];

export default function Amenities() {
  const [expandedAmenities, setExpandedAmenities] = useState<Set<string>>(new Set());
  const [selectedAmenity, setSelectedAmenity] = useState<SimpleAmenity | null>(null);
  const [lightboxImage, setLightboxImage] = useState<{ url: string; alt: string; caption?: string } | null>(null);
  
  // Animation refs
  const revealRefs = useRef<(HTMLElement | null)[]>([]);
  const parallaxRefs = useRef<(HTMLElement | null)[]>([]);
  const orbitalRefs = useRef<(HTMLElement | null)[]>([]);
  const rafIds = useRef<{ floating?: number }>({});

  // Simplified reveal animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in', 'fade-in', 'slide-in-from-bottom-4');
            entry.target.classList.remove('opacity-0');
          }
        });
      },
      { threshold: 0.1, rootMargin: '50px' }
    );

    revealRefs.current.forEach(ref => {
      if (ref) {
        ref.classList.add('opacity-0');
        observer.observe(ref);
      }
    });

    return () => observer.disconnect();
  }, []);

  const handleAmenityExpand = (amenityId: string, expanded: boolean) => {
    setExpandedAmenities(prev => {
      const newSet = new Set(prev);
      if (expanded) {
        newSet.add(amenityId);
      } else {
        newSet.delete(amenityId);
      }
      return newSet;
    });
  };

  const handleImageClick = (amenity: SimpleAmenity) => {
    setLightboxImage({
      url: amenity.image,
      alt: amenity.title,
      caption: amenity.subtitle
    });
  };

  const getGridItemClasses = (amenity: SimpleAmenity) => {
    const base = "relative group cursor-pointer rounded-2xl overflow-hidden transition-all duration-500 hover-elevate";
    
    switch (amenity.size) {
      case "hero":
        return `${base} md:col-span-2 md:row-span-2 h-[400px] md:h-[500px]`;
      case "large":
        return `${base} md:col-span-1 md:row-span-2 h-[400px] md:h-[500px]`;
      case "medium":
        return `${base} md:col-span-1 md:row-span-1 h-[240px]`;
      case "small":
        return `${base} md:col-span-1 md:row-span-1 h-[240px]`;
      default:
        return `${base} h-[240px]`;
    }
  };

  return (
    <section className="py-16 bg-gradient-to-b from-muted/20 via-background to-muted/10 relative overflow-hidden" id="amenidades">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(45deg, hsl(var(--primary)) 25%, transparent 25%), linear-gradient(-45deg, hsl(var(--primary)) 25%, transparent 25%)',
          backgroundSize: '60px 60px',
          backgroundPosition: '0 0, 30px 30px'
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="max-w-4xl mb-16 scroll-reveal" ref={(el) => revealRefs.current[0] = el}>
          <div className="inline-flex items-center space-x-3 mb-8">
            <Star className="w-6 h-6 text-primary animate-pulse" />
            <span className="font-display text-lg text-primary tracking-wide uppercase">Experiencia Premium</span>
            <Star className="w-6 h-6 text-primary animate-pulse" />
          </div>
          
          <h2 className="font-display-bold text-5xl md:text-7xl text-secondary mb-8 signature-underline tracking-tighter leading-tight">
            Un Resort Privado en tu
            <span className="block text-primary font-display italic">Propio Hogar</span>
          </h2>
          
          <p className="text-xl lg:text-2xl text-muted-foreground leading-relaxed max-w-4xl mx-auto tracking-tight">
            Todo está diseñado para que cada miembro de tu familia tenga un espacio donde disfrutar y relajarse. Vive la experiencia de un resort sin salir de la exclusividad de tu coto.
          </p>
        </div>

        {/* Amenities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {amenities.map((amenity, index) => {
            const IconComponent = amenity.icon;
            const isExpanded = expandedAmenities.has(amenity.id);
            
            return (
              <div 
                key={amenity.id}
                className={getGridItemClasses(amenity)}
                ref={(el) => revealRefs.current[index + 1] = el}
                onClick={() => handleAmenityExpand(amenity.id, !isExpanded)}
                data-testid={`amenity-card-${amenity.id}`}
              >
                {/* Background Image */}
                <div className="absolute inset-0">
                  <img 
                    src={amenity.image}
                    alt={amenity.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
                </div>

                {/* Content Overlay */}
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <div className="text-white space-y-3">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center backdrop-blur-sm">
                        <IconComponent className="w-5 h-5 text-primary" />
                      </div>
                      <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                        {amenity.size === "hero" ? "Principal" : "Premium"}
                      </Badge>
                    </div>
                    
                    <h3 className="text-2xl font-bold text-white leading-tight">
                      {amenity.title}
                    </h3>
                    
                    <p className="text-sm text-gray-300 leading-relaxed">
                      {amenity.subtitle}
                    </p>

                    {/* Features (shown when expanded) */}
                    {isExpanded && (
                      <div className="mt-4 space-y-2 animate-in fade-in duration-300">
                        <p className="text-sm text-gray-300 leading-relaxed">
                          {amenity.description}
                        </p>
                        <div className="grid grid-cols-1 gap-2">
                          {amenity.features.map((feature, idx) => (
                            <div key={idx} className="flex items-center text-sm text-gray-300">
                              <Check className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                              {feature}
                            </div>
                          ))}
                        </div>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="mt-3 bg-white/10 border-white/30 text-white hover:bg-white/20"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleImageClick(amenity);
                          }}
                          data-testid={`amenity-view-${amenity.id}`}
                        >
                          <Eye className="w-4 h-4 mr-2" />
                          Ver Detalle
                        </Button>
                      </div>
                    )}

                    {/* Expand Indicator */}
                    <div className="flex items-center justify-between mt-3">
                      <span className="text-xs text-gray-400">
                        {isExpanded ? 'Contraer' : 'Expandir'}
                      </span>
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4 text-primary" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-primary" />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Additional Features */}
        <div className="scroll-reveal" ref={(el) => revealRefs.current[5] = el}>
          <h3 className="font-display text-3xl text-center mb-16 text-foreground signature-underline">
            Características Adicionales
          </h3>
          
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

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50" onClick={() => setLightboxImage(null)}>
          <div className="relative max-w-4xl max-h-[90vh]">
            <img 
              src={lightboxImage.url}
              alt={lightboxImage.alt}
              className="max-w-full max-h-full object-contain rounded-lg"
            />
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-4 right-4 bg-black/50 text-white hover:bg-black/70"
              onClick={() => setLightboxImage(null)}
            >
              <X className="w-6 h-6" />
            </Button>
            {lightboxImage.caption && (
              <p className="absolute bottom-4 left-4 right-4 text-white text-center bg-black/50 rounded-lg p-2">
                {lightboxImage.caption}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Signature Hairline */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-32 h-px bg-gradient-to-r from-transparent via-primary to-transparent"></div>
    </section>
  );
}