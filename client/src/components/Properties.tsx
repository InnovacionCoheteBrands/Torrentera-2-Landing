import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Home, MapPin, Square, Users } from "lucide-react";
import houseImage from "@assets/Fachada prototipo casa 1.0_1757796010370.png";
import terrainImage from "@assets/F-Aerea conjunto_1758393422742.png";

interface Property {
  type: "casa" | "terreno";
  title: string;
  size: string;
  construction?: string;
  features: string[];
  price: string;
  available: number;
}

const properties: Property[] = [
  {
    type: "casa",
    title: "Casas Torrentera 2",
    size: "95-127m²",
    construction: "130m² construcción", 
    features: ["2-3 Recámaras", "2.5 Baños", "Sala-Comedor", "Cocina Integral", "Patio Trasero", "Estacionamiento"],
    price: "Próximamente",
    available: 0
  },
  {
    type: "terreno",
    title: "Terrenos Residenciales",
    size: "120-200m²",
    features: ["Servicios Completos", "Amenidades Exclusivas", "Acceso Pavimentado", "Listo para Construir"],
    price: "Desde $890,000",
    available: 0
  }
];

export default function Properties() {
  const handleMoreInfo = (propertyType: string) => {
    // Scroll to contact form
    const contactSection = document.getElementById('contacto');
    contactSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-24 bg-gradient-to-b from-secondary/10 to-muted/40" id="propiedades">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">
            Haciendo Realidad tus Sueños
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            T2 cuenta con terrenos y una casa club con amenidades exclusivas para los residentes. 
            La proporción adecuada en dimensiones, espacios y distribución colocan a nuestras casas en una categoría muy especial.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {properties.map((property, index) => (
            <Card key={index} className="overflow-hidden hover-elevate">
              {/* Property Image */}
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={property.type === "casa" ? houseImage : terrainImage} 
                  alt={property.type === "casa" ? "Casa modelo Torrentera 2" : "Vista aérea Terrenos Residenciales"}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl font-bold text-card-foreground">
                    {property.title}
                  </CardTitle>
                  {property.type === "terreno" && (
                    <Badge variant="outline" className="ml-2">
                      Disponibles
                    </Badge>
                  )}
                </div>
                
                <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                  <div className="flex items-center">
                    <Square className="w-4 h-4 mr-1" />
                    {property.size}
                  </div>
                  {property.construction && (
                    <div className="flex items-center">
                      <Home className="w-4 h-4 mr-1" />
                      {property.construction}
                    </div>
                  )}
                </div>
              </CardHeader>

              <CardContent className="pt-0">
                <div className="grid grid-cols-2 gap-3 mb-6">
                  {property.features.map((feature, featureIndex) => (
                    <div 
                      key={featureIndex} 
                      className="flex items-center text-sm text-muted-foreground"
                    >
                      <div className="w-2 h-2 bg-secondary rounded-full mr-2 flex-shrink-0"></div>
                      {feature}
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    {property.type === "casa" ? (
                      <div className="bg-secondary/10 px-4 py-2 rounded-lg">
                        <p className="text-lg font-bold text-secondary">{property.price}</p>
                      </div>
                    ) : (
                      <div>
                        <p className="text-2xl font-bold text-primary">{property.price}</p>
                        <p className="text-sm text-muted-foreground">MXN</p>
                      </div>
                    )}
                  </div>
                  <Button 
                    onClick={() => handleMoreInfo(property.type)}
                    data-testid={`button-info-${property.type}`}
                    className="px-6"
                  >
                    Más Información
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Key Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="text-center p-6 bg-card rounded-lg border border-card-border">
            <div className="text-3xl font-bold text-secondary mb-2">T2</div>
            <div className="text-sm text-muted-foreground">Terrenos Exclusivos</div>
          </div>
          <div className="text-center p-6 bg-card rounded-lg border border-card-border">
            <div className="text-3xl font-bold text-secondary mb-2">130m²</div>
            <div className="text-sm text-muted-foreground">Construcción</div>
          </div>
          <div className="text-center p-6 bg-card rounded-lg border border-card-border">
            <div className="text-3xl font-bold text-secondary mb-2">100%</div>
            <div className="text-sm text-muted-foreground">Acceso Controlado</div>
          </div>
        </div>

        <div className="text-center">
          <p className="text-xs text-muted-foreground italic">
            *Las imágenes son sólo ilustrativas, Ingeniería Absoluta se reserva el derecho de cambios sin previo aviso.<br/>
            *Aplican restricciones, Sujeto a disponibilidad por ubicación. Información sujeta a cambios sin previo aviso.
          </p>
        </div>
      </div>
    </section>
  );
}