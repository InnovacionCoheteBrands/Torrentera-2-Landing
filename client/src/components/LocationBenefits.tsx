import { MapPin, Clock, TrendingUp, Shield } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface LocationPoint {
  name: string;
  distance: string;
  time: string;
}

const locationPoints: LocationPoint[] = [
  { name: "Zoológico Guadalajara", distance: "1.7 km", time: "4 min" },
  { name: "Arena Guadalajara", distance: "1.8 km", time: "5 min" },
  { name: "Home Depot / Sam's", distance: "2.7 km", time: "5 min" },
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
    description: "Coto privado de solo 82 terrenos y 5 casas con acceso controlado"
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
            Estratégicamente ubicado en Huentitán, una de las zonas con mayor crecimiento de Guadalajara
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

        {/* Points of Interest */}
        <div className="bg-card rounded-lg border border-card-border p-8">
          <h3 className="text-2xl font-bold text-center mb-8 text-card-foreground">
            Puntos de Interés Cercanos
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {locationPoints.map((point, index) => (
              <div 
                key={index} 
                className="flex flex-col space-y-2 p-4 rounded-lg bg-background/50 hover-elevate cursor-pointer"
                data-testid={`location-point-${index}`}
              >
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-secondary flex-shrink-0" />
                  <span className="font-medium text-foreground text-sm leading-tight">{point.name}</span>
                </div>
                <div className="flex items-center justify-between text-xs text-muted-foreground ml-6">
                  <span>{point.distance}</span>
                  <span className="flex items-center">
                    <Clock className="w-3 h-3 mr-1" />
                    {point.time}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}