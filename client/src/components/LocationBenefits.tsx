import { MapPin, Clock, TrendingUp, Shield } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import croquisImage from "@assets/Gemini_Generated_Image_aqaog7aqaog7aqao_1757796799438.png";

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
    description: "Huentitán dentro del municipio de Guadalajara es una de las zonas con mayor crecimiento gracias a proyectos como Arena Guadalajara"
  },
  {
    icon: Clock,
    title: "Conectividad Total",
    description: "Nuevas vías de acceso que te conectan fácilmente con toda la ciudad"
  },
  {
    icon: Shield,
    title: "Desarrollo Exclusivo",
    description: "Coto privado con terrenos y casas con acceso controlado"
  }
];

export default function LocationBenefits() {
  return (
    <section className="py-24 bg-gradient-to-b from-muted/40 to-secondary/10" id="ubicacion">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">
            Ubicación Privilegiada cerca de las Avenidas Principales
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Estratégicamente ubicado en Huentitán dentro del municipio de Guadalajara, una de las zonas con mayor crecimiento
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {benefits.map((benefit, index) => {
            const IconComponent = benefit.icon;
            return (
              <Card key={index} className="hover-elevate cursor-pointer">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-secondary/15 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="w-6 h-6 text-secondary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{benefit.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Points of Interest with Map */}
        <div className="bg-card rounded-lg border border-card-border overflow-hidden">
          <div className="p-8 pb-6">
            <h3 className="text-2xl font-bold text-center mb-2 text-card-foreground">
              Puntos de Interés Cercanos
            </h3>
            <p className="text-center text-muted-foreground mb-8">
              Descubre todo lo que tienes a tu alcance desde Torrentera 2
            </p>
          </div>

          {/* Map and Points Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8 pt-0">
            {/* Interactive Map */}
            <div className="relative">
              <div className="relative rounded-lg overflow-hidden shadow-lg">
                <img 
                  src={croquisImage}
                  alt="Croquis de ubicación Torrentera 2"
                  loading="lazy"
                  className="w-full h-auto object-contain bg-secondary/5"
                />
                {/* Highlight Badge */}
                <div className="absolute bottom-4 right-4 bg-primary/90 text-primary-foreground px-3 py-2 rounded-lg shadow-lg backdrop-blur-sm">
                  <div className="flex items-center space-x-2 text-sm font-semibold">
                    <MapPin className="w-4 h-4" />
                    <span>A solo 3 min del Periférico</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Points List */}
            <div className="space-y-3">
              <h4 className="text-lg font-semibold text-foreground mb-4">
                Lugares de interés cercanos:
              </h4>
              <div className="grid grid-cols-1 gap-3">
                {locationPoints.map((point, index) => (
                  <div 
                    key={index} 
                    className="flex items-center justify-between p-4 rounded-lg bg-background/50 hover-elevate cursor-pointer border border-border/50"
                    data-testid={`location-point-${index}`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-secondary/15 rounded-full flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-4 h-4 text-secondary" />
                      </div>
                      <span className="font-medium text-foreground">{point.name}</span>
                    </div>
                    <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                      <span className="font-medium">{point.distance}</span>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-3 h-3" />
                        <span>{point.time}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Bottom highlight */}
          <div className="bg-gradient-to-r from-secondary/10 to-primary/10 p-6 text-center border-t border-border/20">
            <div className="max-w-2xl mx-auto">
              <p className="text-sm text-muted-foreground">
                <strong className="text-foreground">Ubicación estratégica:</strong> Torrentera 2 te conecta con los principales puntos de la ciudad, 
                ofreciendo la tranquilidad de un desarrollo privado con la comodidad de tener todo cerca.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}