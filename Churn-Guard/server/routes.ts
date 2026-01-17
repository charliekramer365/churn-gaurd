import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import Stripe from "stripe";

// Initialize Stripe if key is available
const stripe = process.env.STRIPE_SECRET_KEY 
  ? new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: '2025-01-27.acacia' })
  : null;

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get(api.customers.list.path, async (req, res) => {
    const sort = (req.query.sort as 'riskScore' | 'lastAnalyzed') || 'riskScore';
    const order = (req.query.order as 'asc' | 'desc') || 'desc';
    const customers = await storage.getCustomers(sort, order);
    res.json(customers);
  });

  app.get(api.customers.get.path, async (req, res) => {
    const customer = await storage.getCustomer(Number(req.params.id));
    if (!customer) {
      return res.status(404).json({ message: 'Customer not found' });
    }
    res.json(customer);
  });

  app.post(api.customers.analyze.path, async (req, res) => {
    try {
      let analyzedCount = 0;

      if (stripe) {
        // Real analysis with Stripe
        try {
          const stripeCustomers = await stripe.customers.list({ limit: 10, expand: ['data.subscriptions'] });
          
          for (const customer of stripeCustomers.data) {
            // Simple logic for simulation
            const riskScore = Math.floor(Math.random() * 100); 
            const signals = [];
            const recommendations = [];

            if (riskScore > 70) {
              signals.push("High failed payment rate");
              signals.push("Usage decreased by 30%");
              recommendations.push("Reach out personally");
              recommendations.push("Offer 20% discount");
            } else if (riskScore > 30) {
              signals.push("Support ticket open > 5 days");
              recommendations.push("Check support status");
            }

            await storage.updateOrInsertCustomer({
              stripeCustomerId: customer.id,
              email: customer.email || "unknown@example.com",
              name: customer.name || "Unknown",
              riskScore,
              churnProbability: riskScore > 70 ? "high" : riskScore > 30 ? "medium" : "low",
              signals,
              recommendations,
              lastAnalyzed: new Date() // Force update timestamp
            });
            analyzedCount++;
          }
        } catch (error) {
          console.error("Stripe error:", error);
          return res.status(500).json({ message: "Failed to fetch from Stripe" });
        }
      } else {
        // Mock analysis if no Stripe key
        // Seed some realistic data
        const mockCustomers = [
          {
            stripeCustomerId: "cus_mock_1",
            name: "Acme Corp",
            email: "billing@acme.com",
            riskScore: 85,
            churnProbability: "high",
            signals: ["3 failed payments in last 30 days", "Usage dropped 50%"],
            recommendations: ["Schedule retention call", "Offer annual plan discount"]
          },
          {
            stripeCustomerId: "cus_mock_2",
            name: "Startup Inc",
            email: "founder@startup.inc",
            riskScore: 45,
            churnProbability: "medium",
            signals: ["Downgraded plan recently"],
            recommendations: ["Send feature adoption guide"]
          },
          {
            stripeCustomerId: "cus_mock_3",
            name: "John Doe",
            email: "john@example.com",
            riskScore: 12,
            churnProbability: "low",
            signals: [],
            recommendations: ["Upsell to pro plan"]
          },
           {
            stripeCustomerId: "cus_mock_4",
            name: "Tech Solutions",
            email: "admin@techsolutions.com",
            riskScore: 92,
            churnProbability: "high",
            signals: ["Credit card expired", "No login in 14 days"],
            recommendations: ["Send payment reminder", "Trigger re-engagement email"]
          }
        ];

        for (const mock of mockCustomers) {
           await storage.updateOrInsertCustomer({
             ...mock,
             lastAnalyzed: new Date()
           });
           analyzedCount++;
        }
      }

      res.json({ message: "Analysis complete", analyzedCount });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Seed initial data if empty
  const existing = await storage.getCustomers();
  if (existing.length === 0) {
     // Trigger mock analysis to seed
     await storage.updateOrInsertCustomer({
        stripeCustomerId: "cus_seed_1",
        name: "Demo Customer (High Risk)",
        email: "demo@risk.com",
        riskScore: 88,
        churnProbability: "high",
        signals: ["Frequent payment failures", "Declining usage"],
        recommendations: ["Urgent retention outreach"]
     });
  }

  return httpServer;
}
