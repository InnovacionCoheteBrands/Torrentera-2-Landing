import { Card, CardContent } from "@/components/ui/card";
import poolImage from "@assets/Terraza 8 noche_1757796915951.png";
import gymImage from "@assets/F-Gym 1.0 (1)_1758393033607.png";
import playgroundImage from "@assets/freepik__una-imagen-de-juegos-infantiles-idntica-a-los-jueg__158_1758393166913.png";
import sportsImage from "@assets/Cancha noche_1757796950472.png";
import terraceImage from "@assets/Terraza 3 noche (1)_1758393275741.png";

interface Amenity {
  title: string;
  description: string;
  image: string;
  features: string[];
}

const amenities: Amenity[] = [
  {
    title: "Alberca Resort (Principal)",
    description: "El corazón de nuestra comunidad y el lugar perfecto para refrescarte, relajarte y crear recuerdos inolvidables con tu familia.",
    image: poolImage,
    features: ["Diseño contemporáneo", "Área de descanso", "Paisajismo profesional"]
  },
  {
    title: "Gimnasio",
    description: "Mantente en forma en nuestro gimnasio de última generación, equipado para que cumplas todas tus metas de bienestar.",
    image: gymImage,
    features: ["Equipamiento moderno", "Amplio espacio", "Iluminación natural"]
  },
  {
    title: "Juegos Infantiles", 
    description: "Un espacio seguro y divertido, diseñado para que los más pequeños de la familia puedan jugar, explorar y hacer nuevos amigos.",
    image: playgroundImage,
    features: ["Equipamiento seguro", "Superficie anti-derrapante", "Área familiar"]
  },
  {
    title: "Cancha de Usos Múltiples",
    description: "Ideal para un partido de fútbol o básquetbol. Fomenta un estilo de vida activo y la convivencia entre vecinos.",
    image: sportsImage,
    features: ["Iluminación LED", "Superficie profesional", "Espacio amplio"]
  },
  {
    title: "Terraza",
    description: "El espacio perfecto para tus eventos. Celebra tus momentos especiales en un ambiente exclusivo y con todas las comodidades.",
    image: terraceImage,
    features: ["Diseño moderno", "Mobiliario premium", "Ambiente acogedor"]
  }
];

const additionalFeatures = [
  "Acceso Controlado 24/7",
  "Estacionamiento de Visitas",
  "Seguridad Privada"
];

export default function Amenities() {
  return (
    <section className="py-24 bg-background" id="amenidades">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">
            Un Resort Privado en tu Propio Hogar
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Todo está diseñado para que cada miembro de tu familia tenga un espacio donde disfrutar y relajarse. Vive la experiencia de un resort sin salir de la exclusividad de tu coto.
          </p>
        </div>

        {/* Main Amenities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {amenities.map((amenity, index) => (
            <Card key={index} className="overflow-hidden hover-elevate cursor-pointer group">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={amenity.image} 
                  alt={amenity.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-card-foreground mb-3">{amenity.title}</h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">{amenity.description}</p>
                <div className="space-y-2">
                  {amenity.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center text-sm text-muted-foreground">
                      <div className="w-2 h-2 bg-secondary rounded-full mr-3 flex-shrink-0"></div>
                      {feature}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Features */}
        <div className="bg-gradient-to-r from-secondary/8 to-muted/50 rounded-lg p-8">
          <h3 className="text-2xl font-bold text-center mb-8 text-foreground">
            Características Adicionales
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {additionalFeatures.map((feature, index) => (
              <div 
                key={index}
                className="text-center p-4 rounded-lg bg-background hover-elevate cursor-pointer"
                data-testid={`feature-${index}`}
              >
                <div className="w-8 h-8 bg-secondary/15 rounded-full flex items-center justify-center mx-auto mb-2">
                  <div className="w-3 h-3 bg-secondary rounded-full"></div>
                </div>
                <p className="text-sm font-medium text-foreground">{feature}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}