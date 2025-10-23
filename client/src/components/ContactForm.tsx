import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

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

  const mutation = useMutation({
    mutationFn: async (data: FormData) => {
      const response = await apiRequest("POST", "/api/leads", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "¡Solicitud enviada!",
        description: "Nos pondremos en contacto contigo muy pronto.",
      });
      
      setFormData({
        nombre: '',
        email: '',
        telefono: '',
        interes: '',
        mensaje: ''
      });
    },
    onError: (error: any) => {
      console.error("Error submitting form:", error);
      
      let errorMessage = "Hubo un problema al enviar tu solicitud. Por favor, intenta nuevamente.";
      
      if (error.message && error.message.includes("400")) {
        errorMessage = "Por favor, verifica que todos los campos estén completos y sean válidos.";
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      toast({
        title: "Error al enviar",
        description: errorMessage,
        variant: "destructive",
      });
    },
  });

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.nombre || !formData.email || !formData.telefono || !formData.interes) {
      toast({
        title: "Campos incompletos",
        description: "Por favor, completa todos los campos requeridos.",
        variant: "destructive",
      });
      return;
    }
    
    mutation.mutate(formData);
  };

  const contactInfo = [
    {
      icon: SiWhatsapp,
      title: "WhatsApp",
      details: ["33-2212-1492"],
      action: "https://wa.me/523322121492?text=Hola,%20me%20interesa%20información%20sobre%20Torrentera%202"
    },
    {
      icon: Phone,
      title: "Teléfono",
      details: ["33-2212-1492"],
      action: "tel:+523322121492"
    },
    {
      icon: Mail,
      title: "Email",
      details: ["ventas.torrentera2@viterrainmobiliaria.com"],
      action: "mailto:ventas.torrentera2@viterrainmobiliaria.com"
    },
    {
      icon: MapPin,
      title: "Dirección",
      details: ["Calle Fernando Calderón 5035", "Huentitán, Guadalajara"],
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
    <section className="py-24 bg-background" id="contacto">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">
            ¿Por qué Invertir en Torrentera 2?
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">Invertir en Torrentera 2 es una decisión inteligente ya que Huentitán dentro del municipio de Guadalajara es una de las zonas con mayor crecimiento.
</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-card-foreground">
                Solicita Información
              </CardTitle>
              <p className="text-muted-foreground">
                Encuentra el terreno ideal para construir el futuro de tu familia
              </p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="nombre" className="text-sm font-medium">
                      Nombre Completo *
                    </Label>
                    <Input
                      id="nombre"
                      type="text"
                      value={formData.nombre}
                      onChange={(e) => handleInputChange('nombre', e.target.value)}
                      placeholder="Tu nombre"
                      required
                      data-testid="input-nombre"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="telefono" className="text-sm font-medium">
                      Teléfono *
                    </Label>
                    <Input
                      id="telefono"
                      type="tel"
                      value={formData.telefono}
                      onChange={(e) => handleInputChange('telefono', e.target.value)}
                      placeholder="33-2212-1492"
                      required
                      data-testid="input-telefono"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-medium">
                    Correo Electrónico *
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder="tu@email.com"
                    required
                    data-testid="input-email"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="interes" className="text-sm font-medium">
                    Interés en *
                  </Label>
                  <Select 
                    value={formData.interes} 
                    onValueChange={(value) => handleInputChange('interes', value)} 
                    required
                  >
                    <SelectTrigger data-testid="select-interes">
                      <SelectValue placeholder="Selecciona una opción" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="terreno">Terreno para construir</SelectItem>
                      <SelectItem value="informacion">Solo información general</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="mensaje" className="text-sm font-medium">
                    Mensaje (opcional)
                  </Label>
                  <Textarea
                    id="mensaje"
                    value={formData.mensaje}
                    onChange={(e) => handleInputChange('mensaje', e.target.value)}
                    placeholder="Cuéntanos más sobre lo que buscas..."
                    className="min-h-24"
                    data-testid="textarea-mensaje"
                  />
                </div>

                <Button 
                  type="submit" 
                  className="w-full py-3 text-lg font-semibold"
                  disabled={mutation.isPending}
                  data-testid="button-submit"
                >
                  {mutation.isPending ? 'Enviando...' : 'Solicitar Información'}
                </Button>
              </form>
            </CardContent>
          </Card>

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
                  Ven a conocernos y encuentra el terreno ideal para construir 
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
    </section>
  );
}