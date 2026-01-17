import { db } from "./db";
import {
  customers,
  type Customer,
  type InsertCustomer
} from "@shared/schema";
import { eq, desc, asc } from "drizzle-orm";

export interface IStorage {
  getCustomers(sort?: 'riskScore' | 'lastAnalyzed', order?: 'asc' | 'desc'): Promise<Customer[]>;
  getCustomer(id: number): Promise<Customer | undefined>;
  createCustomer(customer: InsertCustomer): Promise<Customer>;
  updateCustomer(id: number, customer: Partial<InsertCustomer>): Promise<Customer>;
  getCustomerByStripeId(stripeId: string): Promise<Customer | undefined>;
  updateOrInsertCustomer(customer: InsertCustomer): Promise<Customer>;
}

export class DatabaseStorage implements IStorage {
  async getCustomers(sort: 'riskScore' | 'lastAnalyzed' = 'riskScore', order: 'asc' | 'desc' = 'desc'): Promise<Customer[]> {
    const orderBy = order === 'asc' 
      ? asc(sort === 'lastAnalyzed' ? customers.lastAnalyzed : customers.riskScore)
      : desc(sort === 'lastAnalyzed' ? customers.lastAnalyzed : customers.riskScore);
    
    return await db.select().from(customers).orderBy(orderBy);
  }

  async getCustomer(id: number): Promise<Customer | undefined> {
    const [customer] = await db.select().from(customers).where(eq(customers.id, id));
    return customer;
  }

  async getCustomerByStripeId(stripeId: string): Promise<Customer | undefined> {
    const [customer] = await db.select().from(customers).where(eq(customers.stripeCustomerId, stripeId));
    return customer;
  }

  async createCustomer(insertCustomer: InsertCustomer): Promise<Customer> {
    const [customer] = await db.insert(customers).values(insertCustomer).returning();
    return customer;
  }

  async updateCustomer(id: number, updates: Partial<InsertCustomer>): Promise<Customer> {
    const [updated] = await db.update(customers)
      .set(updates)
      .where(eq(customers.id, id))
      .returning();
    return updated;
  }

  async updateOrInsertCustomer(insertCustomer: InsertCustomer): Promise<Customer> {
    const existing = await this.getCustomerByStripeId(insertCustomer.stripeCustomerId);
    if (existing) {
      return this.updateCustomer(existing.id, insertCustomer);
    }
    return this.createCustomer(insertCustomer);
  }
}

export const storage = new DatabaseStorage();
