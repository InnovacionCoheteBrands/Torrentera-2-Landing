import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import LocationBenefits from "@/components/LocationBenefits";
import ResortCarousel from "@/components/ResortCarousel";
import Amenities from "@/components/Amenities";
import Properties from "@/components/Properties";
import FAQ from "@/components/FAQ";
import InvestmentCalculator from "@/components/InvestmentCalculator";
import ContactForm from "@/components/ContactForm";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main id="inicio">
        <Hero />
        <LocationBenefits />
        <ResortCarousel />
        <Amenities />
        <Properties />
        <FAQ />
        <InvestmentCalculator />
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
                <p>📞 (33) 1234-5678</p>
                <p>✉️ ventas@torrentera2.com</p>
                <p>📍 Huentitán, Guadalajara, Jalisco</p>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Características</h4>
              <div className="space-y-2 text-sm opacity-80">
                <p>• 82 terrenos y 5 casas</p>
                <p>• Acceso controlado 24/7</p>
                <p>• Amenidades completas</p>
                <p>• Financiamiento disponible</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-secondary-foreground/20 pt-8 text-center">
            <p className="text-xs opacity-60">
              © 2024 Torrentera 2. Todos los derechos reservados. 
              Las imágenes son ilustrativas. Ingeniería Absoluta se reserva el derecho de cambios sin previo aviso.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}