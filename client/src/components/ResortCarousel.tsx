import { useRef, useEffect, useState } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Star, Sparkles } from "lucide-react";

// Import existing project images
import houseImage from "@assets/house-torrentera.png";
import aerialImage from "@assets/aerial-torrentera.png";
import poolImage from "@assets/pool-torrentera.png";
import gymImage from "@assets/gym-torrentera.png";
import playgroundImage from "@assets/playground-torrentera.png";
import sportsImage from "@assets/sports-torrentera.png";

// Import additional resort images from attached assets
import terrace1 from "@assets/Terraza 3 noche_1757796001616.png";
import terrace2 from "@assets/Terraza 3 noche_1757796041453.png";
import cancha1 from "@assets/Cancha noche_1757796950472.png";
import terrace4 from "@assets/Terraza 8 noche_1757796055441.png";
import exterior from "@assets/F-Exterior 1.0 noche_1757796330139.png";
import park from "@assets/F-Parque 1.0 noche_1757796012276.png";
import facade from "@assets/Fachada prototipo casa 1.0_1757796010370.png";
import aerialView from "@assets/F-Aerea conjunto_1757797479717.png";

interface ResortImage {
  src: string;
  alt: string;
  title: string;
  description: string;
}

const resortImages: ResortImage[] = [
  {
    src: aerialView,
    alt: "Vista aérea del conjunto",
    title: "Vista Panorámica",
    description: "82 terrenos exclusivos en el corazón de Huentitán"
  },
  {
    src: facade,
    alt: "Fachada casa modelo",
    title: "Casa Modelo",
    description: "Diseño contemporáneo con acabados premium"
  },
  {
    src: poolImage,
    alt: "Alberca resort",
    title: "Alberca Resort",
    description: "Disfruta del lujo de un resort privado"
  },
  {
    src: terrace1,
    alt: "Terraza nocturna",
    title: "Terrazas Iluminadas",
    description: "Espacios perfectos para reuniones familiares"
  },
  {
    src: park,
    alt: "Áreas verdes",
    title: "Parque Central",
    description: "Amplias áreas verdes para toda la familia"
  },
  {
    src: gymImage,
    alt: "Gimnasio equipado",
    title: "Gimnasio Premium",
    description: "Mantente en forma sin salir de casa"
  },
  {
    src: exterior,
    alt: "Vista exterior nocturna",
    title: "Iluminación Arquitectónica",
    description: "Diseño que brilla día y noche"
  },
  {
    src: sportsImage,
    alt: "Cancha deportiva",
    title: "Cancha Multiusos",
    description: "Basketball y fútbol en instalaciones profesionales"
  },
  {
    src: cancha1,
    alt: "Cancha iluminada",
    title: "Canchas Nocturnas",
    description: "Disfruta del deporte a cualquier hora del día"
  },
  {
    src: playgroundImage,
    alt: "Área de juegos",
    title: "Juegos Infantiles",
    description: "Diversión segura para los más pequeños"
  },
  {
    src: terrace4,
    alt: "Terraza nocturna elegante",
    title: "Espacios Nocturnos",
    description: "Ambientes únicos para cada momento"
  },
  {
    src: terrace2,
    alt: "Terraza con vista",
    title: "Terrazas Privadas",
    description: "Tu espacio personal con las mejores vistas"
  },
  {
    src: houseImage,
    alt: "Casa Torrentera 2",
    title: "Tu Nuevo Hogar",
    description: "95-127m² de espacios bien pensados"
  }
];

