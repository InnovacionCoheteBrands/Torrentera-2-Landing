import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import LocationBenefits from "@/components/LocationBenefits";
import Amenities from "@/components/Amenities";
import Properties from "@/components/Properties";
import ContactForm from "@/components/ContactForm";
import constructoraLogo from "@assets/image_1758752852911.png";
import ingenieriaLogo from "@assets/Logo con letras blancas_1758756802180.png";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main id="inicio">
        <Hero />
        <LocationBenefits />
        <Amenities />
        <Properties />
        <ContactForm />
      </main>

      {/* Footer */}
      <footer className="bg-secondary text-secondary-foreground py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4">TORRENTERA 2</h3>
              <p className="text-sm opacity-80 leading-relaxed">
                Construyendo tus sueños en Huentitán, Guadalajara. 
                Un desarrollo residencial exclusivo con las mejores amenidades.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Contacto</h4>
              <div className="space-y-2 text-sm opacity-80">
                <p>📞 33-2212-1492</p>
                <p>✉️ ventas.torrentera2@viterrainmobiliaria.com</p>
                <p>📍 Calle Fernando Calderón 5035, Huentitán</p>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Características</h4>
              <div className="space-y-2 text-sm opacity-80">
                <p>• Terrenos</p>
                <p>• Acceso controlado 24/7</p>
                <p>• Amenidades completas</p>
                <p>• Financiamiento disponible</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-secondary-foreground/20 pt-8">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="flex items-center space-x-6 mb-4 md:mb-0">
                <img 
                  src={constructoraLogo} 
                  alt="Viterra Constructora" 
                  className="h-16 w-auto opacity-80"
                />
                <img 
                  src={ingenieriaLogo} 
                  alt="Ingeniería Absoluta" 
                  className="h-16 w-auto opacity-80"
                />
              </div>
              <div className="text-center">
                <p className="text-xs opacity-60">
                  © 2024 Torrentera 2. Todos los derechos reservados. 
                  Las imágenes son ilustrativas. Ingeniería Absoluta se reserva el derecho de cambios sin previo aviso.
                </p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}