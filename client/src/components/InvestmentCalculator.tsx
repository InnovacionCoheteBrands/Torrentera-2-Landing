import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { 
  Calculator, 
  Home, 
  Square, 
  TrendingUp, 
  DollarSign, 
  Calendar,
  Target,
  PieChart,
  BarChart3,
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  Info,
  Star,
  Shield,
  Zap,
  MessageCircle
} from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, BarChart, Bar, PieChart as RechartsPieChart, Cell } from "recharts";
import { InvestmentInputsType, PropertyInvestmentType, FinancingOption, ROIProjection, InvestmentResults } from "@shared/schema";

// Real market data for Torrentera 2
const propertyData: PropertyInvestmentType[] = [
  {
    type: 'casa',
    name: 'Casa Modelo Torrentera 2',
    basePrice: 2950000,
    minPrice: 2950000,
    maxPrice: 3850000,
    size: '95-127m²',
    features: ['2-3 Recámaras', '2.5 Baños', 'Cocina Integral', 'Patio', 'Estacionamiento'],
    averageAppreciation: 10, // 10% annual in Guadalajara premium zones
    marketDemand: 'alta'
  },
  {
    type: 'terreno',
    name: 'Terreno Residencial',
    basePrice: 890000,
    minPrice: 890000,
    maxPrice: 1400000,
    size: '120-200m²',
    features: ['Servicios Completos', 'Listo para Construir', 'Acceso Pavimentado'],
    averageAppreciation: 12, // Higher appreciation for land
    constructionTime: 12,
    marketDemand: 'alta'
  }
];

// Financing schemes available in Mexico
const financingSchemes: Record<number, FinancingOption[]> = {
  20: [
    {
      id: 'plan-20-12',
      name: 'Plan Ejecutivo',
      downPaymentPercentage: 20,
      months: 12,
      interestRate: 8.5,
      monthlyPayment: 0,
      totalPayment: 0,
      totalInterest: 0,
      benefits: ['Sin penalizaciones', 'Tasa fija', 'Entrega inmediata']
    },
    {
      id: 'plan-20-24',
      name: 'Plan Flexible',
      downPaymentPercentage: 20,
      months: 24,
      interestRate: 9.5,
      monthlyPayment: 0,
      totalPayment: 0,
      totalInterest: 0,
      benefits: ['Mensualidades cómodas', 'Sin comisiones', 'Tasa fija']
    }
  ],
  30: [
    {
      id: 'plan-30-12',
      name: 'Plan Premium',
      downPaymentPercentage: 30,
      months: 12,
      interestRate: 7.5,
      monthlyPayment: 0,
      totalPayment: 0,
      totalInterest: 0,
      benefits: ['Tasa preferencial', 'Descuento especial', 'Entrega rápida']
    },
    {
      id: 'plan-30-24',
      name: 'Plan Balanceado',
      downPaymentPercentage: 30,
      months: 24,
      interestRate: 8.5,
      monthlyPayment: 0,
      totalPayment: 0,
      totalInterest: 0,
      benefits: ['Mejor tasa', 'Sin seguros adicionales', 'Flexibilidad']
    }
  ],
  50: [
    {
      id: 'plan-50-12',
      name: 'Plan VIP',
      downPaymentPercentage: 50,
      months: 12,
      interestRate: 6.5,
      monthlyPayment: 0,
      totalPayment: 0,
      totalInterest: 0,
      benefits: ['Tasa VIP', 'Beneficios exclusivos', 'Sin comisiones']
    }
  ],
  100: [
    {
      id: 'plan-contado',
      name: 'Plan de Contado',
      downPaymentPercentage: 100,
      months: 0,
      interestRate: 0,
      monthlyPayment: 0,
      totalPayment: 0,
      totalInterest: 0,
      benefits: ['Descuento 5%', 'Entrega inmediata', 'Sin intereses', 'Escrituración gratis']
    }
  ]
};

