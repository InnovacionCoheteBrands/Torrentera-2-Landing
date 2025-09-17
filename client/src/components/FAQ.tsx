import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Search, MapPin, Home, DollarSign, FileText, Scale, ChevronRight, HelpCircle } from "lucide-react";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  tags: string[];
  priority: number;
}

interface FAQCategory {
  id: string;
  name: string;
  description: string;
  icon: any;
  color: string;
}

const faqCategories: FAQCategory[] = [
  {
    id: 'ubicacion',
    name: 'Ubicación',
    description: 'Localización y beneficios del desarrollo',
    icon: MapPin,
    color: 'bg-green-100 text-green-800 border-green-300'
  },
  {
    id: 'amenidades',
    name: 'Amenidades',
    description: 'Servicios y espacios recreativos',
    icon: Home,
    color: 'bg-blue-100 text-blue-800 border-blue-300'
  },
  {
    id: 'precios',
    name: 'Precios',
    description: 'Costos y opciones de financiamiento',
    icon: DollarSign,
    color: 'bg-yellow-100 text-yellow-800 border-yellow-300'
  },
  {
    id: 'proceso',
    name: 'Proceso',
    description: 'Pasos para adquirir tu propiedad',
    icon: FileText,
    color: 'bg-purple-100 text-purple-800 border-purple-300'
  },
  {
    id: 'legal',
    name: 'Legal',
    description: 'Aspectos jurídicos y documentación',
    icon: Scale,
    color: 'bg-red-100 text-red-800 border-red-300'
  }
];

