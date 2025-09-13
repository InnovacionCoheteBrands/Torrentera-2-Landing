import { Button } from "@/components/ui/button";
import aerialImage from "@assets/generated_images/Aerial_view_Torrentera_2_82c8e92f.png";
import logoImage from "@assets/2 BLANCO PNG_1757795354845.png";

export default function Hero() {
  const handleContactClick = () => {
    // Scroll to contact section
    const contactSection = document.getElementById('contacto');
    contactSection?.scrollIntoView({ behavior: 'smooth' });
    console.log('Contact section scroll triggered');
  };

  const handleInfoClick = () => {
    // Scroll to amenities section
    const amenitiesSection = document.getElementById('amenidades');
    amenitiesSection?.scrollIntoView({ behavior: 'smooth' });
    console.log('Amenities section scroll triggered');
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={aerialImage} 
          alt="Vista aérea de Torrentera 2" 
          className="w-full h-full object-cover"
        />
        {/* Dark purple gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/80 via-purple-800/60 to-black/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto">
        {/* Logo */}
        <div className="mb-8">
          <img 
            src={logoImage} 
            alt="Torrentera 2 - Construyendo tus Sueños"
            className="h-24 md:h-32 w-auto mx-auto brightness-0 invert"
          />
        </div>
        
        <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
          CONSTRUYENDO TUS<br />
          <span className="text-primary">SUEÑOS</span>
        </h1>
        
        <p className="text-xl md:text-2xl mb-8 font-medium max-w-2xl mx-auto leading-relaxed">
          Regresa al lugar donde creciste y empieza a construir nuevas historias junto a las personas que más amas
        </p>

        <div className="space-y-4 md:space-y-0 md:space-x-6 md:flex md:justify-center">
          <Button 
            size="lg" 
            onClick={handleContactClick}
            data-testid="button-contact-hero"
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg font-semibold shadow-lg"
          >
            Solicitar Información
          </Button>
          
          <Button 
            size="lg" 
            variant="outline" 
            onClick={handleInfoClick}
            data-testid="button-info-hero"
            className="bg-white/20 backdrop-blur-sm border-white/30 text-white hover:bg-white/30 px-8 py-4 text-lg font-semibold"
          >
            Ver Amenidades
          </Button>
        </div>

        <div className="mt-16 text-sm md:text-base opacity-90">
          <p className="mb-2">✨ PREVENTA DE CASAS Y TERRENOS ✨</p>
          <p className="font-semibold">Desde 95-127m² | Acceso Controlado | 82 Terrenos y 5 Casas</p>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}