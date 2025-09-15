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
