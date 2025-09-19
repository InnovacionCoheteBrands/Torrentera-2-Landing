import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { OptimizedImage } from "@/components/ui/optimized-image";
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
  price?: string;
  available?: number;
  highlight?: boolean;
  comingSoon?: boolean;
}

const properties: Property[] = [
  {
    type: "casa",
    title: "Casas Torrentera 2",
    size: "95-127m²",
    construction: "130m² construcción", 
    features: ["2-3 Recámaras", "2.5 Baños", "Sala-Comedor", "Cocina Integral", "Patio Trasero", "Estacionamiento"],
    comingSoon: true,
    highlight: true
  },
  {
    type: "terreno",
    title: "Terrenos Residenciales",
    size: "120-200m²",
    features: ["Servicios Completos", "Amenidades Exclusivas", "Acceso Pavimentado", "Listo para Construir"],
    price: "Desde $890,000",
    available: 82
  }
];

export default function Properties() {
  const [activeFilter, setActiveFilter] = useState<"casas" | "terrenos" | "todos">("todos");
  const revealRefs = useRef<(HTMLDivElement | null)[]>([]);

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

  return (
    <section 
      id="propiedades" 
      className="py-24 bg-gradient-to-b from-background via-muted/20 to-background diagonal-divider-reverse relative overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-30">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, hsl(var(--accent)) 1px, transparent 0)',
            backgroundSize: '24px 24px'
          }}
        ></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div 
          className="text-right mb-16 scroll-reveal"
          ref={(el) => revealRefs.current[0] = el}
        >
          <Badge className="mb-6 text-sm font-semibold bg-primary/10 text-primary border-primary/20 hover-elevate" data-testid="badge-properties">
            <Home className="w-4 h-4 mr-2" />
            Propiedades Disponibles
          </Badge>
          
          <h2 className="font-display-bold text-5xl md:text-7xl text-secondary mb-6 signature-underline tracking-tighter leading-tight">
            Encuentra tu
            <span className="block text-primary font-display italic">Hogar Ideal</span>
          </h2>
          
          <p className="text-xl lg:text-2xl text-muted-foreground leading-relaxed max-w-3xl ml-auto tracking-tight">
            Descubre nuestras casas modelo y terrenos premium en el corazón de Huentitán. 
            Cada propiedad está diseñada para ofrecerte la mejor calidad de vida.
          </p>
        </div>

        {/* Filter Buttons */}
        <div 
          className="flex justify-center mb-12 scroll-reveal"
          ref={(el) => revealRefs.current[1] = el}
        >
          <div className="glass-card rounded-full p-2 inline-flex">
            <Button
              variant={activeFilter === "todos" ? "default" : "ghost"}
              size="sm"
              onClick={() => setActiveFilter("todos")}
              className={`rounded-full px-6 font-semibold transition-all duration-300 ${
                activeFilter === "todos" 
                  ? "shadow-lg scale-105" 
                  : "hover:bg-muted"
              }`}
              data-testid="filter-todos"
            >
              <Star className="w-4 h-4 mr-2" />
              Todos
            </Button>
            <Button
              variant={activeFilter === "casas" ? "default" : "ghost"}
              size="sm"
              onClick={() => setActiveFilter("casas")}
              className={`rounded-full px-6 font-semibold transition-all duration-300 ${
                activeFilter === "casas" 
                  ? "shadow-lg scale-105" 
                  : "hover:bg-muted"
              }`}
              data-testid="filter-casas"
            >
              <Home className="w-4 h-4 mr-2" />
              Casas
            </Button>
            <Button
              variant={activeFilter === "terrenos" ? "default" : "ghost"}
              size="sm"
              onClick={() => setActiveFilter("terrenos")}
              className={`rounded-full px-6 font-semibold transition-all duration-300 ${
                activeFilter === "terrenos" 
                  ? "shadow-lg scale-105" 
                  : "hover:bg-muted"
              }`}
              data-testid="filter-terrenos"
            >
              <Square className="w-4 h-4 mr-2" />
              Terrenos
            </Button>
          </div>
        </div>

        {/* Properties Grid */}
        <div 
          className="grid lg:grid-cols-2 gap-8 mb-16 scroll-reveal"
          ref={(el) => revealRefs.current[2] = el}
        >
          {filteredProperties.map((property, index) => (
            <Card 
              key={property.type}
              className={`group overflow-hidden hover-elevate transition-all duration-500 ${
                property.highlight 
                  ? 'ring-2 ring-primary/20 bg-gradient-to-br from-primary/5 via-background to-background' 
                  : 'hover:shadow-2xl'
              }`}
              data-testid={`property-card-${property.type}`}
            >
              {/* Property Image */}
              <div className="relative overflow-hidden h-64">
                <OptimizedImage
                  src={property.type === "casa" ? houseImage : lotImage}
                  alt={property.title}
                  width={600}
                  height={400}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 ken-burns"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                
                {property.highlight && (
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-primary text-primary-foreground font-semibold">
                      <Star className="w-3 h-3 mr-1 fill-current" />
                      Destacada
                    </Badge>
                  </div>
                )}
                
                {property.available !== undefined && !property.comingSoon && (
                  <div className="absolute top-4 right-4">
                    <Badge variant="secondary" className="bg-white/90 text-secondary-foreground font-bold">
                      {property.available} Disponibles
                    </Badge>
                  </div>
                )}
                
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="font-display-bold text-2xl mb-1">
                    {property.title}
                  </h3>
                  <div className="flex items-center text-sm opacity-90">
                    <Square className="w-4 h-4 mr-1" />
                    {property.size}
                    {property.construction && (
                      <>
                        <span className="mx-2">•</span>
                        <Home className="w-4 h-4 mr-1" />
                        {property.construction}
                      </>
                    )}
                  </div>
                </div>
              </div>

              <CardContent className="p-8">
                {/* Features Grid */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                  {property.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center text-sm">
                      <Check className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                      <span className="text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Price and CTA */}
                <div className="flex items-center justify-between pt-6 border-t border-border">
                  <div>
                    {property.comingSoon ? (
                      <>
                        <p className="text-sm text-muted-foreground mb-1">Estado</p>
                        <Badge className="text-lg font-bold bg-secondary/20 text-secondary border-secondary/30 px-4 py-2">
                          Próximamente
                        </Badge>
                      </>
                    ) : (
                      <>
                        <p className="text-sm text-muted-foreground mb-1">Precio</p>
                        <p className="font-display-bold text-2xl text-primary">
                          {property.price}
                        </p>
                      </>
                    )}
                  </div>
                  
                  <Button 
                    size="lg" 
                    onClick={() => handleMoreInfo(property.type)}
                    className="font-semibold hover:shadow-lg transition-all duration-300"
                    data-testid={`cta-${property.type}`}
                  >
                    Más Información
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Premium Statistics */}
        <div 
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 scroll-reveal"
          ref={(el) => revealRefs.current[3] = el}
        >
          {[
            { value: "82", label: "Total de Lotes", icon: Square },
            { value: "130m²", label: "Construcción", icon: Home },
            { value: "100%", label: "Acceso Controlado", icon: Star },
            { value: "24/7", label: "Seguridad", icon: Star }
          ].map((stat, index) => (
            <div key={index} className="glass-card rounded-xl p-6 text-center hover-elevate group" data-testid={`stat-${index}`}>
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
        <div className="text-center scroll-reveal" ref={(el) => revealRefs.current[4] = el}>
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