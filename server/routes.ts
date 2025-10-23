import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertLeadSchema } from "@shared/schema";
import { sendLeadNotification } from "./email";

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/leads", async (req, res) => {
    try {
      const validatedData = insertLeadSchema.parse(req.body);
      
      const lead = await storage.createLead(validatedData);
      
      try {
        await sendLeadNotification(lead);
      } catch (emailError) {
        console.error("Failed to send email notification:", emailError);
      }
      
      res.status(201).json({
        success: true,
        message: "Solicitud recibida exitosamente",
        lead: {
          id: lead.id,
          nombre: lead.nombre,
          email: lead.email,
        },
      });
    } catch (error: any) {
      console.error("Error creating lead:", error);
      
      if (error.name === "ZodError") {
        return res.status(400).json({
          success: false,
          message: "Datos inválidos",
          errors: error.errors,
        });
      }
      
      res.status(500).json({
        success: false,
        message: "Error al procesar la solicitud",
      });
    }
  });

  app.get("/api/leads", async (req, res) => {
    try {
      const leads = await storage.getAllLeads();
      res.json({ success: true, leads });
    } catch (error) {
      console.error("Error fetching leads:", error);
      res.status(500).json({
        success: false,
        message: "Error al obtener leads",
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
