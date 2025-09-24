import { Button } from "@/components/ui/button";
import { SiWhatsapp } from "react-icons/si";

interface WhatsAppFloatProps {
  phoneNumber?: string;
  message?: string;
}

export default function WhatsAppFloat({ 
  phoneNumber = "523322121492", 
  message = "Hola, me interesa información sobre Torrentera 2" 
}: WhatsAppFloatProps) {
  const handleWhatsAppClick = () => {
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Button
        onClick={handleWhatsAppClick}
        size="lg"
        className="h-14 w-14 rounded-full bg-green-500 hover:bg-green-600 text-white shadow-lg hover:shadow-xl transition-all duration-200 animate-pulse hover:animate-none"
        data-testid="button-whatsapp-float"
      >
        <SiWhatsapp className="w-7 h-7" />
      </Button>
    </div>
  );
}