const faqData: FAQItem[] = [
  // Ubicación
  {
    id: 'ubicacion-1',
    question: '¿Dónde se encuentra ubicado Torrentera 2?',
    answer: 'Torrentera 2 está estratégicamente ubicado en Huentitán, Guadalajara, Jalisco. Una zona de alto crecimiento y valorización inmobiliaria, con excelente conectividad hacia el centro de la ciudad y principales vías de comunicación.',
    category: 'ubicacion',
    tags: ['ubicación', 'huentitán', 'guadalajara', 'zona'],
    priority: 1
  },
  {
    id: 'ubicacion-2',
    question: '¿Qué lugares importantes están cerca del desarrollo?',
    answer: 'Nos encontramos muy cerca de la Arena Guadalajara, Zoológico Guadalajara, y el Bosque de la Primavera. También tenemos fácil acceso a centros comerciales, hospitales, universidades y el aeroporto internacional.',
    category: 'ubicacion',
    tags: ['arena guadalajara', 'zoológico', 'bosque primavera', 'servicios'],
    priority: 2
  },
  {
    id: 'ubicacion-3',
    question: '¿Cómo es el transporte y acceso al lugar?',
    answer: 'El desarrollo cuenta con excelente conectividad a través de la Carretera a Colotlán y Periférico Norte. Hay rutas de transporte público disponibles y está a solo 25 minutos del centro de Guadalajara.',
    category: 'ubicacion',
    tags: ['transporte', 'acceso', 'carretera', 'periférico'],
    priority: 3
  },
  {
    id: 'ubicacion-4',
    question: '¿Por qué Huentitán es una buena zona para invertir?',
    answer: 'Huentitán es una de las zonas con mayor crecimiento en Guadalajara. La construcción de la Arena Guadalajara y otros proyectos han impulsado significativamente la valorización de la zona, ofreciendo un excelente potencial de inversión.',
    category: 'ubicacion',
    tags: ['inversión', 'crecimiento', 'valorización', 'potencial'],
    priority: 1
  },

  // Amenidades
  {
    id: 'amenidades-1',
    question: '¿Qué amenidades incluye el desarrollo?',
    answer: 'Torrentera 2 cuenta con alberca, gimnasio completamente equipado, cancha deportiva, área de juegos infantiles, jardines y área verde, además de caseta de vigilancia con acceso controlado 24/7.',
    category: 'amenidades',
    tags: ['alberca', 'gimnasio', 'cancha', 'juegos', 'jardines', 'seguridad'],
    priority: 1
  },
  {
    id: 'amenidades-2',
    question: '¿El gimnasio tiene equipamiento completo?',
    answer: 'Sí, el gimnasio cuenta con equipamiento moderno para ejercicio cardiovascular y de fuerza, así como área de peso libre. También incluye vestidores y regaderas para mayor comodidad de los residentes.',
    category: 'amenidades',
    tags: ['gimnasio', 'equipamiento', 'cardiovascular', 'pesas', 'vestidores'],
    priority: 2
  },
  {
    id: 'amenidades-3',
    question: '¿Hay restricciones de horario para usar las amenidades?',
    answer: 'Las amenidades están disponibles de 6:00 AM a 10:00 PM todos los días. La alberca y gimnasio pueden tener horarios específicos de mantenimiento que se comunican con anticipación a los residentes.',
    category: 'amenidades',
    tags: ['horarios', 'alberca', 'gimnasio', 'mantenimiento', 'disponibilidad'],
    priority: 3
  },
  {
    id: 'amenidades-4',
    question: '¿Las amenidades tienen costo adicional?',
    answer: 'No, todas las amenidades están incluidas en tu inversión. Solo existe una cuota de mantenimiento mensual muy accesible que cubre el mantenimiento de las áreas comunes y servicios.',
    category: 'amenidades',
    tags: ['costo', 'mantenimiento', 'mensual', 'incluidas', 'cuota'],
    priority: 2
  },

  // Precios
  {
    id: 'precios-1',
    question: '¿Cuáles son los precios de las casas modelo?',
    answer: 'Las casas modelo tienen precios desde $1,500,000 hasta $2,800,000 pesos, dependiendo de la superficie y ubicación dentro del desarrollo. Todas incluyen construcción de alta calidad y acabados premium.',
    category: 'precios',
    tags: ['casas', 'precios', 'modelo', 'construcción', 'acabados'],
    priority: 1
  },
  {
    id: 'precios-2',
    question: '¿Qué precio tienen los terrenos?',
    answer: 'Los terrenos van desde $800,000 hasta $1,200,000 pesos, con superficies de 120m² a 200m². El precio varía según la ubicación, tamaño y características específicas del lote.',
    category: 'precios',
    tags: ['terrenos', 'precios', 'superficies', 'lotes', 'ubicación'],
    priority: 1
  },
  {
    id: 'precios-3',
    question: '¿Qué opciones de financiamiento ofrecen?',
    answer: 'Ofrecemos financiamiento directo con enganches desde 20% y plazos hasta 36 meses sin intereses. También trabajamos con instituciones bancarias para créditos hipotecarios con las mejores condiciones del mercado.',
    category: 'precios',
    tags: ['financiamiento', 'enganche', 'plazos', 'créditos', 'bancarios'],
    priority: 2
  },
  {
    id: 'precios-4',
    question: '¿Los precios incluyen servicios?',
    answer: 'Los precios incluyen conexiones para todos los servicios: agua, luz, drenaje, gas natural y fibra óptica. También incluyen el acceso a todas las amenidades del desarrollo.',
    category: 'precios',
    tags: ['servicios', 'agua', 'luz', 'gas', 'internet', 'incluidos'],
    priority: 3
  },

  // Proceso
  {
    id: 'proceso-1',
    question: '¿Cuáles son los pasos para comprar?',
    answer: '1) Visita y elección de propiedad, 2) Apartado con $50,000, 3) Revisión y firma de contrato, 4) Entrega de enganche, 5) Inicio de construcción (si aplica), 6) Entrega y escrituración.',
    category: 'proceso',
    tags: ['pasos', 'compra', 'apartado', 'contrato', 'escrituración'],
    priority: 1
  },
  {
    id: 'proceso-2',
    question: '¿Cuánto tiempo toma el proceso completo?',
    answer: 'Para terrenos, el proceso toma de 30 a 60 días desde la firma del contrato hasta la entrega. Para casas modelo, puede tomar de 4 a 6 meses si requiere construcción personalizada.',
    category: 'proceso',
    tags: ['tiempo', 'proceso', 'terrenos', 'casas', 'entrega'],
    priority: 2
  },
  {
    id: 'proceso-3',
    question: '¿Puedo reservar una propiedad antes de tomar la decisión final?',
    answer: 'Sí, puedes apartar tu propiedad por 15 días con $10,000 pesos. Este monto se descuenta del apartado oficial si decides proceder con la compra.',
    category: 'proceso',
    tags: ['reservar', 'apartar', 'decisión', 'tiempo', 'monto'],
    priority: 3
  },
  {
    id: 'proceso-4',
    question: '¿Qué pasa si necesito cancelar mi compra?',
    answer: 'Tenemos políticas flexibles de cancelación dentro de los primeros 30 días. Después de este período, se evalúa caso por caso, siempre buscando la mejor solución para nuestros clientes.',
    category: 'proceso',
    tags: ['cancelación', 'políticas', 'flexibles', 'evaluación', 'solución'],
    priority: 4
  },

  // Legal
  {
    id: 'legal-1',
    question: '¿Cuentan con todos los permisos legales?',
    answer: 'Sí, contamos con todas las licencias y permisos vigentes: uso de suelo, impacto ambiental, construcción, y fraccionamiento. Todos nuestros documentos están en orden y disponibles para revisión.',
    category: 'legal',
    tags: ['permisos', 'licencias', 'uso suelo', 'fraccionamiento', 'legal'],
    priority: 1
  },
  {
    id: 'legal-2',
    question: '¿Cómo se manejan las escrituras?',
    answer: 'Las escrituras se tramitan a través de un notario público certificado. El proceso incluye la protocolización del contrato y registro en el Registro Público de la Propiedad para garantizar la propiedad legal.',
    category: 'legal',
    tags: ['escrituras', 'notario', 'registro', 'propiedad', 'legal'],
    priority: 2
  },
  {
    id: 'legal-3',
    question: '¿Qué garantías ofrecen?',
    answer: 'Ofrecemos garantía de 2 años en construcción y acabados para casas modelo. Para terrenos, garantizamos la entrega libre de gravámenes y con todos los servicios conectados según el contrato.',
    category: 'legal',
    tags: ['garantías', 'construcción', 'acabados', 'gravámenes', 'servicios'],
    priority: 3
  },
  {
    id: 'legal-4',
    question: '¿Los extranjeros pueden comprar propiedades?',
    answer: 'Sí, los extranjeros pueden adquirir propiedades a través de un fideicomiso bancario. Nosotros los asesoramos en todo el proceso y los conectamos con las instituciones adecuadas.',
    category: 'legal',
    tags: ['extranjeros', 'fideicomiso', 'bancario', 'asesoría', 'instituciones'],
    priority: 4
  }
];

