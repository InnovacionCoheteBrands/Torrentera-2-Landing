import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import logoImage from "@assets/2 BLANCO PNG_1757795354845.png";
import constructoraLogo from "@assets/image_1758752852911.png";

interface NavItem {
  label: string;
  href: string;
}

const navItems: NavItem[] = [
  { label: "Inicio", href: "#inicio" },
  { label: "Ubicación", href: "#ubicacion" },
  { label: "Amenidades", href: "#amenidades" },
  { label: "Propiedades", href: "#propiedades" },
  { label: "Contacto", href: "#contacto" }
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else if (href === '#inicio') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleContactClick = () => {
    setIsOpen(false);
    const contactSection = document.getElementById('contacto');
    contactSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-secondary/95 backdrop-blur-md shadow-sm border-b border-secondary' 
        : 'bg-secondary/90 backdrop-blur-sm'
    }`}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logos */}
          <div 
            className="cursor-pointer hover-elevate p-2 -ml-2 rounded-md flex items-center space-x-3"
            onClick={() => handleNavClick('#inicio')}
            data-testid="logo"
          >
            <img 
              src={constructoraLogo} 
              alt="Constructora Logo"
              className="h-8 w-auto"
            />
            <img 
              src={logoImage} 
              alt="Torrentera 2"
              className="h-8 w-auto brightness-0 invert"
            />
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item, index) => (
              <Button
                key={index}
                variant="ghost"
                className="hover-elevate text-white hover:text-white"
                onClick={() => handleNavClick(item.href)}
                data-testid={`nav-${item.label.toLowerCase()}`}
              >
                {item.label}
              </Button>
            ))}
          </div>

          {/* Contact Button - Desktop */}
          <div className="hidden md:block">
            <Button 
              onClick={handleContactClick}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
              data-testid="button-contact-nav"
            >
              Contactar
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-white"
            onClick={() => setIsOpen(!isOpen)}
            data-testid="button-mobile-menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden bg-secondary/95 backdrop-blur-md border-t border-secondary-foreground/20">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.map((item, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  className="w-full justify-start text-white hover:text-white"
                  onClick={() => handleNavClick(item.href)}
                  data-testid={`mobile-nav-${item.label.toLowerCase()}`}
                >
                  {item.label}
                </Button>
              ))}
              <div className="pt-2">
                <Button 
                  className="w-full"
                  onClick={handleContactClick}
                  data-testid="button-contact-mobile"
                >
                  Contactar
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}