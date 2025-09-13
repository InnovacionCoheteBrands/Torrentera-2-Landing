import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Phone, Mail, MapPin, Clock, ArrowRight, ArrowLeft, Check, MessageCircle, Home, Users } from "lucide-react";

interface FormData {
  nombre: string;
  email: string;
  telefono: string;
  interes: string;
  mensaje: string;
}

export default function ContactForm() {
  const { toast } = useToast();
  const [formData, setFormData] = useState<FormData>({
    nombre: '',
    email: '',
    telefono: '',
    interes: '',
    mensaje: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [showDock, setShowDock] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  
  // Dock flotante al hacer scroll
  useEffect(() => {
    const handleScroll = () => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
        setShowDock(!isVisible && window.scrollY > 500);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call //todo: remove mock functionality
    setTimeout(() => {
      console.log('Contact form submitted:', formData);
      toast({
        title: "¡Solicitud enviada!",
        description: "Nos pondremos en contacto contigo muy pronto.",
      });
      
      // Reset form
      setFormData({
        nombre: '',
        email: '',
        telefono: '',
        interes: '',
        mensaje: ''
      });
      setIsSubmitting(false);
    }, 1000);
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Teléfono",
      details: ["(33) 1234-5678", "(33) 8765-4321"],
      action: "tel:+523312345678"
    },
    {
      icon: Mail,
      title: "Email",
      details: ["ventas@torrentera2.com", "info@torrentera2.com"],
      action: "mailto:ventas@torrentera2.com"
    },
    {
      icon: MapPin,
      title: "Dirección",
      details: ["Huentitán, Guadalajara", "Jalisco, México"],
      action: null
    },
    {
      icon: Clock,
      title: "Horarios",
      details: ["Lun-Vie: 9:00-18:00", "Sáb: 9:00-14:00"],
      action: null
    }
  ];

  return (
    <section ref={sectionRef} className="py-24 bg-background" id="contacto" data-testid="contact-section">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4 signature-underline">
            ¿Por qué Invertir en Torrentera 2?
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
            Invertir en Torrentera 2 es una decisión inteligente ya que Huentitán es una de las zonas con mayor 
            crecimiento, gracias a proyectos importantes como la Arena Guadalajara.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Conversational Form */}
          <div className="space-y-8">
            {/* Progress Indicator */}
            <div className="glass-card p-6 rounded-2xl">
              <div className="flex items-center justify-between mb-4">
                <span className="font-display text-lg text-foreground">Paso {currentStep} de 2</span>
                <span className="text-sm text-muted-foreground">
                  {currentStep === 1 ? 'Información básica' : 'Preferencias e intereses'}
                </span>
              </div>
              
              <div className="flex space-x-2">
                <div className={`h-2 rounded-full flex-1 transition-all duration-500 ${
                  currentStep >= 1 ? 'bg-gradient-to-r from-primary to-secondary' : 'bg-muted'
                }`} />
                <div className={`h-2 rounded-full flex-1 transition-all duration-500 delay-200 ${
                  currentStep >= 2 ? 'bg-gradient-to-r from-primary to-secondary' : 'bg-muted'
                }`} />
              </div>
            </div>

            <Card className="shadow-2xl glass-card">
              <CardHeader>
                <CardTitle className="text-2xl font-display font-display-bold text-card-foreground signature-underline">
                  {currentStep === 1 ? '¡Hablemos!' : '¿Qué te interesa más?'}
                </CardTitle>
                <p className="text-muted-foreground text-lg">
                  {currentStep === 1 
                    ? 'Cuéntanos un poco sobre ti para poder ayudarte mejor'
                    : 'Selecciona el tipo de propiedad que mejor se adapte a tus necesidades'
                  }
                </p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-8">
                  {currentStep === 1 ? (
                    /* Paso 1: Información Básica */
                    <div className="space-y-6 scroll-reveal-scale">
                      <div className="space-y-4">
                        <Label htmlFor="nombre" className="flex items-center space-x-2 text-lg font-medium text-foreground">
                          <Users className="w-5 h-5 text-primary" />
                          <span>¿Cómo te llamas?</span>
                        </Label>
                        <Input
                          id="nombre"
                          type="text"
                          value={formData.nombre}
                          onChange={(e) => handleInputChange('nombre', e.target.value)}
                          placeholder="Tu nombre completo"
                          required
                          className="text-lg p-4 border-2 focus:border-primary"
                          data-testid="input-nombre"
                        />
                      </div>

                      <div className="space-y-4">
                        <Label htmlFor="email" className="flex items-center space-x-2 text-lg font-medium text-foreground">
                          <Mail className="w-5 h-5 text-primary" />
                          <span>¿Cuál es tu correo electrónico?</span>
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          placeholder="tu@email.com"
                          required
                          className="text-lg p-4 border-2 focus:border-primary"
                          data-testid="input-email"
                        />
                      </div>

                      <div className="space-y-4">
                        <Label htmlFor="telefono" className="flex items-center space-x-2 text-lg font-medium text-foreground">
                          <Phone className="w-5 h-5 text-primary" />
                          <span>¿Tu número de teléfono?</span>
                        </Label>
                        <Input
                          id="telefono"
                          type="tel"
                          value={formData.telefono}
                          onChange={(e) => handleInputChange('telefono', e.target.value)}
                          placeholder="(33) 1234-5678"
                          required
                          className="text-lg p-4 border-2 focus:border-primary"
                          data-testid="input-telefono"
                        />
                      </div>
                    </div>
                  ) : (
                    /* Paso 2: Intereses y Preferencias */
                    <div className="space-y-8 scroll-reveal-scale">
                      <div className="space-y-6">
                        <h3 className="text-xl font-semibold text-foreground mb-4">
                          ¿Qué te interesa más de Torrentera 2?
                        </h3>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {[
                            { value: 'casa', label: 'Casa Modelo', icon: Home, desc: 'Lista para habitar' },
                            { value: 'terreno', label: 'Terreno', icon: MapPin, desc: 'Para construir a tu gusto' },
                            { value: 'ambos', label: 'Ambas Opciones', icon: Users, desc: 'Ver todas las alternativas' },
                            { value: 'informacion', label: 'Solo Info', icon: MessageCircle, desc: 'Información general' }
                          ].map((option) => {
                            const IconComponent = option.icon;
                            return (
                              <div
                                key={option.value}
                                onClick={() => handleInputChange('interes', option.value)}
                                className={`p-6 rounded-xl border-2 cursor-pointer transition-all duration-300 hover-elevate ${
                                  formData.interes === option.value 
                                    ? 'border-primary bg-primary/10' 
                                    : 'border-border hover:border-primary/50'
                                }`}
                                data-testid={`option-${option.value}`}
                              >
                                <IconComponent className={`w-8 h-8 mb-3 ${
                                  formData.interes === option.value ? 'text-primary' : 'text-muted-foreground'
                                }`} />
                                <h4 className="font-semibold text-foreground mb-1">{option.label}</h4>
                                <p className="text-sm text-muted-foreground">{option.desc}</p>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      <div className="space-y-4">
                        <Label htmlFor="mensaje" className="flex items-center space-x-2 text-lg font-medium text-foreground">
                          <MessageCircle className="w-5 h-5 text-primary" />
                          <span>¿Algo más que quieras contarnos?</span>
                        </Label>
                        <Textarea
                          id="mensaje"
                          value={formData.mensaje}
                          onChange={(e) => handleInputChange('mensaje', e.target.value)}
                          placeholder="Cuéntanos sobre tu proyecto ideal, presupuesto, timeframe, o cualquier pregunta específica..."
                          className="min-h-32 text-lg p-4 border-2 focus:border-primary"
                          data-testid="textarea-mensaje"
                        />
                      </div>
                    </div>
                  )}

                  {/* Navigation Buttons */}
                  <div className="flex space-x-4 pt-6">
                    {currentStep > 1 && (
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setCurrentStep(1)}
                        className="flex items-center space-x-2 px-6 py-3"
                        data-testid="button-back"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Anterior</span>
                      </Button>
                    )}
                    
                    {currentStep === 1 ? (
                      <Button
                        type="button"
                        onClick={() => {
                          if (formData.nombre && formData.email && formData.telefono) {
                            setCurrentStep(2);
                          }
                        }}
                        disabled={!formData.nombre || !formData.email || !formData.telefono}
                        className="flex-1 flex items-center justify-center space-x-2 py-3 text-lg font-semibold"
                        data-testid="button-next"
                      >
                        <span>Continuar</span>
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                    ) : (
                      <Button
                        type="submit"
                        disabled={isSubmitting || !formData.interes}
                        className="flex-1 flex items-center justify-center space-x-2 py-3 text-lg font-semibold"
                        data-testid="button-submit"
                      >
                        {isSubmitting ? (
                          'Enviando...'
                        ) : (
                          <>
                            <Check className="w-4 h-4" />
                            <span>Solicitar Información</span>
                          </>
                        )}
                      </Button>
                    )}
                  </div>
                </form>
            </CardContent>
          </Card>
          </div>

          {/* Contact Information */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl font-bold text-card-foreground">
                  Información de Contacto
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {contactInfo.map((contact, index) => {
                  const IconComponent = contact.icon;
                  return (
                    <div 
                      key={index} 
                      className={`flex items-start space-x-4 p-4 rounded-lg hover-elevate ${contact.action ? 'cursor-pointer' : ''}`}
                      onClick={contact.action ? () => window.open(contact.action, '_blank') : undefined}
                      data-testid={`contact-${index}`}
                    >
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <IconComponent className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-card-foreground mb-1">{contact.title}</h4>
                        {contact.details.map((detail, detailIndex) => (
                          <p key={detailIndex} className="text-sm text-muted-foreground">{detail}</p>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>

            <Card className="bg-secondary/5 border-secondary/20">
              <CardContent className="p-6">
                <h3 className="font-bold text-lg mb-3 text-foreground">
                  ¡Visítanos y Conoce el Proyecto!
                </h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  Ven a conocernos y encuentra el terreno o la casa ideal para construir 
                  el futuro de tu familia en Torrentera 2. Nuestros asesores te brindarán 
                  toda la información que necesitas.
                </p>
                <div className="text-sm text-primary font-medium">
                  ✓ Asesoría personalizada<br/>
                  ✓ Recorrido por las amenidades<br/>
                  ✓ Planes de financiamiento<br/>
                  ✓ Documentación completa
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      
      {/* Dock Flotante */}
      <div 
        className={`fixed bottom-6 right-6 z-50 transition-all duration-500 transform ${
          showDock ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-16 opacity-0 scale-95'
        }`}
        data-testid="floating-contact-dock"
      >
        <div className="glass-card rounded-full p-4 shadow-2xl timeline-node-glow hover-elevate cursor-pointer group"
             onClick={() => sectionRef.current?.scrollIntoView({ behavior: 'smooth' })}
             data-testid="dock-cta"
        >
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
              <MessageCircle className="w-6 h-6 text-white" />
            </div>
            
            <div className="hidden md:block pr-2">
              <p className="font-semibold text-foreground text-sm group-hover:text-primary transition-colors">
                ¿Necesitas ayuda?
              </p>
              <p className="text-xs text-muted-foreground">
                Solicita información
              </p>
            </div>
            
            <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-all duration-300 group-hover:translate-x-1" />
          </div>
        </div>
      </div>
    </section>
  );
}