import { useState, useMemo, useEffect } from "react";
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
    answer: 'Torrentera 2 está estratégicamente ubicado en Calle Fernando Calderón 5035, Huentitan, Jalisco. Una zona de alto crecimiento y valorización inmobiliaria, con excelente conectividad hacia el centro de la ciudad y principales vías de comunicación.',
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
  const [expandedCategories, setExpandedCategories] = useState<string[]>([]);
  const [showAllQuestions, setShowAllQuestions] = useState<{[key: string]: boolean}>({});
  const [showSearchMode, setShowSearchMode] = useState<boolean>(false);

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
    if (!value.trim()) {
      setShowSearchMode(false);
    }
  };

  const handleCategoryToggle = (categoryId: string) => {
    setExpandedCategories(prev => 
      prev.includes(categoryId) 
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const handleShowMoreQuestions = (categoryId: string) => {
    setShowAllQuestions(prev => ({ ...prev, [categoryId]: true }));
  };

  const getPriorityQuestions = (categoryFAQs: FAQItem[], categoryId: string) => {
    const priorityOnes = categoryFAQs.filter(faq => faq.priority === 1);
    const showAll = showAllQuestions[categoryId];
    return showAll ? categoryFAQs : priorityOnes;
  };

  useEffect(() => {
    if (showSearchMode) {
      setTimeout(() => {
        document.getElementById('faq-search')?.focus();
      }, 100);
    }
  }, [showSearchMode]);

  return (
    <section className="py-4 bg-background" id="preguntas-frecuentes" data-testid="faq-section">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-6">
          <h2 className="text-lg md:text-xl font-bold text-secondary mb-2 signature-underline">
            Preguntas Frecuentes
          </h2>
          <p className="text-xs text-muted-foreground max-w-2xl mx-auto">
            Encuentra respuestas a las preguntas más comunes sobre Torrentera 2.
          </p>
        </div>

        {/* Search Only (Simplified) */}
        {(searchTerm || selectedCategory) && (
          <div className="mb-4">
            <Card className="p-3 border-muted/30">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  id="faq-search"
                  type="text"
                  placeholder="Buscar en preguntas frecuentes..."
                  value={searchTerm}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  className="pl-10 pr-4 py-2 text-sm h-10 border-border/50 bg-background"
                  data-testid="faq-search-input"
                />
              </div>
            </Card>
          </div>
        )}

        {/* Search Results Summary */}
        {searchTerm && (
          <div className="mb-4">
            <div className="p-3 bg-muted/10 border border-muted/20 rounded-lg">
              <p className="text-xs text-muted-foreground">
                {filteredFAQs.length} resultado{filteredFAQs.length !== 1 ? 's' : ''} para "{searchTerm}"
              </p>
            </div>
          </div>
        )}

        {/* FAQ Content */}
        {(searchTerm || showSearchMode) ? (
          // Search Results View (Original Structure)
          <div className="space-y-2">
            {Object.keys(groupedFAQs).length === 0 ? (
              <Card className="p-6 text-center">
                <div className="max-w-sm mx-auto">
                  <Search className="w-8 h-8 text-muted-foreground mx-auto mb-3" />
                  <h3 className="text-base font-semibold text-foreground mb-2">
                    No se encontraron preguntas
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    Intenta con términos diferentes.
                  </p>
                  <Badge
                    variant="outline"
                    className="cursor-pointer hover-elevate text-xs"
                    onClick={() => {
                      setSearchTerm('');
                      setSelectedCategory(null);
                    }}
                    data-testid="clear-search"
                  >
                    Limpiar búsqueda
                  </Badge>
                </div>
              </Card>
            ) : (
              faqCategories
                .filter(category => groupedFAQs[category.id]?.length > 0)
                .map((category) => {
                  const IconComponent = category.icon;
                  const categoryFAQs = groupedFAQs[category.id];
                  
                  return (
                    <div key={category.id} className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <div className={`p-1 rounded-md ${category.color} border`}>
                          <IconComponent className="w-3 h-3" />
                        </div>
                        <h3 className="text-sm font-semibold text-foreground">
                          {category.name}
                        </h3>
                        <Badge variant="secondary" className="ml-auto text-xs">
                          {categoryFAQs.length}
                        </Badge>
                      </div>
                      <Card className="border-muted/30">
                        <CardContent className="p-2">
                          <Accordion
                            type="multiple"
                            value={openItems}
                            onValueChange={handleAccordionChange}
                            className="space-y-1"
                          >
                            {categoryFAQs.map((faq) => (
                              <AccordionItem
                                key={faq.id}
                                value={faq.id}
                                className="border border-muted/20 rounded-md px-2 py-0.5 hover-elevate transition-all duration-300"
                                data-testid={`faq-item-${faq.id}`}
                              >
                                <AccordionTrigger className="text-left hover:no-underline group py-1.5">
                                  <div className="flex items-start space-x-2 flex-1">
                                    <ChevronRight className="w-3 h-3 text-primary mt-0.5 group-data-[state=open]:rotate-90 transition-transform duration-200" />
                                    <span className="font-medium text-xs text-foreground group-hover:text-primary transition-colors duration-200">
                                      {faq.question}
                                    </span>
                                  </div>
                                </AccordionTrigger>
                                <AccordionContent className="pb-1">
                                  <div className="pl-4">
                                    <p className="text-xs text-muted-foreground leading-relaxed mb-1">
                                      {faq.answer}
                                    </p>
                                    {faq.tags.length > 0 && (
                                      <div className="flex flex-wrap gap-1">
                                        {faq.tags.slice(0, 3).map((tag, index) => (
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
        ) : (
          // Compact Category View (New Structure)
          <div className="space-y-3">
            {/* Search Trigger */}
            <Card 
              className="p-4 border-muted/30 hover-elevate cursor-pointer transition-all duration-300" 
              onClick={() => setShowSearchMode(true)}
              data-testid="search-trigger"
            >
              <div className="flex items-center space-x-3">
                <Search className="w-5 h-5 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">Buscar en preguntas frecuentes...</span>
              </div>
            </Card>

            {/* Category Accordions */}
            {faqCategories.map((category) => {
              const IconComponent = category.icon;
              const categoryFAQs = faqData.filter(faq => faq.category === category.id);
              const isExpanded = expandedCategories.includes(category.id);
              const displayedQuestions = getPriorityQuestions(categoryFAQs, category.id);
              const hasMoreQuestions = displayedQuestions.length < categoryFAQs.length;
              
              return (
                <Card key={category.id} className="border-muted/30 overflow-hidden">
                  {/* Category Header */}
                  <div 
                    className="p-4 cursor-pointer hover-elevate transition-all duration-300 border-b border-muted/20"
                    onClick={() => handleCategoryToggle(category.id)}
                    data-testid={`category-toggle-${category.id}`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-lg ${category.color} border`}>
                          <IconComponent className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="text-base font-semibold text-foreground">
                            {category.name}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {category.description}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant="secondary" className="text-xs">
                          {categoryFAQs.length}
                        </Badge>
                        <ChevronRight className={`w-5 h-5 text-muted-foreground transition-transform duration-200 ${isExpanded ? 'rotate-90' : ''}`} />
                      </div>
                    </div>
                  </div>

                  {/* Expanded Content */}
                  {isExpanded && (
                    <CardContent className="p-4">
                      <Accordion
                        type="multiple"
                        value={openItems}
                        onValueChange={handleAccordionChange}
                        className="space-y-2"
                      >
                        {displayedQuestions.map((faq) => (
                          <AccordionItem
                            key={faq.id}
                            value={faq.id}
                            className="border border-muted/20 rounded-lg px-3 py-1 hover-elevate transition-all duration-300"
                            data-testid={`faq-item-${faq.id}`}
                          >
                            <AccordionTrigger className="text-left hover:no-underline group py-2">
                              <div className="flex items-start space-x-3 flex-1">
                                <ChevronRight className="w-4 h-4 text-primary mt-0.5 group-data-[state=open]:rotate-90 transition-transform duration-200" />
                                <span className="font-medium text-sm text-foreground group-hover:text-primary transition-colors duration-200">
                                  {faq.question}
                                </span>
                              </div>
                            </AccordionTrigger>
                            <AccordionContent className="pb-2">
                              <div className="pl-7">
                                <p className="text-sm text-muted-foreground leading-relaxed mb-2">
                                  {faq.answer}
                                </p>
                                {faq.tags.length > 0 && (
                                  <div className="flex flex-wrap gap-1">
                                    {faq.tags.slice(0, 3).map((tag, index) => (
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

                      {/* Show More Button */}
                      {hasMoreQuestions && (
                        <div className="mt-4 text-center">
                          <Badge
                            variant="outline"
                            className="cursor-pointer hover-elevate px-4 py-2 text-sm"
                            onClick={() => handleShowMoreQuestions(category.id)}
                            data-testid={`show-more-${category.id}`}
                          >
                            Ver {categoryFAQs.length - displayedQuestions.length} preguntas más
                          </Badge>
                        </div>
                      )}
                    </CardContent>
                  )}
                </Card>
              );
            })}
          </div>
        )}

        {/* Contact CTA */}
        <div className="mt-8">
          <Card className="p-4 bg-gradient-to-r from-primary/5 to-secondary/5 border-primary/20">
            <div className="text-center">
              <h3 className="text-lg font-bold text-foreground mb-2">
                ¿No encontraste tu respuesta?
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                Contáctanos directamente para resolver tus dudas.
              </p>
              <a
                href="#contacto"
                className="inline-flex items-center space-x-2 bg-primary text-primary-foreground px-6 py-2 rounded-lg text-sm font-semibold hover-elevate active-elevate-2 transition-all duration-300"
                data-testid="contact-cta"
              >
                <span>Contáctanos</span>
                <ChevronRight className="w-4 h-4" />
              </a>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}