import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ExpandableCard } from "@/components/ui/expandable-card";
import ImageGallery from "@/components/ui/image-gallery";
import { LightboxModal } from "@/components/ui/lightbox-modal";
import { useState, useRef, useEffect } from "react";
import { 
  Home, Square, Check, Star, MapPin, DollarSign, Calendar, 
  Ruler, Car, Wifi, Shield, TreePine, ChevronRight, 
  CreditCard, PiggyBank, TrendingUp, FileText, Eye, Heart 
} from "lucide-react";
import type { PropertyDetail, PropertyImage, PropertySpecification, FinancingOption } from "@shared/schema";

// Import images
import houseImage from "@assets/house-torrentera.png";
import lotImage from "@assets/aerial-torrentera.png";
import poolImage from "@assets/pool-torrentera.png";
import gymImage from "@assets/gym-torrentera.png";
import playgroundImage from "@assets/playground-torrentera.png";
import sportsImage from "@assets/sports-torrentera.png";

// Progressive Disclosure Property Data with Rich Details
const propertyDetails: PropertyDetail[] = [
  {
    id: "casa-modelo",
    type: "casa",
    title: "Casas Torrentera 2",
    subtitle: "Casas modelo con acabados premium",
    basePrice: 2950000,
    priceRange: { min: 2950000, max: 3450000 },
    size: "95-127m²",
    constructionArea: "130m² construcción",
    lotSize: "95-127m²",
    features: ["2-3 Recámaras", "2.5 Baños", "Sala-Comedor", "Cocina Integral", "Patio Trasero", "Estacionamiento"],
    images: [
      {
        id: "house-1",
        url: houseImage,
        thumbnail: houseImage,
        alt: "Casa modelo Torrentera 2 - Vista principal",
        caption: "Fachada moderna con acabados de primera calidad",
        isPrimary: true
      },
      {
        id: "house-2",
        url: poolImage,
        thumbnail: poolImage,
        alt: "Alberca resort del desarrollo",
        caption: "Área común: alberca de diseño contemporáneo"
      },
      {
        id: "house-3",
        url: gymImage,
        thumbnail: gymImage,
        alt: "Gimnasio premium",
        caption: "Área común: gimnasio con equipamiento moderno"
      },
      {
        id: "house-4",
        url: playgroundImage,
        thumbnail: playgroundImage,
        alt: "Área de juegos infantiles",
        caption: "Área común: espacio seguro para niños"
      }
    ],
    specifications: [
      {
        category: "Dimensiones",
        items: [
          { label: "Terreno", value: "95-127m²", icon: "square" },
          { label: "Construcción", value: "130m²", icon: "home" },
          { label: "Frente", value: "7-9 metros", icon: "ruler" }
        ]
      },
      {
        category: "Distribución",
        items: [
          { label: "Recámaras", value: "2-3", icon: "bed" },
          { label: "Baños", value: "2.5", icon: "bath" },
          { label: "Estacionamiento", value: "1 auto", icon: "car" },
          { label: "Patio trasero", value: "Incluido", icon: "tree-pine" }
        ]
      },
      {
        category: "Acabados",
        items: [
          { label: "Cocina", value: "Integral", icon: "chef-hat" },
          { label: "Pisos", value: "Porcelanato", icon: "square" },
          { label: "Ventanas", value: "Aluminio", icon: "window" },
          { label: "Pintura", value: "Vinílica", icon: "paint-bucket" }
        ]
      }
    ],
    description: "Nuestras casas modelo combinan diseño contemporáneo con funcionalidad premium. Cada residencia está cuidadosamente planificada para maximizar el espacio y la comodidad, con acabados de primera calidad y distribución inteligente que se adapta al estilo de vida moderno.",
    highlights: [
      "Diseño arquitectónico contemporáneo",
      "Acabados de primera calidad",
      "Cocina integral totalmente equipada",
      "Patio trasero privado",
      "Estacionamiento techado",
      "Ubicación privilegiada"
    ],
    location: {
      neighborhood: "Huentitán El Alto",
      coordinates: { lat: 20.7167, lng: -103.2833 },
      nearbyLandmarks: ["Arena Guadalajara (5 min)", "Zoológico de Guadalajara (3 min)", "Universidad de Guadalajara (15 min)"]
    },
    availability: {
      total: 5,
      available: 5,
      reserved: 0,
      sold: 0
    },
    deliveryDate: "Inmediata",
    propertyTax: 18500,
    maintenanceFee: 850
  },
  {
    id: "terreno-residencial",
    type: "terreno",
    title: "Terrenos Residenciales",
    subtitle: "Lotes premium listos para construir",
    basePrice: 890000,
    priceRange: { min: 890000, max: 1450000 },
    size: "120-200m²",
    lotSize: "120-200m²",
    features: ["Servicios Completos", "Listo para Construir", "Acceso Pavimentado", "Drenaje", "Electricidad", "Agua Potable"],
    images: [
      {
        id: "lot-1",
        url: lotImage,
        thumbnail: lotImage,
        alt: "Vista aérea terrenos residenciales",
        caption: "Lotes delimitados con servicios completos",
        isPrimary: true
      },
      {
        id: "lot-2",
        url: sportsImage,
        thumbnail: sportsImage,
        alt: "Cancha deportiva del desarrollo",
        caption: "Área común: cancha multiusos profesional"
      },
      {
        id: "lot-3",
        url: gymImage,
        thumbnail: gymImage,
        alt: "Gimnasio comunitario",
        caption: "Área común: gimnasio premium para residentes"
      }
    ],
    specifications: [
      {
        category: "Dimensiones",
        items: [
          { label: "Superficie", value: "120-200m²", icon: "square" },
          { label: "Frente", value: "8-12 metros", icon: "ruler" },
          { label: "Fondo", value: "15-20 metros", icon: "ruler" }
        ]
      },
      {
        category: "Servicios",
        items: [
          { label: "Agua potable", value: "Disponible", icon: "droplet" },
          { label: "Drenaje", value: "Instalado", icon: "zap" },
          { label: "Electricidad", value: "CFE", icon: "zap" },
          { label: "Internet", value: "Fibra óptica", icon: "wifi" }
        ]
      },
      {
        category: "Infraestructura",
        items: [
          { label: "Calles", value: "Pavimentadas", icon: "road" },
          { label: "Banquetas", value: "Incluidas", icon: "footprints" },
          { label: "Alumbrado", value: "LED", icon: "lightbulb" },
          { label: "Seguridad", value: "24/7", icon: "shield" }
        ]
      }
    ],
    description: "Terrenos residenciales premium en la zona de mayor crecimiento de Guadalajara. Cada lote cuenta con todos los servicios urbanísticos, documentación en regla y ubicación estratégica cerca de los principales centros de entretenimiento y educación de la ciudad.",
    highlights: [
      "Todos los servicios urbanísticos incluidos",
      "Documentación completamente en regla",
      "Ubicación estratégica en Huentitán",
      "Cerca de Arena Guadalajara y Zoológico",
      "Acceso controlado 24/7",
      "Lista para construcción inmediata"
    ],
    location: {
      neighborhood: "Huentitán El Alto",
      coordinates: { lat: 20.7167, lng: -103.2833 },
      nearbyLandmarks: ["Arena Guadalajara (5 min)", "Zoológico de Guadalajara (3 min)", "Universidad de Guadalajara (15 min)"]
    },
    availability: {
      total: 82,
      available: 82,
      reserved: 0,
      sold: 0
    },
    propertyTax: 4200
  }
];

