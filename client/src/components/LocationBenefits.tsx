import { MapPin, Clock, TrendingUp, Shield, Star, Sparkles } from "lucide-react";
import croquisImage from "@assets/Gemini_Generated_Image_aqaog7aqaog7aqao_1757796799438.png";
import { useState, useRef, useEffect } from "react";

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
  const [visibleNodes, setVisibleNodes] = useState<boolean[]>([]);
  const revealRefs = useRef<(HTMLDivElement | null)[]>([]);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.2,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const element = entry.target as HTMLElement;
          element.classList.add('revealed');
          
          // Get the node index for progressive reveal
          const nodeIndex = parseInt(element.dataset.nodeIndex || '0');
          setVisibleNodes(prev => {
            const newVisible = [...prev];
            newVisible[nodeIndex] = true;
            return newVisible;
          });
        }
      });
    }, observerOptions);

    // Observe all timeline nodes
    revealRefs.current.forEach(ref => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="py-32 bg-gradient-to-b from-background via-muted/20 to-background relative overflow-hidden" 
      id="ubicacion"
      data-testid="location-benefits-section"
    >
      {/* Editorial Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-40 right-20 w-48 h-48 bg-secondary rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto px-6">
        {/* Editorial Hero */}
        <div className="text-center mb-20 scroll-reveal" ref={(el) => revealRefs.current[0] = el} data-node-index="0">
          <div className="inline-flex items-center space-x-3 mb-8">
            <Star className="w-6 h-6 text-primary animate-pulse" />
            <span className="font-display text-lg text-primary tracking-wide">UBICACIÓN ESTRATÉGICA</span>
            <Star className="w-6 h-6 text-primary animate-pulse" />
          </div>
          
          <h2 className="font-display font-display-bold text-4xl md:text-6xl lg:text-7xl text-foreground mb-8 leading-tight signature-underline">
            El Corazón de
            <span className="block text-transparent bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text signature-underline">
              Huentitán
            </span>
          </h2>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed font-light">
            Donde la tranquilidad de un desarrollo exclusivo se encuentra con la conectividad de una ubicación privilegiada.
          </p>
        </div>

        {/* Golden Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-secondary to-primary timeline-glow">
            {/* Animated flowing effect */}
            <div className="absolute inset-0 w-full bg-gradient-to-b from-transparent via-primary/40 to-transparent animate-pulse"></div>
          </div>

          {benefits.map((benefit, index) => {
            const IconComponent = benefit.icon;
            const isLeft = index % 2 === 0;
            const isVisible = visibleNodes[index + 1];
            
            return (
              <div 
                key={index}
                className={`relative flex items-center mb-20 scroll-reveal timeline-node-stagger-${index}`}
                ref={(el) => revealRefs.current[index + 1] = el}
                data-node-index={index + 1}
                data-testid={`timeline-node-${index}`}
              >
                {/* Timeline Node */}
                <div 
                  className={`absolute left-1/2 transform -translate-x-1/2 z-10 transition-all duration-700 hover-elevate cursor-pointer ${
                    isVisible 
                      ? 'scale-100 opacity-100' 
                      : 'scale-50 opacity-0'
                  }`}
                  data-testid={`timeline-node-circle-${index}`}
                >
                  <div className="relative">
                    {/* Outer Ring */}
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary p-1 shadow-2xl timeline-node-glow">
                      {/* Inner Circle */}
                      <div className="w-full h-full rounded-full bg-background/95 backdrop-blur flex items-center justify-center">
                        <IconComponent className="w-7 h-7 text-primary" />
                      </div>
                    </div>
                    
                    {/* Pulse Effect */}
                    <div className="absolute inset-0 rounded-full bg-primary/20 animate-ping"></div>
                  </div>
                </div>

                {/* Content Card */}
                <div 
                  className={`w-5/12 transition-all duration-700 delay-300 ${
                    isVisible 
                      ? 'translate-y-0 opacity-100' 
                      : `translate-y-8 opacity-0`
                  } ${
                    isLeft ? 'mr-auto pr-16' : 'ml-auto pl-16'
                  }`}
                >
                  <div className={`glass-card p-8 rounded-2xl hover-elevate cursor-pointer ${
                    isLeft ? 'text-right' : 'text-left'
                  }`}>
                    {/* Step Number */}
                    <div className={`inline-flex items-center space-x-2 mb-4 ${
                      isLeft ? 'flex-row-reverse space-x-reverse' : 'flex-row'
                    }`}>
                      <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary to-secondary text-white text-sm font-bold flex items-center justify-center">
                        {index + 1}
                      </div>
                      <Sparkles className="w-4 h-4 text-primary animate-pulse" />
                    </div>
                    
                    <h3 className="font-display font-display-bold text-2xl md:text-3xl text-foreground mb-4 signature-underline">
                      {benefit.title}
                    </h3>
                    
                    <p className="text-muted-foreground text-lg leading-relaxed font-light">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Map Integration */}
        <div className="mt-32 scroll-reveal" ref={(el) => revealRefs.current[benefits.length + 1] = el} data-node-index={benefits.length + 1}>
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-3 mb-6">
              <MapPin className="w-6 h-6 text-primary animate-bounce" />
              <span className="font-display text-lg text-primary tracking-wide">CONECTIVIDAD TOTAL</span>
              <MapPin className="w-6 h-6 text-primary animate-bounce" />
            </div>
            
            <h3 className="font-display font-display-bold text-4xl md:text-5xl text-foreground mb-6 signature-underline">
              Todo a tu Alcance
            </h3>
            
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed font-light">
              Descubre la perfecta combinación entre exclusividad y accesibilidad en el corazón de Huentitán.
            </p>
          </div>

          <div className="glass-card rounded-3xl overflow-hidden">

            {/* Map Hero with Overlay */}
            <div className="relative p-8 pb-0">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src={croquisImage}
                  alt="Croquis de ubicación Torrentera 2"
                  className="w-full h-auto object-contain bg-gradient-to-br from-muted/20 to-secondary/10"
                  data-testid="location-map"
                />
                
                {/* Floating Badge */}
                <div className="absolute bottom-6 right-6 glass-card px-6 py-4 rounded-xl shadow-xl">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-primary rounded-full animate-pulse"></div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">Torrentera 2</p>
                      <p className="text-xs text-muted-foreground">Huentitán Alto</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Editorial Points Grid */}
            <div className="p-8">
              <h4 className="font-display font-display-bold text-2xl text-foreground mb-8 text-center">
                Destinos Cercanos
              </h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {locationPoints.slice(0, 6).map((point, index) => (
                  <div 
                    key={index} 
                    className="group glass-card p-4 rounded-xl hover-elevate cursor-pointer transition-all duration-300"
                    data-testid={`location-point-${index}`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                          <MapPin className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-semibold text-foreground text-sm">{point.name}</p>
                          <div className="flex items-center space-x-2 text-xs text-muted-foreground mt-1">
                            <span>{point.distance}</span>
                            <div className="w-1 h-1 bg-muted-foreground/40 rounded-full"></div>
                            <div className="flex items-center space-x-1">
                              <Clock className="w-3 h-3" />
                              <span>{point.time}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA Footer */}
              <div className="mt-8 p-6 bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10 rounded-xl text-center">
                <p className="text-muted-foreground leading-relaxed">
                  <span className="font-semibold text-foreground">Ubicación estratégica:</span> 
                  Torrentera 2 te conecta con los principales destinos de Guadalajara, 
                  combinando la exclusividad de un desarrollo privado con la comodidad de tenerlo todo cerca.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}