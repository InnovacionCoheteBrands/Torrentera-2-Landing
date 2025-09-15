import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useState, useRef, useEffect } from "react";
import { Home, Square, Check, Star } from "lucide-react";
import houseImage from "@assets/house-torrentera.png";
import lotImage from "@assets/aerial-torrentera.png";

interface Property {
  type: "casa" | "terreno";
  title: string;
  size: string;
  construction?: string;
  features: string[];
  price: string;
  available: number;
  highlight?: boolean;
}

const properties: Property[] = [
  {
    type: "casa",
    title: "Casas Torrentera 2",
    size: "95-127m²",
    construction: "130m² construcción", 
    features: ["2-3 Recámaras", "2.5 Baños", "Sala-Comedor", "Cocina Integral", "Patio Trasero", "Estacionamiento"],
    price: "Desde $2,950,000",
    available: 5,
    highlight: true
  },
  {
    type: "terreno",
    title: "Terrenos Residenciales",
    size: "120-200m²",
    features: ["Servicios Completos", "Listo para Construir", "Acceso Pavimentado", "Drenaje", "Electricidad", "Agua Potable"],
    price: "Desde $890,000",
    available: 82
  }
];

export default function Properties() {
  const [activeFilter, setActiveFilter] = useState<"casas" | "terrenos" | "todos">("todos");
  const revealRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const filterRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const rafIds = useRef<{ magnetic?: number; cardTilt?: number }>({});

  const handleMoreInfo = (propertyType: string) => {
    const contactSection = document.getElementById('contacto');
    contactSection?.scrollIntoView({ behavior: 'smooth' });
  };

  const filteredProperties = properties.filter(property => {
    if (activeFilter === "todos") return true;
    if (activeFilter === "casas") return property.type === "casa";
    if (activeFilter === "terrenos") return property.type === "terreno";
    return true;
  });

  // Optimized magnetic filter button effect with direct CSS transforms
  const handleFilterMouseMove = (e: MouseEvent, buttonIndex: number) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    
    const button = filterRefs.current[buttonIndex];
    if (!button) return;

    const rect = button.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const deltaX = e.clientX - centerX;
    const deltaY = e.clientY - centerY;
    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
    
    const attractionRadius = 80;
    
    if (distance < attractionRadius) {
      const strength = (attractionRadius - distance) / attractionRadius;
      const magneticX = deltaX * strength * 0.1;
      const magneticY = deltaY * strength * 0.1;
      
      // Direct CSS transform for better performance
      button.style.transform = `translate(${magneticX}px, ${magneticY}px)`;
    } else {
      button.style.transform = 'translate(0px, 0px)';
    }
  };

  useEffect(() => {
    let animationFrameId: number;

    // Enhanced scroll reveal with 3D effects
    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry, entryIndex) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          
          // Add 3D reveal effects
          setTimeout(() => {
            entry.target.classList.add('reveal-3d');
          }, entryIndex * 100);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    // Optimized 3D Card tilt with accessibility support
    const handleCardTilt = () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      
      cancelAnimationFrame(animationFrameId);
      animationFrameId = requestAnimationFrame(() => {
        cardRefs.current.forEach((ref, index) => {
          if (ref) {
            const rect = ref.getBoundingClientRect();
            const cardCenter = rect.top + rect.height / 2;
            const viewportCenter = window.innerHeight / 2;
            const distance = Math.abs(cardCenter - viewportCenter);
            const maxDistance = window.innerHeight / 2;
            
            if (distance < maxDistance) {
              const proximity = 1 - (distance / maxDistance);
              const tiltX = (cardCenter - viewportCenter) * 0.01;
              const tiltY = proximity * 1.5;
              
              ref.style.transform = `perspective(1200px) rotateX(${tiltY}deg) rotateY(${tiltX}deg) translateZ(0)`;
            }
          }
        });
      });
    };

    // Magnetic filter buttons global mouse listener
    const handleGlobalMouseMove = (e: MouseEvent) => {
      filterRefs.current.forEach((_, index) => {
        handleFilterMouseMove(e, index);
      });
    };

    revealRefs.current.forEach((ref) => {
      if (ref) {
        observer.observe(ref);
      }
    });

    // Throttled scroll listener
    let ticking = false;
    const throttledScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handleCardTilt();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', throttledScroll, { passive: true });
    window.addEventListener('mousemove', handleGlobalMouseMove, { passive: true });

    return () => {
      window.removeEventListener('scroll', throttledScroll);
      window.removeEventListener('mousemove', handleGlobalMouseMove);
      observer.disconnect();
      cancelAnimationFrame(animationFrameId);
      
      // Critical: Cancel all RAF operations
      if (rafIds.current.magnetic) {
        cancelAnimationFrame(rafIds.current.magnetic);
      }
      if (rafIds.current.cardTilt) {
        cancelAnimationFrame(rafIds.current.cardTilt);
      }
    };
  }, []);

  return (
    <section className="py-24 bg-gradient-to-b from-background via-muted/20 to-background diagonal-divider-reverse relative overflow-hidden perspective-cards" id="propiedades">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, hsl(var(--primary)) 1px, transparent 0)',
          backgroundSize: '32px 32px'
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Editorial Header */}
        <div 
          className="max-w-4xl mb-20 scroll-reveal"
          ref={(el) => revealRefs.current[0] = el}
        >
          <h2 className="font-display-bold text-5xl md:text-7xl text-secondary mb-6 signature-underline tracking-tighter leading-tight">
            Haciendo Realidad
            <span className="block text-primary font-display italic">tus Sueños</span>
          </h2>
          
          <p className="text-xl lg:text-2xl text-muted-foreground leading-relaxed max-w-3xl tracking-tight">
            T2 tendrá un total de 82 terrenos y una casa club con amenidades exclusivas para los residentes. 
            La proporción adecuada en dimensiones, espacios y distribución colocan a nuestras casas en una categoría muy especial.
          </p>
        </div>

        {/* Premium Toggle Filter - Enhanced Size and Visibility */}
        <div 
          className="flex justify-center mb-16 scroll-reveal"
          ref={(el) => revealRefs.current[1] = el}
        >
          <div className="glass-card rounded-full p-3 inline-flex gap-2">
            <button
              ref={(el) => filterRefs.current[0] = el}
              onClick={() => setActiveFilter("todos")}
              data-testid="filter-todos"
              className={`px-10 py-4 rounded-full text-base font-semibold tracking-wide transition-all duration-300 magnetic-enhanced gpu-accelerated ${
                activeFilter === "todos" 
                  ? "bg-primary text-primary-foreground shadow-xl scale-105 border-2 border-primary" 
                  : "text-muted-foreground bg-background/50 hover:bg-background hover:text-foreground border-2 border-transparent hover:border-border hover-elevate"
              }`}
              style={{
                transition: 'transform 0.15s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
              }}
            >
              Ver Todos
            </button>
            <button
              ref={(el) => filterRefs.current[1] = el}
              onClick={() => setActiveFilter("casas")}
              data-testid="filter-casas"
              className={`px-10 py-4 rounded-full text-base font-semibold tracking-wide transition-all duration-300 magnetic-enhanced gpu-accelerated ${
                activeFilter === "casas" 
                  ? "bg-primary text-primary-foreground shadow-xl scale-105 border-2 border-primary" 
                  : "text-muted-foreground bg-background/50 hover:bg-background hover:text-foreground border-2 border-transparent hover:border-border hover-elevate"
              }`}
              style={{
                transition: 'transform 0.15s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
              }}
            >
              Casas
            </button>
            <button
              ref={(el) => filterRefs.current[2] = el}
              onClick={() => setActiveFilter("terrenos")}
              data-testid="filter-terrenos"
              className={`px-10 py-4 rounded-full text-base font-semibold tracking-wide transition-all duration-300 magnetic-enhanced gpu-accelerated ${
                activeFilter === "terrenos" 
                  ? "bg-primary text-primary-foreground shadow-xl scale-105 border-2 border-primary" 
                  : "text-muted-foreground bg-background/50 hover:bg-background hover:text-foreground border-2 border-transparent hover:border-border hover-elevate"
              }`}
              style={{
                transition: 'transform 0.15s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
              }}
            >
              Terrenos
            </button>
          </div>
        </div>

        {/* Enhanced Property Cards with Intelligent Hover */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 mb-20">
          {filteredProperties.map((property, index) => (
            <div 
              key={property.type}
              className="reveal-3d"
              ref={(el) => revealRefs.current[index + 2] = el}
            >
              <Card 
                ref={(el) => cardRefs.current[index] = el}
                className="property-card overflow-hidden group relative hover-reveal perspective-card gpu-accelerated"
              >
                
                {/* Highlight Badge */}
                {property.highlight && (
                  <div className="absolute top-4 right-4 z-20">
                    <div className="glass-card rounded-full px-3 py-1 hairline-gold transition-all duration-300 group-hover:scale-110">
                      <div className="flex items-center space-x-1">
                        <Star className="w-3 h-3 text-primary fill-current" />
                        <span className="text-xs font-semibold text-primary tracking-wide">DESTACADO</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Enhanced Image with Reveal Content */}
                <div className="relative h-64">
                  <img 
                    src={property.type === "casa" ? houseImage : lotImage} 
                    alt={property.type === "casa" ? "Casa modelo Torrentera 2" : "Terrenos residenciales Torrentera 2"}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    data-testid={`image-${property.type}`}
                  />
                  
                  {/* Reveal Overlay */}
                  <div className="reveal-overlay"></div>
                  
                  {/* Available Badge on Image */}
                  <div className="absolute bottom-4 left-4 z-10">
                    <Badge 
                      className="bg-primary/90 text-primary-foreground border-0 transition-all duration-300 group-hover:bg-primary group-hover:scale-105"
                      data-testid={`badge-available-${property.type}`}
                    >
                      {property.available} Disponibles
                    </Badge>
                  </div>
                  
                  {/* Reveal Content on Hover */}
                  <div className="reveal-content">
                    <div className="text-white space-y-4">
                      <h4 className="text-lg font-semibold text-white">
                        {property.construction ? 'Características Premium' : 'Ventajas del Terreno'}
                      </h4>
                      <div className="grid grid-cols-1 gap-2 text-sm">
                        {property.features.slice(0, 4).map((feature, idx) => (
                          <div key={idx} className="flex items-center space-x-2">
                            <Check className="w-3 h-3 text-primary flex-shrink-0" />
                            <span className="text-gray-200">{feature}</span>
                          </div>
                        ))}
                      </div>
                      {property.construction && (
                        <div className="pt-2 border-t border-white/20">
                          <p className="text-primary text-sm font-medium">{property.construction}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <CardContent className="p-8">
                  
                  {/* Enhanced Title Section with Hover States */}
                  <div className="mb-8">
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center transition-all duration-300 group-hover:bg-primary/20 group-hover:scale-110">
                        {property.type === "casa" ? (
                          <Home className="w-5 h-5 text-primary transition-transform duration-300 group-hover:scale-110" />
                        ) : (
                          <Square className="w-5 h-5 text-primary transition-transform duration-300 group-hover:scale-110" />
                        )}
                      </div>
                      <span className="text-xs font-medium text-muted-foreground tracking-wide uppercase transition-colors duration-300 group-hover:text-foreground">
                        {property.type === "casa" ? "Casa Modelo" : "Terreno Residencial"}
                      </span>
                    </div>

                    <h3 className="font-display-bold text-2xl lg:text-3xl text-foreground mb-4 tracking-tight transition-colors duration-300 group-hover:text-primary">
                      {property.title}
                    </h3>

                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <div className="flex items-center transition-colors duration-300 group-hover:text-foreground">
                        <Square className="w-4 h-4 mr-2 text-primary" />
                        <span className="font-medium">{property.size}</span>
                      </div>
                      {property.construction && (
                        <div className="flex items-center transition-colors duration-300 group-hover:text-foreground">
                          <Home className="w-4 h-4 mr-2 text-primary" />
                          <span className="font-medium">{property.construction}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Enhanced Features with Hover Effects */}
                  <div className="grid grid-cols-2 gap-x-6 gap-y-4 mb-10">
                    {property.features.map((feature, featureIndex) => (
                      <div 
                        key={featureIndex} 
                        className="flex items-start text-sm text-foreground transition-all duration-300 group-hover:text-primary group-hover:bg-primary/5 rounded-md p-2 -m-2"
                        data-testid={`feature-${property.type}-${featureIndex}`}
                      >
                        <Check className="w-4 h-4 mr-2 text-primary flex-shrink-0 mt-0.5 transition-transform duration-300 group-hover:scale-110" />
                        <span className="font-medium leading-tight">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Enhanced Bottom Section with Magnetic Button */}
                  <div className="flex items-end justify-between pt-6 border-t border-border transition-colors duration-300 group-hover:border-primary/20">
                    <div className="text-left">
                      <div className="font-display-bold text-3xl text-primary mb-1 transition-all duration-300 group-hover:scale-105" data-testid={`price-${property.type}`}>
                        {property.price}
                      </div>
                      <div className="text-sm text-muted-foreground transition-colors duration-300 group-hover:text-foreground">MXN</div>
                    </div>
                    
                    <Button 
                      size="lg"
                      onClick={() => handleMoreInfo(property.type)}
                      data-testid={`button-info-${property.type}`}
                      className="font-semibold magnetic-strong transition-all duration-300 group-hover:bg-gradient-to-r group-hover:from-secondary group-hover:to-primary"
                    >
                      <span className="transition-transform duration-300 group-hover:scale-105">Más Información</span>
                    </Button>
                  </div>

                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        {/* Premium Statistics */}
        <div 
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 scroll-reveal"
          ref={(el) => revealRefs.current[10] = el}
        >
          {[
            { value: "82", label: "Total de Lotes", icon: Square },
            { value: "5", label: "Casas Disponibles", icon: Home },
            { value: "130m²", label: "Construcción", icon: Home },
            { value: "100%", label: "Acceso Controlado", icon: Star }
          ].map((stat, index) => (
            <div key={index} className="glass-card rounded-xl p-6 text-center hover-tilt group" data-testid={`stat-${index}`}>
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <stat.icon className="w-6 h-6 text-primary" />
              </div>
              <div className="font-display-bold text-3xl text-primary mb-2" data-testid={`stat-value-${index}`}>
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground font-medium" data-testid={`stat-label-${index}`}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Legal Disclaimer */}
        <div className="text-center scroll-reveal" ref={(el) => revealRefs.current[11] = el}>
          <div className="max-w-4xl mx-auto glass-card rounded-xl p-6">
            <p className="text-xs text-muted-foreground leading-relaxed">
              *Las imágenes son sólo ilustrativas, Ingeniería Absoluta se reserva el derecho de cambios sin previo aviso.<br/>
              *Aplican restricciones, Sujeto a disponibilidad por ubicación. Información sujeta a cambios sin previo aviso.
            </p>
          </div>
        </div>
      </div>

      {/* Hairline Gold Accent */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-24 h-px bg-gradient-to-r from-transparent via-primary to-transparent"></div>
    </section>
  );
}