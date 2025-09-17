import { sql } from "drizzle-orm";
import { pgTable, text, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Investment Calculator Types
export interface PropertyInvestmentType {
  type: 'casa' | 'terreno';
  name: string;
  basePrice: number;
  minPrice: number;
  maxPrice: number;
  size: string;
  features: string[];
  averageAppreciation: number; // Annual percentage
  constructionTime?: number; // Months for terrenos
  marketDemand: 'alta' | 'media' | 'baja';
}

export interface InvestmentInputs {
  propertyType: 'casa' | 'terreno';
  investmentAmount: number;
  downPaymentPercentage: number; // 20, 30, 50, 100
  financingMonths: number; // 12, 24, 36
  investmentGoal: 'residencia' | 'inversion' | 'ambos';
  riskProfile: 'conservador' | 'moderado' | 'agresivo';
}

export interface FinancingOption {
  id: string;
  name: string;
  downPaymentPercentage: number;
  months: number;
  interestRate: number; // Annual percentage
  monthlyPayment: number;
  totalPayment: number;
  totalInterest: number;
  benefits: string[];
}

export interface ROIProjection {
  year: number;
  propertyValue: number;
  appreciation: number;
  cumulativeROI: number;
  annualizedROI: number;
  vsInflation: number;
  vsCetes: number;
}

export interface InvestmentResults {
  propertyType: 'casa' | 'terreno';
  initialInvestment: number;
  projections: {
    year3: ROIProjection;
    year5: ROIProjection;
  };
  financingOptions: FinancingOption[];
  marketComparison: {
    realEstate: number;
    inflation: number;
    cetes: number;
    stocks: number;
  };
  recommendation: {
    score: number;
    reasons: string[];
    warnings: string[];
  };
}

export interface ComparisonData {
  casa: InvestmentResults;
  terreno: InvestmentResults;
  winner: 'casa' | 'terreno' | 'empate';
  analysis: {
    roiDifference: number;
    riskDifference: string;
    liquidityDifference: string;
    mainAdvantages: {
      casa: string[];
      terreno: string[];
    };
  };
}

// Zod validation schemas
export const investmentInputsSchema = z.object({
  propertyType: z.enum(['casa', 'terreno']),
  investmentAmount: z.number().min(500000, 'Monto mínimo $500,000').max(10000000, 'Monto máximo $10,000,000'),
  downPaymentPercentage: z.number().min(20).max(100),
  financingMonths: z.number().min(12).max(36),
  investmentGoal: z.enum(['residencia', 'inversion', 'ambos']),
  riskProfile: z.enum(['conservador', 'moderado', 'agresivo'])
});

export const calculatorFormSchema = z.object({
  nombre: z.string().min(2, 'Nombre debe tener al menos 2 caracteres'),
  email: z.string().email('Email inválido'),
  telefono: z.string().regex(/^(\+52)?[\s-]?(\d{2,3})[\s-]?(\d{3,4})[\s-]?(\d{4})$/, 'Teléfono inválido'),
  investmentInputs: investmentInputsSchema
});

export type InvestmentInputsType = z.infer<typeof investmentInputsSchema>;
export type CalculatorFormType = z.infer<typeof calculatorFormSchema>;

// Progressive Disclosure Types

// Property Progressive Types
export interface PropertyImage {
  id: string;
  url: string;
  alt: string;
  caption?: string;
  thumbnail: string;
  isPrimary?: boolean;
}

export interface PropertySpecification {
  category: string;
  items: Array<{
    label: string;
    value: string;
    icon?: string;
  }>;
}

export interface FloorPlan {
  id: string;
  name: string;
  imageUrl: string;
  area: string;
  bedrooms?: number;
  bathrooms?: number;
}

export interface PropertyDetail {
  id: string;
  type: "casa" | "terreno";
  title: string;
  subtitle: string;
  basePrice: number;
  priceRange: { min: number; max: number };
  size: string;
  constructionArea?: string;
  lotSize?: string;
  features: string[];
  images: PropertyImage[];
  specifications: PropertySpecification[];
  floorPlans?: FloorPlan[];
  description: string;
  highlights: string[];
  location: {
    neighborhood: string;
    coordinates?: { lat: number; lng: number };
    nearbyLandmarks: string[];
  };
  availability: {
    total: number;
    available: number;
    reserved: number;
    sold: number;
  };
  deliveryDate?: string;
  propertyTax?: number;
  maintenanceFee?: number;
}

// Amenity Deep Dive Types
export interface AmenitySchedule {
  day: string;
  hours: string;
  isOpen: boolean;
}

export interface AmenityRule {
  category: string;
  rules: string[];
}

export interface AmenityCapacity {
  type: string;
  capacity: number;
  currentOccupancy?: number;
}

export interface AmenityDetail {
  id: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  images: PropertyImage[];
  category: 'deportes' | 'recreacion' | 'bienestar' | 'servicios';
  icon: string;
  features: string[];
  specifications: Array<{
    label: string;
    value: string;
    unit?: string;
  }>;
  schedule: AmenitySchedule[];
  rules: AmenityRule[];
  capacity?: AmenityCapacity[];
  booking: {
    required: boolean;
    advanceTime?: string;
    contactInfo?: string;
  };
  maintenanceSchedule?: Array<{
    date: string;
    description: string;
    duration: string;
  }>;
  virtualTour?: string;
  videoUrl?: string;
}

// FAQ System Types
export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'ubicacion' | 'amenidades' | 'precios' | 'proceso' | 'legal' | 'financiamiento';
  tags: string[];
  priority: number;
  relatedQuestions?: string[];
  lastUpdated: string;
  searchKeywords: string[];
  contentType: 'text' | 'rich' | 'media';
  media?: {
    type: 'image' | 'video' | 'document';
    url: string;
    caption?: string;
  };
}