// Financing Options Data
const financingOptions: FinancingOption[] = [
  {
    id: "contado",
    name: "Pago de Contado",
    downPaymentPercentage: 100,
    months: 1,
    interestRate: 0,
    monthlyPayment: 0,
    totalPayment: 2950000,
    totalInterest: 0,
    benefits: ["15% descuento", "Sin intereses", "Entrega inmediata", "Gastos de escrituración incluidos"]
  },
  {
    id: "credito-12",
    name: "Crédito a 12 meses",
    downPaymentPercentage: 30,
    months: 12,
    interestRate: 12,
    monthlyPayment: 215833,
    totalPayment: 3375000,
    totalInterest: 425000,
    benefits: ["Enganche flexible", "Pagos fijos", "Sin penalización por pago anticipado"]
  },
  {
    id: "credito-24",
    name: "Crédito a 24 meses",
    downPaymentPercentage: 20,
    months: 24,
    interestRate: 15,
    monthlyPayment: 127500,
    totalPayment: 3650000,
    totalInterest: 700000,
    benefits: ["Mensualidades cómodas", "Enganche mínimo", "Seguro de vida incluido"]
  },
  {
    id: "credito-infonavit",
    name: "Crédito INFONAVIT",
    downPaymentPercentage: 10,
    months: 240,
    interestRate: 10.45,
    monthlyPayment: 28750,
    totalPayment: 6900000,
    totalInterest: 3950000,
    benefits: ["Tasa preferencial", "Subsidio gubernamental", "Descuento en seguros", "Apoyo FOVISSSTE"]
  }
];

