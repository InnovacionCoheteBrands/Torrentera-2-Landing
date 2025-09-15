import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Phone, Mail, MapPin, Clock, ArrowRight, ArrowLeft, Check, MessageCircle, Home, Users } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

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
  const sectionRef = useRef<HTMLElement>(null);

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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* COLUMNA IZQUIERDA: Formulario */}
          <div className="space-y-8 w-full">
            {/* Título principal del formulario */}
            <div className="text-left h-[120px]">
              <h3 className="text-3xl font-bold text-foreground mb-4 signature-underline">
                ¡Hablemos!
              </h3>
              <p className="text-lg text-muted-foreground">
                Cuéntanos un poco sobre ti para poder ayudarte mejor
              </p>
            </div>

            {/* Progress Indicator */}
            <div className="bg-muted/20 border border-muted/30 p-6 rounded-xl">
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

            <Card className="shadow-xl border-muted/30 bg-card">
              <CardHeader>
                <CardTitle className="text-2xl font-semibold text-card-foreground">
                  {currentStep === 1 ? 'Información Personal' : 'Tus Preferencias'}
                </CardTitle>
                <p className="text-sm text-muted-foreground mt-1">
                  {currentStep === 1 
                    ? 'Completa tus datos para que podamos contactarte'
                    : 'Selecciona el tipo de propiedad que mejor se adapte a tus necesidades'
                  }
                </p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {currentStep === 1 ? (
                    /* Paso 1: Información Básica */
                    <div className="space-y-5">
                      <div className="space-y-3">
                        <Label htmlFor="nombre" className="flex items-center space-x-2 text-base font-medium text-foreground">
                          <Users className="w-4 h-4 text-primary" />
                          <span>¿Cómo te llamas?</span>
                        </Label>
                        <Input
                          id="nombre"
                          type="text"
                          value={formData.nombre}
                          onChange={(e) => handleInputChange('nombre', e.target.value)}
                          placeholder="Tu nombre completo"
                          required
                          className="text-lg px-4 py-3 h-auto border border-border/50 bg-background transition-all duration-300 focus:border-primary focus:ring-2 focus:ring-primary/20 hover:border-border"
                          data-testid="input-nombre"
                        />
                      </div>

                      <div className="space-y-3">
                        <Label htmlFor="email" className="flex items-center space-x-2 text-base font-medium text-foreground">
                          <Mail className="w-4 h-4 text-primary" />
                          <span>¿Cuál es tu correo electrónico?</span>
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          placeholder="tu@email.com"
                          required
                          className="text-lg px-4 py-3 h-auto border border-border/50 bg-background transition-all duration-300 focus:border-primary focus:ring-2 focus:ring-primary/20 hover:border-border"
                          data-testid="input-email"
                        />
                      </div>

                      <div className="space-y-3">
                        <Label htmlFor="telefono" className="flex items-center space-x-2 text-base font-medium text-foreground">
                          <Phone className="w-4 h-4 text-primary" />
                          <span>¿Tu número de teléfono?</span>
                        </Label>
                        <Input
                          id="telefono"
                          type="tel"
                          value={formData.telefono}
                          onChange={(e) => handleInputChange('telefono', e.target.value)}
                          placeholder="(33) 1234-5678"
                          required
                          className="text-lg px-4 py-3 h-auto border border-border/50 bg-background transition-all duration-300 focus:border-primary focus:ring-2 focus:ring-primary/20 hover:border-border"
                          data-testid="input-telefono"
                        />
                      </div>
                    </div>
                  ) : (
                    /* Paso 2: Intereses y Preferencias */
                    <div className="space-y-6">
                      <div className="space-y-5">
                        <h3 className="text-lg font-semibold text-foreground">
                          ¿Qué te interesa más de Torrentera 2?
                        </h3>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                                className={`p-5 rounded-xl border cursor-pointer transition-all duration-300 hover-elevate ${
                                  formData.interes === option.value 
                                    ? 'border-primary bg-primary/10 ring-2 ring-primary/20' 
                                    : 'border-border/50 hover:border-primary/50 bg-card'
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

                      <div className="space-y-3">
                        <Label htmlFor="mensaje" className="flex items-center space-x-2 text-base font-medium text-foreground">
                          <MessageCircle className="w-4 h-4 text-primary" />
                          <span>¿Algo más que quieras contarnos?</span>
                        </Label>
                        <Textarea
                          id="mensaje"
                          value={formData.mensaje}
                          onChange={(e) => handleInputChange('mensaje', e.target.value)}
                          placeholder="Cuéntanos sobre tu proyecto ideal, presupuesto, timeframe, o cualquier pregunta específica..."
                          className="min-h-32 text-lg px-4 py-3 border border-border/50 bg-background transition-all duration-300 focus:border-primary focus:ring-2 focus:ring-primary/20 hover:border-border resize-none"
                          data-testid="textarea-mensaje"
                        />
                      </div>
                    </div>
                  )}

                  {/* Navigation Buttons */}
                  <div className="flex space-x-4 pt-4">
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

          {/* COLUMNA DERECHA: Información de Contacto */}
          <div className="space-y-8 w-full">
            {/* Título principal de la columna derecha */}
            <div className="text-left h-[120px]">
              <h3 className="text-3xl font-bold text-foreground mb-4 signature-underline">
                ¡Visítanos y Conoce el Proyecto!
              </h3>
              <p className="text-lg text-muted-foreground">
                Ven a conocernos y encuentra el terreno o la casa ideal para construir 
                el futuro de tu familia en Torrentera 2.
              </p>
            </div>

            {/* Información de contacto organizada verticalmente */}
            <div className="space-y-6">
              {contactInfo.map((contact, index) => {
                const IconComponent = contact.icon;
                return (
                  <div 
                    key={index} 
                    className={`flex items-start space-x-4 p-6 rounded-xl border border-muted/30 bg-card hover-elevate transition-all duration-300 ${contact.action ? 'cursor-pointer' : ''}`}
                    onClick={contact.action ? () => window.open(contact.action, '_blank') : undefined}
                    data-testid={`contact-${index}`}
                  >
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <IconComponent className="w-6 h-6 text-primary" />
                    </div>
                    <div className="text-left">
                      <h4 className="font-semibold text-foreground mb-2 text-lg">{contact.title}</h4>
                      {contact.details.map((detail, detailIndex) => (
                        <p key={detailIndex} className="text-muted-foreground leading-relaxed">{detail}</p>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Servicios y beneficios */}
            <div className="bg-muted/20 border border-muted/30 rounded-xl p-8">
              <h4 className="font-bold text-xl mb-4 text-foreground">
                Nuestros Servicios
              </h4>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Nuestros asesores especializados te brindarán toda la información 
                que necesitas para tomar la mejor decisión de inversión.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0"></div>
                  <span className="text-foreground font-medium">Asesoría personalizada</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0"></div>
                  <span className="text-foreground font-medium">Recorrido por las amenidades</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0"></div>
                  <span className="text-foreground font-medium">Planes de financiamiento</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0"></div>
                  <span className="text-foreground font-medium">Documentación completa</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* WhatsApp Flotante */}
      <div 
        className="fixed bottom-6 right-6 z-50"
        data-testid="floating-whatsapp"
      >
        <a
          href="https://wa.me/523312345678?text=Hola,%20me%20interesa%20obtener%20más%20información%20sobre%20Torrentera%202"
          target="_blank"
          rel="noopener noreferrer"
          className="group relative block"
          data-testid="whatsapp-cta"
        >
          {/* Pulse animation ring */}
          <div className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-25"></div>
          
          {/* Main button */}
          <div className="relative flex items-center justify-center w-16 h-16 bg-[#25D366] rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 cursor-pointer">
            <FaWhatsapp className="w-8 h-8 text-white" />
          </div>
          
          {/* Tooltip on hover - desktop only */}
          <div className="absolute bottom-full right-0 mb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
            <div className="bg-gray-900 text-white text-sm px-3 py-2 rounded-lg whitespace-nowrap shadow-lg">
              <p className="font-semibold">¡Contáctanos por WhatsApp!</p>
              <p className="text-xs text-gray-300">Respuesta inmediata</p>
              {/* Arrow */}
              <div className="absolute top-full right-6 w-0 h-0 border-l-[6px] border-l-transparent border-t-[6px] border-t-gray-900 border-r-[6px] border-r-transparent"></div>
            </div>
          </div>
        </a>
      </div>
      
      {/* Mobile WhatsApp Text Label */}
      <div className="fixed bottom-6 right-24 z-50 md:hidden">
        <div className="bg-white dark:bg-gray-800 text-sm px-3 py-1.5 rounded-full shadow-lg border border-gray-200 dark:border-gray-700 whitespace-nowrap">
          <span className="font-medium text-gray-800 dark:text-gray-200">¿Necesitas ayuda?</span>
        </div>
      </div>
    </section>
  );
}