export interface FAQCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  count: number;
  priority: number;
}

export interface FAQSearchResult {
  item: FAQItem;
  score: number;
  matchType: 'exact' | 'partial' | 'semantic';
  matchedKeywords: string[];
}

// Enhanced Contact Form Types
export interface ContactInterest {
  type: 'casa' | 'terreno' | 'inversion' | 'informacion';
  label: string;
  description: string;
  icon: string;
  fields: string[];
  priority: number;
}

export interface ContactFormStep {
  id: string;
  title: string;
  description: string;
  fields: string[];
  validation: Record<string, any>;
  conditional?: {
    dependsOn: string;
    values: string[];
  };
}

export interface LeadQualificationCriteria {
  interest: { [key: string]: number };
  budget: { [key: string]: number };
  timeline: { [key: string]: number };
  engagement: { [key: string]: number };
}

export interface ContactFormData {
  // Step 1: Interest Selection
  interestType: 'casa' | 'terreno' | 'inversion' | 'informacion';
  specificInterest?: string[];
  
  // Step 2: Conditional Fields
  budget?: {
    min: number;
    max: number;
    paymentMethod: 'contado' | 'credito' | 'mixto';
    downPayment?: number;
  };
  timeline?: {
    purchaseTimeframe: '3meses' | '6meses' | '1año' | 'mas1año';
    moveInDate?: string;
  };
  currentSituation?: {
    hasProperty: boolean;
    isInvestor: boolean;
    financingNeeded: boolean;
  };
  
  // Step 3: Contact Information
  personalInfo: {
    nombre: string;
    apellidos?: string;
    email: string;
    telefono: string;
    edad?: string;
    ocupacion?: string;
  };
  contactPreferences: {
    preferredMethod: 'email' | 'phone' | 'whatsapp';
    preferredTime: 'morning' | 'afternoon' | 'evening' | 'weekend';
    language?: 'es' | 'en';
  };
  
  // Additional
  mensaje?: string;
  source: string;
  utmParams?: Record<string, string>;
  sessionData?: {
    timeOnSite: number;
    pagesVisited: string[];
    interactions: string[];
  };
}

// Progressive Disclosure State Management
export interface DisclosureState {
  properties: {
    [propertyId: string]: {
      isExpanded: boolean;
      activeImageIndex: number;
      activeTab: string;
      viewedSections: string[];
    };
  };
  amenities: {
    [amenityId: string]: {
      isExpanded: boolean;
      isModalOpen: boolean;
      activeImageIndex: number;
      activeTab: string;
    };
  };
  contactForm: {
    currentStep: number;
    completedSteps: number[];
    formData: Partial<ContactFormData>;
    validationErrors: Record<string, string>;
    autoSavedAt?: string;
  };
  faq: {
    searchQuery: string;
    activeCategory: string;
    expandedItems: string[];
    recentlyViewed: string[];
    searchHistory: string[];
  };
  userPreferences: {
    reducedMotion: boolean;
    prefersDarkMode: boolean;
    language: 'es' | 'en';
    hasSeenTutorial: boolean;
    savedProperties: string[];
    savedAmenities: string[];
  };
}

// Validation Schemas for Progressive Disclosure
export const propertyInterestSchema = z.object({
  interestType: z.enum(['casa', 'terreno', 'inversion', 'informacion']),
  specificInterest: z.array(z.string()).optional(),
  budget: z.object({
    min: z.number().min(500000),
    max: z.number().max(15000000),
    paymentMethod: z.enum(['contado', 'credito', 'mixto']),
    downPayment: z.number().min(20).max(100).optional(),
  }).optional(),
});

export const contactStepSchema = z.object({
  nombre: z.string().min(2, 'Nombre debe tener al menos 2 caracteres'),
  apellidos: z.string().min(2, 'Apellidos debe tener al menos 2 caracteres').optional(),
  email: z.string().email('Email inválido'),
  telefono: z.string().regex(/^(\+52)?[\s-]?(\d{2,3})[\s-]?(\d{3,4})[\s-]?(\d{4})$/, 'Teléfono inválido'),
  preferredMethod: z.enum(['email', 'phone', 'whatsapp']),
  preferredTime: z.enum(['morning', 'afternoon', 'evening', 'weekend']),
});

export const faqSearchSchema = z.object({
  query: z.string().min(1).max(200),
  category: z.string().optional(),
  tags: z.array(z.string()).optional(),
});

export type PropertyInterestType = z.infer<typeof propertyInterestSchema>;
export type ContactStepType = z.infer<typeof contactStepSchema>;
export type FAQSearchType = z.infer<typeof faqSearchSchema>;