export default function Properties() {
  const [activeFilter, setActiveFilter] = useState<"casas" | "terrenos" | "todos">("todos");
  const [expandedProperties, setExpandedProperties] = useState<Set<string>>(new Set());
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxImages, setLightboxImages] = useState<PropertyImage[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [savedProperties, setSavedProperties] = useState<Set<string>>(new Set());
  const [activePropertyTab, setActivePropertyTab] = useState<{[key: string]: string}>({});
  
  const revealRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const filterRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const rafIds = useRef<{ magnetic?: number; cardTilt?: number }>({});

  const handleMoreInfo = (propertyType: string) => {
    const contactSection = document.getElementById('contacto');
    contactSection?.scrollIntoView({ behavior: 'smooth' });
  };

  const handlePropertyExpand = (propertyId: string, expanded: boolean) => {
    setExpandedProperties(prev => {
      const newSet = new Set(prev);
      if (expanded) {
        newSet.add(propertyId);
      } else {
        newSet.delete(propertyId);
      }
      return newSet;
    });
  };

  const handleImageGalleryClick = (property: PropertyDetail, imageIndex: number) => {
    setLightboxImages(property.images);
    setLightboxIndex(imageIndex);
    setLightboxOpen(true);
  };

  const handleSaveProperty = (propertyId: string) => {
    setSavedProperties(prev => {
      const newSet = new Set(prev);
      if (newSet.has(propertyId)) {
        newSet.delete(propertyId);
      } else {
        newSet.add(propertyId);
      }
      return newSet;
    });
  };

  const handleTabChange = (propertyId: string, tab: string) => {
    setActivePropertyTab(prev => ({ ...prev, [propertyId]: tab }));
  };

  const filteredProperties = propertyDetails.filter(property => {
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

        {/* Progressive Property Cards with Deep Disclosure */}
        <div className="space-y-8 mb-20">
          {filteredProperties.map((property, index) => (
            <div 
              key={property.id}
              className="reveal-3d"
              ref={(el) => revealRefs.current[index + 2] = el}
            >
              <ExpandableCard
                title={property.title}
                subtitle={`${property.subtitle} • ${property.size}`}
                icon={property.type === "casa" ? <Home className="w-5 h-5" /> : <Square className="w-5 h-5" />}
                defaultExpanded={false}
                onExpandChange={(expanded) => handlePropertyExpand(property.id, expanded)}
                expandTrigger="header"
                className="hover-elevate transition-all duration-300"
                data-testid={`property-card-${property.id}`}
                expandedContent={
                  <div className="space-y-8">
                    {/* Image Gallery Section */}
                    <div className="space-y-4">
                      <h4 className="font-semibold text-lg text-foreground flex items-center gap-2">
                        <Eye className="w-5 h-5 text-primary" />
                        Galería de Imágenes
                      </h4>
                      <ImageGallery
                        images={property.images.map(img => ({
                          id: img.id,
                          url: img.url,
                          thumbnail: img.thumbnail,
                          alt: img.alt,
                          caption: img.caption
                        }))}
                        onImageClick={(index) => handleImageGalleryClick(property, index)}
                        showControls={true}
                        showThumbnails={true}
                        aspectRatio="16:9"
                        autoplay={false}
                        data-testid={`gallery-${property.id}`}
                      />
                    </div>

                    {/* Tabbed Content Section */}
                    <Tabs 
                      value={activePropertyTab[property.id] || "overview"} 
                      onValueChange={(value) => handleTabChange(property.id, value)}
                      className="w-full"
                    >
                      <TabsList className="grid w-full grid-cols-4">
                        <TabsTrigger value="overview" data-testid={`tab-overview-${property.id}`}>
                          Resumen
                        </TabsTrigger>
                        <TabsTrigger value="specs" data-testid={`tab-specs-${property.id}`}>
                          Especificaciones
                        </TabsTrigger>
                        <TabsTrigger value="location" data-testid={`tab-location-${property.id}`}>
                          Ubicación
                        </TabsTrigger>
                        <TabsTrigger value="financing" data-testid={`tab-financing-${property.id}`}>
                          Financiamiento
                        </TabsTrigger>
                      </TabsList>

                      <TabsContent value="overview" className="space-y-6 mt-6">
                        <div className="grid md:grid-cols-2 gap-6">
                          <div>
                            <h5 className="font-semibold text-foreground mb-3">Descripción</h5>
                            <p className="text-muted-foreground leading-relaxed">
                              {property.description}
                            </p>
                          </div>
                          <div>
                            <h5 className="font-semibold text-foreground mb-3">Características Destacadas</h5>
                            <div className="space-y-2">
                              {property.highlights.map((highlight, idx) => (
                                <div key={idx} className="flex items-center gap-2">
                                  <Star className="w-4 h-4 text-primary fill-current flex-shrink-0" />
                                  <span className="text-sm">{highlight}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 bg-muted/50 rounded-lg">
                          <div className="text-center">
                            <div className="text-2xl font-bold text-primary">
                              {property.availability.available}
                            </div>
                            <div className="text-xs text-muted-foreground">Disponibles</div>
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-secondary">
                              ${(property.basePrice / 1000000).toFixed(1)}M
                            </div>
                            <div className="text-xs text-muted-foreground">Precio Base</div>
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-muted-foreground">
                              {property.size}
                            </div>
                            <div className="text-xs text-muted-foreground">Superficie</div>
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-green-600">
                              {property.deliveryDate || 'Inmediata'}
                            </div>
                            <div className="text-xs text-muted-foreground">Entrega</div>
                          </div>
                        </div>
                      </TabsContent>

                      <TabsContent value="specs" className="space-y-6 mt-6">
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                          {property.specifications.map((spec, specIndex) => (
                            <Card key={specIndex} className="p-4">
                              <h5 className="font-semibold text-foreground mb-3 text-center">
                                {spec.category}
                              </h5>
                              <div className="space-y-3">
                                {spec.items.map((item, itemIndex) => (
                                  <div key={itemIndex} className="flex items-center justify-between">
                                    <span className="text-sm text-muted-foreground">
                                      {item.label}
                                    </span>
                                    <span className="text-sm font-medium">
                                      {item.value}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </Card>
                          ))}
                        </div>
                      </TabsContent>

                      <TabsContent value="location" className="space-y-6 mt-6">
                        <div className="grid md:grid-cols-2 gap-6">
                          <Card className="p-6">
                            <h5 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                              <MapPin className="w-5 h-5 text-primary" />
                              Ubicación
                            </h5>
                            <div className="space-y-2">
                              <p className="text-sm">
                                <span className="font-medium">Zona:</span> {property.location.neighborhood}
                              </p>
                              {property.location.coordinates && (
                                <p className="text-sm text-muted-foreground">
                                  Lat: {property.location.coordinates.lat}, Lng: {property.location.coordinates.lng}
                                </p>
                              )}
                            </div>
                          </Card>

                          <Card className="p-6">
                            <h5 className="font-semibold text-foreground mb-4">Lugares de Interés</h5>
                            <div className="space-y-2">
                              {property.location.nearbyLandmarks.map((landmark, idx) => (
                                <div key={idx} className="flex items-center gap-2">
                                  <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
                                  <span className="text-sm">{landmark}</span>
                                </div>
                              ))}
                            </div>
                          </Card>
                        </div>
                      </TabsContent>

                      <TabsContent value="financing" className="space-y-6 mt-6">
                        <div className="grid md:grid-cols-2 gap-6">
                          {financingOptions.map((option, optionIndex) => (
                            <Card key={optionIndex} className="p-6 hover-elevate">
                              <div className="flex items-center justify-between mb-4">
                                <h5 className="font-semibold text-foreground flex items-center gap-2">
                                  <CreditCard className="w-5 h-5 text-primary" />
                                  {option.name}
                                </h5>
                                {option.downPaymentPercentage === 100 ? (
                                  <Badge variant="secondary" className="bg-green-100 text-green-800">
                                    Recomendado
                                  </Badge>
                                ) : null}
                              </div>

                              <div className="space-y-3 mb-4">
                                <div className="flex justify-between">
                                  <span className="text-sm text-muted-foreground">Enganche</span>
                                  <span className="text-sm font-medium">{option.downPaymentPercentage}%</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-sm text-muted-foreground">Plazo</span>
                                  <span className="text-sm font-medium">{option.months} meses</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-sm text-muted-foreground">Tasa</span>
                                  <span className="text-sm font-medium">{option.interestRate}% anual</span>
                                </div>
                                {option.monthlyPayment > 0 && (
                                  <div className="flex justify-between border-t pt-2">
                                    <span className="text-sm font-medium">Pago mensual</span>
                                    <span className="text-sm font-bold text-primary">
                                      ${option.monthlyPayment.toLocaleString()}
                                    </span>
                                  </div>
                                )}
                              </div>

                              <div className="space-y-1 mb-4">
                                <h6 className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                                  Beneficios
                                </h6>
                                {option.benefits.map((benefit, idx) => (
                                  <div key={idx} className="flex items-center gap-2">
                                    <Check className="w-3 h-3 text-green-600 flex-shrink-0" />
                                    <span className="text-xs">{benefit}</span>
                                  </div>
                                ))}
                              </div>

                              <Button 
                                className="w-full" 
                                variant={option.downPaymentPercentage === 100 ? "default" : "outline"}
                                size="sm"
                                onClick={() => handleMoreInfo(property.type)}
                                data-testid={`finance-option-${property.id}-${optionIndex}`}
                              >
                                <PiggyBank className="w-4 h-4 mr-2" />
                                Solicitar Información
                              </Button>
                            </Card>
                          ))}
                        </div>
                      </TabsContent>
                    </Tabs>
                  </div>
                }
              >
                {/* Compact Property Overview */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <Badge 
                          variant="secondary" 
                          className="bg-primary/10 text-primary border-primary/20"
                        >
                          {property.availability.available} Disponibles
                        </Badge>
                        <Badge 
                          variant="outline"
                          className="flex items-center gap-1"
                        >
                          <MapPin className="w-3 h-3" />
                          {property.location.neighborhood}
                        </Badge>
                      </div>
                      <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                        {property.description.substring(0, 120)}...
                      </p>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        {property.features.slice(0, 4).map((feature, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <Check className="w-3 h-3 text-primary flex-shrink-0" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="text-right ml-6">
                      <div className="text-sm text-muted-foreground mb-1">Desde</div>
                      <div className="text-2xl font-bold text-primary mb-2">
                        ${(property.basePrice / 1000000).toFixed(1)}M
                      </div>
                      <div className="space-y-2">
                        <Button
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSaveProperty(property.id);
                          }}
                          variant={savedProperties.has(property.id) ? "default" : "outline"}
                          className="w-full"
                          data-testid={`save-property-${property.id}`}
                        >
                          <Heart 
                            className={`w-4 h-4 mr-1 ${
                              savedProperties.has(property.id) ? 'fill-current' : ''
                            }`} 
                          />
                          {savedProperties.has(property.id) ? 'Guardado' : 'Guardar'}
                        </Button>
                        <Button
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleMoreInfo(property.type);
                          }}
                          className="w-full"
                          data-testid={`contact-property-${property.id}`}
                        >
                          <ChevronRight className="w-4 h-4 ml-1" />
                          Contactar
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </ExpandableCard>
            </div>
          ))}
        </div>

        {/* Lightbox Modal for Image Viewing */}
        <LightboxModal
          images={lightboxImages}
          isOpen={lightboxOpen}
          onClose={() => setLightboxOpen(false)}
          initialIndex={lightboxIndex}
          onIndexChange={setLightboxIndex}
          showThumbnails={true}
          showControls={true}
          showDownload={false}
          showShare={false}
          allowZoom={true}
          showCounter={true}
        />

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