export default function InvestmentCalculator() {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedProperty, setSelectedProperty] = useState<'casa' | 'terreno'>('casa');
  const [investmentAmount, setInvestmentAmount] = useState<number>(2950000);
  const [downPayment, setDownPayment] = useState<number>(30);
  const [financingMonths, setFinancingMonths] = useState<number>(24);
  const [investmentGoal, setInvestmentGoal] = useState<'residencia' | 'inversion' | 'ambos'>('inversion');
  const [riskProfile, setRiskProfile] = useState<'conservador' | 'moderado' | 'agresivo'>('moderado');
  const [calculationResults, setCalculationResults] = useState<InvestmentResults | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const revealRefs = useRef<(HTMLDivElement | null)[]>([]);
  const totalSteps = 4;
  const progress = (currentStep / totalSteps) * 100;

  // Calculate financial projections
  const calculateInvestment = () => {
    setIsCalculating(true);
    const property = propertyData.find(p => p.type === selectedProperty);
    if (!property) return;

    // Real ROI calculations based on Guadalajara market
    const appreciation = property.averageAppreciation / 100;
    const initialValue = investmentAmount;
    
    // 3-year projection
    const year3Value = initialValue * Math.pow(1 + appreciation, 3);
    const year3ROI = ((year3Value - initialValue) / initialValue) * 100;
    
    // 5-year projection
    const year5Value = initialValue * Math.pow(1 + appreciation, 5);
    const year5ROI = ((year5Value - initialValue) / initialValue) * 100;
    
    // Compare with other investments
    const inflationRate = 5; // Average Mexico inflation
    const cetesRate = 10; // Current CETES rate
    
    const financingOptions = financingSchemes[downPayment]?.map(scheme => {
      const financeAmount = investmentAmount * (1 - scheme.downPaymentPercentage / 100);
      const monthlyRate = scheme.interestRate / 100 / 12;
      const totalMonths = scheme.months;
      
      let monthlyPayment = 0;
      let totalPayment = investmentAmount;
      let totalInterest = 0;
      
      if (totalMonths > 0) {
        monthlyPayment = (financeAmount * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) / 
                        (Math.pow(1 + monthlyRate, totalMonths) - 1);
        totalPayment = (monthlyPayment * totalMonths) + (investmentAmount * scheme.downPaymentPercentage / 100);
        totalInterest = totalPayment - investmentAmount;
      } else {
        // Cash payment with discount
        totalPayment = investmentAmount * 0.95; // 5% discount
      }
      
      return {
        ...scheme,
        monthlyPayment,
        totalPayment,
        totalInterest
      };
    }) || [];

    const results: InvestmentResults = {
      propertyType: selectedProperty,
      initialInvestment: investmentAmount,
      projections: {
        year3: {
          year: 3,
          propertyValue: year3Value,
          appreciation: appreciation * 100,
          cumulativeROI: year3ROI,
          annualizedROI: (Math.pow(year3Value / initialValue, 1/3) - 1) * 100,
          vsInflation: year3ROI - (inflationRate * 3),
          vsCetes: year3ROI - (cetesRate * 3)
        },
        year5: {
          year: 5,
          propertyValue: year5Value,
          appreciation: appreciation * 100,
          cumulativeROI: year5ROI,
          annualizedROI: (Math.pow(year5Value / initialValue, 1/5) - 1) * 100,
          vsInflation: year5ROI - (inflationRate * 5),
          vsCetes: year5ROI - (cetesRate * 5)
        }
      },
      financingOptions,
      marketComparison: {
        realEstate: appreciation * 100,
        inflation: inflationRate,
        cetes: cetesRate,
        stocks: 12 // Mexican stock market average
      },
      recommendation: {
        score: selectedProperty === 'terreno' ? 85 : 80,
        reasons: selectedProperty === 'terreno' 
          ? ['Mayor apreciación histórica', 'Flexibilidad de desarrollo', 'Menor inversión inicial']
          : ['Ingresos inmediatos por renta', 'Menos riesgo', 'Lista para habitar'],
        warnings: selectedProperty === 'terreno' 
          ? ['Requiere construcción adicional', 'Tiempo de desarrollo']
          : ['Mayor inversión inicial', 'Menor liquidez']
      }
    };

    setTimeout(() => {
      setCalculationResults(results);
      setIsCalculating(false);
    }, 1500);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
      if (currentStep === 3) {
        calculateInvestment();
      }
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  useEffect(() => {
    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    revealRefs.current.forEach((ref) => {
      if (ref) {
        observer.observe(ref);
      }
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-24 bg-gradient-to-b from-muted/20 via-background to-muted/20 relative overflow-hidden" id="calculadora">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, hsl(var(--accent)) 1px, transparent 0)',
          backgroundSize: '24px 24px'
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div 
          className="text-center mb-16 scroll-reveal"
          ref={(el) => revealRefs.current[0] = el}
        >
          <Badge className="mb-6 text-sm font-semibold bg-primary/10 text-primary border-primary/20 hover-elevate" data-testid="badge-calculator">
            <Calculator className="w-4 h-4 mr-2" />
            Herramienta de Inversión
          </Badge>
          
          <h2 className="font-display-bold text-5xl md:text-7xl text-secondary mb-6 signature-underline tracking-tighter leading-tight">
            Calcula tu
            <span className="block text-primary font-display italic">Inversión</span>
          </h2>
          
          <p className="text-xl lg:text-2xl text-muted-foreground leading-relaxed max-w-3xl mx-auto tracking-tight">
            Descubre el potencial de crecimiento de tu inversión en Torrentera 2. 
            Analiza diferentes escenarios y toma la mejor decisión financiera.
          </p>
        </div>

        {/* Progress Indicator */}
        <div 
          className="max-w-4xl mx-auto mb-12 scroll-reveal"
          ref={(el) => revealRefs.current[1] = el}
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-muted-foreground">Paso {currentStep} de {totalSteps}</span>
            <span className="text-sm font-medium text-primary">{Math.round(progress)}% Completado</span>
          </div>
          <Progress value={progress} className="h-2" data-testid="progress-calculator" />
          
          <div className="flex justify-between mt-4 text-xs text-muted-foreground">
            <span className={currentStep >= 1 ? "text-primary font-semibold" : ""}>Tipo de Propiedad</span>
            <span className={currentStep >= 2 ? "text-primary font-semibold" : ""}>Monto de Inversión</span>
            <span className={currentStep >= 3 ? "text-primary font-semibold" : ""}>Financiamiento</span>
            <span className={currentStep >= 4 ? "text-primary font-semibold" : ""}>Resultados</span>
          </div>
        </div>

        {/* Calculator Card */}
        <div 
          className="max-w-6xl mx-auto scroll-reveal"
          ref={(el) => revealRefs.current[2] = el}
        >
          <Card className="glass-card border-0 shadow-2xl overflow-hidden">
            <CardContent className="p-0">
              
              {/* Step 1: Property Selection */}
              {currentStep === 1 && (
                <div className="p-8 lg:p-12">
                  <div className="text-center mb-12">
                    <h3 className="text-3xl font-display-bold text-foreground mb-4">
                      Elige tu Tipo de Inversión
                    </h3>
                    <p className="text-lg text-muted-foreground">
                      Selecciona el tipo de propiedad que mejor se adapte a tus objetivos
                    </p>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-8 mb-12">
                    {propertyData.map((property) => (
                      <Card 
                        key={property.type}
                        className={`cursor-pointer transition-all duration-300 border-2 hover-elevate ${
                          selectedProperty === property.type 
                            ? 'border-primary bg-primary/5 scale-105' 
                            : 'border-border hover:border-primary/50'
                        }`}
                        onClick={() => {
                          setSelectedProperty(property.type);
                          setInvestmentAmount(property.basePrice);
                        }}
                        data-testid={`card-property-${property.type}`}
                      >
                        <CardContent className="p-8">
                          <div className="flex items-center mb-6">
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center mr-4 transition-colors ${
                              selectedProperty === property.type 
                                ? 'bg-primary text-primary-foreground' 
                                : 'bg-muted text-muted-foreground'
                            }`}>
                              {property.type === 'casa' ? <Home className="w-6 h-6" /> : <Square className="w-6 h-6" />}
                            </div>
                            <div>
                              <h4 className="text-xl font-bold text-foreground">{property.name}</h4>
                              <p className="text-muted-foreground">{property.size}</p>
                            </div>
                          </div>
                          
                          <div className="space-y-4">
                            <div className="flex justify-between items-center">
                              <span className="text-sm text-muted-foreground">Precio desde:</span>
                              <span className="text-lg font-bold text-primary">{formatCurrency(property.minPrice)}</span>
                            </div>
                            
                            <div className="flex justify-between items-center">
                              <span className="text-sm text-muted-foreground">Apreciación anual:</span>
                              <Badge className="bg-accent/20 text-accent-foreground">
                                <TrendingUp className="w-3 h-3 mr-1" />
                                {property.averageAppreciation}%
                              </Badge>
                            </div>
                            
                            <div className="pt-4 border-t border-border">
                              <p className="text-sm text-muted-foreground mb-2">Características:</p>
                              <div className="grid grid-cols-1 gap-1">
                                {property.features.slice(0, 3).map((feature, idx) => (
                                  <div key={idx} className="flex items-center text-sm">
                                    <CheckCircle className="w-3 h-3 text-primary mr-2 flex-shrink-0" />
                                    {feature}
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                  
                  <div className="flex justify-end">
                    <Button 
                      size="lg" 
                      onClick={nextStep}
                      className="font-semibold"
                      data-testid="button-next-step1"
                    >
                      Continuar 
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              )}

              {/* Step 2: Investment Amount */}
              {currentStep === 2 && (
                <div className="p-8 lg:p-12">
                  <div className="text-center mb-12">
                    <h3 className="text-3xl font-display-bold text-foreground mb-4">
                      Define tu Inversión
                    </h3>
                    <p className="text-lg text-muted-foreground">
                      Ajusta el monto que planeas invertir y tu perfil de riesgo
                    </p>
                  </div>
                  
                  <div className="grid lg:grid-cols-2 gap-12">
                    <div className="space-y-8">
                      <div>
                        <Label htmlFor="investment-amount" className="text-base font-semibold mb-4 block">
                          Monto de Inversión
                        </Label>
                        <div className="relative">
                          <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                          <Input
                            id="investment-amount"
                            type="number"
                            value={investmentAmount}
                            onChange={(e) => setInvestmentAmount(Number(e.target.value))}
                            className="pl-10 text-lg h-14"
                            min={500000}
                            max={10000000}
                            step={50000}
                            data-testid="input-investment-amount"
                          />
                        </div>
                        <div className="flex justify-between mt-2 text-sm text-muted-foreground">
                          <span>Min: {formatCurrency(500000)}</span>
                          <span>Max: {formatCurrency(10000000)}</span>
                        </div>
                      </div>
                      
                      <div>
                        <Label className="text-base font-semibold mb-4 block">
                          Objetivo de Inversión
                        </Label>
                        <Select value={investmentGoal} onValueChange={(value: 'residencia' | 'inversion' | 'ambos') => setInvestmentGoal(value)}>
                          <SelectTrigger className="h-14" data-testid="select-investment-goal">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="residencia">
                              <div className="flex items-center">
                                <Home className="w-4 h-4 mr-3" />
                                Vivienda Personal
                              </div>
                            </SelectItem>
                            <SelectItem value="inversion">
                              <div className="flex items-center">
                                <TrendingUp className="w-4 h-4 mr-3" />
                                Inversión y Renta
                              </div>
                            </SelectItem>
                            <SelectItem value="ambos">
                              <div className="flex items-center">
                                <Target className="w-4 h-4 mr-3" />
                                Ambos Propósitos
                              </div>
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div>
                        <Label className="text-base font-semibold mb-4 block">
                          Perfil de Riesgo
                        </Label>
                        <Select value={riskProfile} onValueChange={(value: 'conservador' | 'moderado' | 'agresivo') => setRiskProfile(value)}>
                          <SelectTrigger className="h-14" data-testid="select-risk-profile">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="conservador">
                              <div className="flex items-center">
                                <Shield className="w-4 h-4 mr-3" />
                                Conservador - Seguridad
                              </div>
                            </SelectItem>
                            <SelectItem value="moderado">
                              <div className="flex items-center">
                                <Target className="w-4 h-4 mr-3" />
                                Moderado - Balance
                              </div>
                            </SelectItem>
                            <SelectItem value="agresivo">
                              <div className="flex items-center">
                                <Zap className="w-4 h-4 mr-3" />
                                Agresivo - Alto Rendimiento
                              </div>
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    
                    <div className="glass-card p-8 rounded-lg">
                      <h4 className="text-xl font-bold text-foreground mb-6">Resumen de Inversión</h4>
                      
                      <div className="space-y-4">
                        <div className="flex justify-between py-3 border-b border-border">
                          <span className="text-muted-foreground">Propiedad seleccionada:</span>
                          <span className="font-semibold capitalize">{selectedProperty === 'casa' ? 'Casa Modelo' : 'Terreno'}</span>
                        </div>
                        
                        <div className="flex justify-between py-3 border-b border-border">
                          <span className="text-muted-foreground">Monto de inversión:</span>
                          <span className="font-bold text-primary text-lg">{formatCurrency(investmentAmount)}</span>
                        </div>
                        
                        <div className="flex justify-between py-3 border-b border-border">
                          <span className="text-muted-foreground">Apreciación esperada:</span>
                          <Badge className="bg-accent/20 text-accent-foreground">
                            {propertyData.find(p => p.type === selectedProperty)?.averageAppreciation}% anual
                          </Badge>
                        </div>
                        
                        <div className="pt-4">
                          <div className="bg-primary/5 rounded-lg p-4">
                            <div className="flex items-center text-primary mb-2">
                              <Info className="w-4 h-4 mr-2" />
                              <span className="font-semibold">Proyección 3 años</span>
                            </div>
                            <p className="text-2xl font-bold text-primary">
                              {formatCurrency(investmentAmount * Math.pow(1.1, 3))}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              Valor estimado de la propiedad
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex justify-between mt-12">
                    <Button variant="outline" size="lg" onClick={prevStep} data-testid="button-prev-step2">
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      Anterior
                    </Button>
                    <Button size="lg" onClick={nextStep} data-testid="button-next-step2">
                      Continuar
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              )}

              {/* Step 3: Financing Options */}
              {currentStep === 3 && (
                <div className="p-8 lg:p-12">
                  <div className="text-center mb-12">
                    <h3 className="text-3xl font-display-bold text-foreground mb-4">
                      Esquema de Financiamiento
                    </h3>
                    <p className="text-lg text-muted-foreground">
                      Selecciona el plan de pagos que mejor se adapte a tu situación financiera
                    </p>
                  </div>
                  
                  <div className="grid lg:grid-cols-2 gap-8 mb-12">
                    <div>
                      <Label className="text-base font-semibold mb-4 block">
                        Porcentaje de Enganche
                      </Label>
                      <div className="grid grid-cols-2 gap-3">
                        {[20, 30, 50, 100].map((percentage) => (
                          <Button
                            key={percentage}
                            variant={downPayment === percentage ? "default" : "outline"}
                            className="h-16 flex-col"
                            onClick={() => setDownPayment(percentage)}
                            data-testid={`button-downpayment-${percentage}`}
                          >
                            <span className="text-lg font-bold">{percentage}%</span>
                            <span className="text-xs">
                              {percentage === 100 ? 'Contado' : formatCurrency(investmentAmount * percentage / 100)}
                            </span>
                          </Button>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <Label className="text-base font-semibold mb-4 block">
                        Plazo de Financiamiento
                      </Label>
                      <div className="grid grid-cols-2 gap-3">
                        {downPayment < 100 && [12, 24].map((months) => (
                          <Button
                            key={months}
                            variant={financingMonths === months ? "default" : "outline"}
                            className="h-16 flex-col"
                            onClick={() => setFinancingMonths(months)}
                            data-testid={`button-financing-${months}`}
                          >
                            <span className="text-lg font-bold">{months} meses</span>
                            <span className="text-xs">
                              {months === 12 ? 'Pago rápido' : 'Más cómodo'}
                            </span>
                          </Button>
                        ))}
                        {downPayment === 100 && (
                          <div className="col-span-2 glass-card p-6 rounded-lg text-center">
                            <CheckCircle className="w-8 h-8 text-primary mx-auto mb-2" />
                            <p className="font-semibold text-primary">Pago de Contado</p>
                            <p className="text-sm text-muted-foreground">5% de descuento incluido</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  {/* Financing Preview */}
                  <div className="glass-card p-8 rounded-lg mb-8">
                    <h4 className="text-xl font-bold text-foreground mb-6">Vista Previa del Plan</h4>
                    
                    <div className="grid md:grid-cols-3 gap-6">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-primary mb-2">
                          {formatCurrency(investmentAmount * downPayment / 100)}
                        </div>
                        <p className="text-muted-foreground">Enganche ({downPayment}%)</p>
                      </div>
                      
                      {downPayment < 100 && (
                        <>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-secondary mb-2">
                              {formatCurrency(investmentAmount * (100 - downPayment) / 100 / financingMonths)}
                            </div>
                            <p className="text-muted-foreground">Mensualidad aprox.</p>
                          </div>
                          
                          <div className="text-center">
                            <div className="text-2xl font-bold text-muted-foreground mb-2">
                              {financingMonths} meses
                            </div>
                            <p className="text-muted-foreground">Plazo total</p>
                          </div>
                        </>
                      )}
                      
                      {downPayment === 100 && (
                        <div className="text-center md:col-span-2">
                          <div className="text-2xl font-bold text-accent mb-2">
                            {formatCurrency(investmentAmount * 0.05)}
                          </div>
                          <p className="text-muted-foreground">Ahorro por pago de contado</p>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex justify-between">
                    <Button variant="outline" size="lg" onClick={prevStep} data-testid="button-prev-step3">
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      Anterior
                    </Button>
                    <Button size="lg" onClick={nextStep} disabled={isCalculating} data-testid="button-calculate">
                      {isCalculating ? (
                        <>
                          <div className="animate-spin w-4 h-4 mr-2 border-2 border-white border-t-transparent rounded-full"></div>
                          Calculando...
                        </>
                      ) : (
                        <>
                          Ver Resultados
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              )}

              {/* Step 4: Results */}
              {currentStep === 4 && calculationResults && (
                <div className="p-8 lg:p-12">
                  <div className="text-center mb-12">
                    <Badge className="mb-4 bg-accent/10 text-accent-foreground border-accent/20">
                      <Star className="w-4 h-4 mr-2" />
                      Análisis Completo
                    </Badge>
                    <h3 className="text-3xl font-display-bold text-foreground mb-4">
                      Resultados de tu Inversión
                    </h3>
                    <p className="text-lg text-muted-foreground">
                      Proyecciones basadas en datos del mercado inmobiliario de Guadalajara
                    </p>
                  </div>
                  
                  {/* Key Metrics */}
                  <div className="grid md:grid-cols-4 gap-6 mb-12">
                    <Card className="text-center p-6 hover-elevate">
                      <div className="text-3xl font-bold text-primary mb-2">
                        {calculationResults.projections.year3.annualizedROI.toFixed(1)}%
                      </div>
                      <p className="text-muted-foreground">ROI Anual Promedio</p>
                    </Card>
                    
                    <Card className="text-center p-6 hover-elevate">
                      <div className="text-3xl font-bold text-accent mb-2">
                        {formatCurrency(calculationResults.projections.year5.propertyValue)}
                      </div>
                      <p className="text-muted-foreground">Valor a 5 años</p>
                    </Card>
                    
                    <Card className="text-center p-6 hover-elevate">
                      <div className="text-3xl font-bold text-secondary mb-2">
                        {calculationResults.projections.year5.vsInflation.toFixed(1)}%
                      </div>
                      <p className="text-muted-foreground">Superior a inflación</p>
                    </Card>
                    
                    <Card className="text-center p-6 hover-elevate">
                      <div className="text-3xl font-bold text-primary mb-2">
                        {calculationResults.recommendation.score}
                      </div>
                      <p className="text-muted-foreground">Score de Inversión</p>
                    </Card>
                  </div>
                  
                  {/* ROI Projection Chart */}
                  <Card className="mb-8 p-6">
                    <h4 className="text-xl font-bold text-foreground mb-6">Proyección de Valor</h4>
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={[
                          { year: 0, value: investmentAmount },
                          { year: 1, value: investmentAmount * 1.1 },
                          { year: 2, value: investmentAmount * Math.pow(1.1, 2) },
                          { year: 3, value: calculationResults.projections.year3.propertyValue },
                          { year: 4, value: investmentAmount * Math.pow(1.1, 4) },
                          { year: 5, value: calculationResults.projections.year5.propertyValue }
                        ]}>
                          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                          <XAxis dataKey="year" stroke="hsl(var(--muted-foreground))" />
                          <YAxis 
                            stroke="hsl(var(--muted-foreground))"
                            tickFormatter={(value) => `$${(value / 1000000).toFixed(1)}M`}
                          />
                          <Line 
                            type="monotone" 
                            dataKey="value" 
                            stroke="hsl(var(--primary))" 
                            strokeWidth={3}
                            dot={{ fill: 'hsl(var(--primary))', strokeWidth: 2 }}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </Card>
                  
                  {/* Financing Options */}
                  <div className="grid lg:grid-cols-2 gap-8 mb-12">
                    <Card className="p-6">
                      <h4 className="text-xl font-bold text-foreground mb-6">Opciones de Financiamiento</h4>
                      <div className="space-y-4">
                        {calculationResults.financingOptions.slice(0, 3).map((option) => (
                          <div key={option.id} className="glass-card p-4 rounded-lg">
                            <div className="flex justify-between items-start mb-3">
                              <div>
                                <h5 className="font-semibold text-foreground">{option.name}</h5>
                                <p className="text-sm text-muted-foreground">
                                  {option.downPaymentPercentage}% enganche • {option.months > 0 ? `${option.months} meses` : 'Contado'}
                                </p>
                              </div>
                              {option.months === 0 && (
                                <Badge className="bg-accent/20 text-accent-foreground">Mejor</Badge>
                              )}
                            </div>
                            
                            <div className="grid grid-cols-2 gap-4 text-sm">
                              <div>
                                <span className="text-muted-foreground">Mensualidad:</span>
                                <p className="font-bold text-primary">
                                  {option.monthlyPayment > 0 ? formatCurrency(option.monthlyPayment) : 'N/A'}
                                </p>
                              </div>
                              <div>
                                <span className="text-muted-foreground">Total:</span>
                                <p className="font-bold">
                                  {formatCurrency(option.totalPayment)}
                                </p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </Card>
                    
                    <Card className="p-6">
                      <h4 className="text-xl font-bold text-foreground mb-6">Recomendación</h4>
                      <div className="space-y-4">
                        <div className="flex items-center">
                          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mr-4">
                            <span className="text-2xl font-bold text-primary">
                              {calculationResults.recommendation.score}
                            </span>
                          </div>
                          <div>
                            <h5 className="font-semibold text-foreground">Excelente Oportunidad</h5>
                            <p className="text-sm text-muted-foreground">Puntuación de inversión</p>
                          </div>
                        </div>
                        
                        <div>
                          <p className="font-medium text-foreground mb-2">Ventajas principales:</p>
                          <ul className="space-y-1">
                            {calculationResults.recommendation.reasons.map((reason, idx) => (
                              <li key={idx} className="flex items-center text-sm text-muted-foreground">
                                <CheckCircle className="w-3 h-3 text-primary mr-2 flex-shrink-0" />
                                {reason}
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        {calculationResults.recommendation.warnings.length > 0 && (
                          <div>
                            <p className="font-medium text-foreground mb-2">Consideraciones:</p>
                            <ul className="space-y-1">
                              {calculationResults.recommendation.warnings.map((warning, idx) => (
                                <li key={idx} className="flex items-center text-sm text-muted-foreground">
                                  <Info className="w-3 h-3 text-accent mr-2 flex-shrink-0" />
                                  {warning}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </Card>
                  </div>
                  
                  {/* CTA Section */}
                  <div className="glass-card p-8 rounded-lg text-center">
                    <h4 className="text-2xl font-bold text-foreground mb-4">
                      ¿Te interesa esta oportunidad de inversión?
                    </h4>
                    <p className="text-lg text-muted-foreground mb-8">
                      Nuestros asesores especializados pueden ayudarte a personalizar tu plan de inversión
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                      <Button size="lg" className="font-semibold" data-testid="button-contact-advisor">
                        <MessageCircle className="w-4 h-4 mr-2" />
                        Contactar Asesor
                      </Button>
                      <Button size="lg" variant="outline" onClick={() => setCurrentStep(1)} data-testid="button-recalculate">
                        <Calculator className="w-4 h-4 mr-2" />
                        Hacer Nuevo Cálculo
                      </Button>
                    </div>
                    
                    <div className="mt-6 pt-6 border-t border-border">
                      <p className="text-xs text-muted-foreground">
                        * Las proyecciones mostradas son estimadas y están basadas en datos históricos del mercado inmobiliario de Guadalajara. 
                        Los resultados reales pueden variar. Consulta con nuestros asesores para información detallada.
                      </p>
                    </div>
                  </div>
                </div>
              )}
              
            </CardContent>
          </Card>
        </div>
        
      </div>
    </section>
  );
}