export default function FAQ() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [openItems, setOpenItems] = useState<string[]>([]);

  const filteredFAQs = useMemo(() => {
    let filtered = faqData;
    
    // Filter by search term
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(faq => 
        faq.question.toLowerCase().includes(term) ||
        faq.answer.toLowerCase().includes(term) ||
        faq.tags.some(tag => tag.toLowerCase().includes(term))
      );
    }
    
    // Filter by category
    if (selectedCategory) {
      filtered = filtered.filter(faq => faq.category === selectedCategory);
    }
    
    // Sort by priority
    return filtered.sort((a, b) => a.priority - b.priority);
  }, [searchTerm, selectedCategory]);

  const groupedFAQs = useMemo(() => {
    const groups: { [key: string]: FAQItem[] } = {};
    filteredFAQs.forEach(faq => {
      if (!groups[faq.category]) {
        groups[faq.category] = [];
      }
      groups[faq.category].push(faq);
    });
    return groups;
  }, [filteredFAQs]);

  const handleAccordionChange = (value: string[]) => {
    setOpenItems(value);
  };

  const handleCategoryFilter = (categoryId: string | null) => {
    setSelectedCategory(prev => prev === categoryId ? null : categoryId);
    setOpenItems([]); // Reset open items when changing category
  };

  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    setOpenItems([]); // Reset open items when searching
  };

  return (
    <section className="py-24 bg-background" id="preguntas-frecuentes" data-testid="faq-section">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4 signature-underline">
            Preguntas Frecuentes
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
            Encuentra respuestas a las preguntas más comunes sobre Torrentera 2. 
            Si no encuentras lo que buscas, ¡contáctanos directamente!
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-12">
          <Card className="p-6 border-muted/30">
            {/* Search Input */}
            <div className="mb-6">
              <Label htmlFor="faq-search" className="text-base font-medium text-foreground mb-3 block">
                Buscar preguntas
              </Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
                <Input
                  id="faq-search"
                  type="text"
                  placeholder="Busca por palabra clave: precios, ubicación, amenidades..."
                  value={searchTerm}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  className="pl-12 pr-4 py-3 text-lg border-border/50 bg-background"
                  data-testid="faq-search-input"
                />
              </div>
            </div>

            {/* Category Filters */}
            <div className="space-y-3">
              <Label className="text-base font-medium text-foreground">
                Filtrar por categoría
              </Label>
              <div className="flex flex-wrap gap-3">
                <Badge
                  variant={selectedCategory === null ? "default" : "secondary"}
                  className={`cursor-pointer px-4 py-2 hover-elevate transition-all duration-300 ${
                    selectedCategory === null 
                      ? 'bg-primary text-primary-foreground' 
                      : 'bg-muted text-muted-foreground hover:bg-primary/10'
                  }`}
                  onClick={() => handleCategoryFilter(null)}
                  data-testid="filter-all"
                >
                  <HelpCircle className="w-4 h-4 mr-2" />
                  Todas las categorías
                </Badge>
                {faqCategories.map((category) => {
                  const IconComponent = category.icon;
                  return (
                    <Badge
                      key={category.id}
                      variant={selectedCategory === category.id ? "default" : "secondary"}
                      className={`cursor-pointer px-4 py-2 hover-elevate transition-all duration-300 ${
                        selectedCategory === category.id 
                          ? 'bg-primary text-primary-foreground' 
                          : 'bg-muted text-muted-foreground hover:bg-primary/10'
                      }`}
                      onClick={() => handleCategoryFilter(category.id)}
                      data-testid={`filter-${category.id}`}
                    >
                      <IconComponent className="w-4 h-4 mr-2" />
                      {category.name}
                    </Badge>
                  );
                })}
              </div>
            </div>
          </Card>
        </div>

        {/* Results Summary */}
        {(searchTerm || selectedCategory) && (
          <div className="mb-8">
            <Card className="p-4 bg-muted/10 border-muted/20">
              <p className="text-sm text-muted-foreground">
                Mostrando {filteredFAQs.length} preguntas
                {searchTerm && ` que contienen "${searchTerm}"`}
                {selectedCategory && ` en la categoría "${faqCategories.find(c => c.id === selectedCategory)?.name}"`}
              </p>
            </Card>
          </div>
        )}

        {/* FAQ Content */}
        <div className="space-y-8">
          {Object.keys(groupedFAQs).length === 0 ? (
            <Card className="p-12 text-center">
              <div className="max-w-md mx-auto">
                <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  No se encontraron preguntas
                </h3>
                <p className="text-muted-foreground mb-4">
                  No encontramos preguntas que coincidan con tu búsqueda. 
                  Intenta con términos diferentes o contacta directamente con nosotros.
                </p>
                <div className="flex justify-center">
                  <Badge
                    variant="outline"
                    className="cursor-pointer hover-elevate"
                    onClick={() => {
                      setSearchTerm('');
                      setSelectedCategory(null);
                    }}
                    data-testid="clear-search"
                  >
                    Limpiar búsqueda
                  </Badge>
                </div>
              </div>
            </Card>
          ) : (
            faqCategories
              .filter(category => groupedFAQs[category.id]?.length > 0)
              .map((category) => {
                const IconComponent = category.icon;
                const categoryFAQs = groupedFAQs[category.id];
                
                return (
                  <div key={category.id} className="space-y-4">
                    {/* Category Header */}
                    <div className="flex items-center space-x-3">
                      <div className={`p-3 rounded-xl ${category.color} border`}>
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-foreground">
                          {category.name}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {category.description}
                        </p>
                      </div>
                      <Badge variant="secondary" className="ml-auto">
                        {categoryFAQs.length} pregunta{categoryFAQs.length !== 1 ? 's' : ''}
                      </Badge>
                    </div>

                    {/* FAQ Items */}
                    <Card className="border-muted/30">
                      <CardContent className="p-6">
                        <Accordion
                          type="multiple"
                          value={openItems}
                          onValueChange={handleAccordionChange}
                          className="space-y-4"
                        >
                          {categoryFAQs.map((faq) => (
                            <AccordionItem
                              key={faq.id}
                              value={faq.id}
                              className="border border-muted/20 rounded-lg px-6 py-2 hover-elevate transition-all duration-300"
                              data-testid={`faq-item-${faq.id}`}
                            >
                              <AccordionTrigger className="text-left hover:no-underline group py-4">
                                <div className="flex items-start space-x-3 flex-1">
                                  <ChevronRight className="w-5 h-5 text-primary mt-1 group-data-[state=open]:rotate-90 transition-transform duration-200" />
                                  <span className="font-medium text-foreground group-hover:text-primary transition-colors duration-200">
                                    {faq.question}
                                  </span>
                                </div>
                              </AccordionTrigger>
                              <AccordionContent className="pb-4">
                                <div className="pl-8">
                                  <p className="text-muted-foreground leading-relaxed mb-4">
                                    {faq.answer}
                                  </p>
                                  
                                  {/* Tags */}
                                  {faq.tags.length > 0 && (
                                    <div className="flex flex-wrap gap-2">
                                      {faq.tags.map((tag, index) => (
                                        <Badge
                                          key={index}
                                          variant="outline"
                                          className="text-xs cursor-pointer hover-elevate"
                                          onClick={() => handleSearchChange(tag)}
                                          data-testid={`tag-${tag}`}
                                        >
                                          {tag}
                                        </Badge>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              </AccordionContent>
                            </AccordionItem>
                          ))}
                        </Accordion>
                      </CardContent>
                    </Card>
                  </div>
                );
              })
          )}
        </div>

        {/* Contact CTA */}
        <div className="mt-16">
          <Card className="p-8 bg-gradient-to-r from-primary/5 to-secondary/5 border-primary/20">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-foreground mb-4">
                ¿No encontraste lo que buscabas?
              </h3>
              <p className="text-lg text-muted-foreground mb-6">
                Nuestro equipo de asesores especializados está listo para resolver 
                todas tus dudas sobre Torrentera 2.
              </p>
              <div className="flex justify-center">
                <a
                  href="#contacto"
                  className="inline-flex items-center space-x-2 bg-primary text-primary-foreground px-8 py-3 rounded-xl font-semibold hover-elevate active-elevate-2 transition-all duration-300"
                  data-testid="contact-cta"
                >
                  <span>Contáctanos Ahora</span>
                  <ChevronRight className="w-5 h-5" />
                </a>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}