export default function ResortCarousel() {
  const revealRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [api, setApi] = useState<any>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) {
      return;
    }

    setCurrent(api.selectedScrollSnap() + 1);

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);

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
    <section className="py-24 bg-gradient-to-b from-background via-muted/10 to-background relative overflow-hidden" id="resort">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, hsl(var(--primary)) 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Editorial Header */}
        <div 
          className="text-center mb-16 scroll-reveal"
          ref={(el) => revealRefs.current[0] = el}
        >
          <div className="inline-flex items-center space-x-3 mb-8">
            <Star className="w-6 h-6 text-primary animate-pulse" />
            <span className="font-display text-lg text-primary tracking-wide uppercase">Experiencia Premium</span>
            <Star className="w-6 h-6 text-primary animate-pulse" />
          </div>
          
          <h2 className="font-display-bold text-5xl md:text-7xl text-secondary mb-8 signature-underline tracking-tighter leading-tight">
            Conoce tu
            <span className="block text-primary font-display italic">Resort</span>
          </h2>
          
          <p className="text-xl lg:text-2xl text-muted-foreground leading-relaxed max-w-4xl mx-auto tracking-tight">
            Todo está diseñado para que cada miembro de tu familia tenga un espacio donde disfrutar y relajarse. 
            Vive la experiencia de un resort privado en tu propio hogar.
          </p>
        </div>

        {/* Carousel Section */}
        <div 
          className="relative scroll-reveal"
          ref={(el) => revealRefs.current[1] = el}
        >
          <Carousel
            setApi={setApi}
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-2 md:-ml-4">
              {resortImages.map((image, index) => (
                <CarouselItem 
                  key={index} 
                  className="pl-2 md:pl-4 basis-full md:basis-1/2 lg:basis-1/2"
                  data-testid={`carousel-item-${index}`}
                >
                  <div className="relative rounded-2xl overflow-hidden group cursor-pointer">
                    {/* Image Container with Fixed Aspect Ratio */}
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <img
                        src={image.src}
                        alt={image.alt}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        data-testid={`carousel-image-${index}`}
                      />
                      
                      {/* Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-90 group-hover:opacity-80 transition-opacity duration-300"></div>
                      
                      {/* Text Overlay */}
                      <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
                        <div className="transform transition-transform duration-300 group-hover:translate-y-[-4px]">
                          <h3 className="font-display-bold text-2xl lg:text-3xl text-white mb-2" data-testid={`carousel-title-${index}`}>
                            {image.title}
                          </h3>
                          <p className="text-gray-200 text-base lg:text-lg leading-relaxed" data-testid={`carousel-description-${index}`}>
                            {image.description}
                          </p>
                        </div>
                      </div>

                      {/* Index Badge */}
                      <div className="absolute top-4 right-4">
                        <div className="glass-card rounded-full px-3 py-1 backdrop-blur-xl">
                          <span className="text-xs font-semibold text-white">
                            {index + 1} / {resortImages.length}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            
            {/* Navigation Controls */}
            <div className="flex justify-center items-center gap-4 mt-8">
              <CarouselPrevious 
                className="relative position-static transform-none left-auto top-auto bg-primary/10 hover:bg-primary/20 border-primary/30 text-primary"
                data-testid="carousel-prev"
              />
              
              {/* Progress Indicators */}
              <div className="flex items-center gap-2">
                {Array.from({ length: Math.ceil(resortImages.length / 2) }).map((_, index) => (
                  <button
                    key={index}
                    onClick={() => api?.scrollTo(index * 2)}
                    className={`h-2 transition-all duration-300 rounded-full ${
                      Math.floor((current - 1) / 2) === index 
                        ? 'w-8 bg-primary' 
                        : 'w-2 bg-primary/30 hover:bg-primary/50'
                    }`}
                    aria-label={`Go to slide group ${index + 1}`}
                    data-testid={`carousel-indicator-${index}`}
                  />
                ))}
              </div>
              
              <CarouselNext 
                className="relative position-static transform-none right-auto top-auto bg-primary/10 hover:bg-primary/20 border-primary/30 text-primary"
                data-testid="carousel-next"
              />
            </div>
          </Carousel>
        </div>

        {/* Call to Action */}
        <div 
          className="text-center mt-16 scroll-reveal"
          ref={(el) => revealRefs.current[2] = el}
        >
          <div className="inline-flex items-center space-x-2 text-muted-foreground">
            <Sparkles className="w-5 h-5 text-primary animate-pulse" />
            <p className="text-lg">
              Descubre cada rincón de tu nuevo hogar en Torrentera 2
            </p>
            <Sparkles className="w-5 h-5 text-primary animate-pulse" />
          </div>
        </div>

      </div>
    </section>
  );
}