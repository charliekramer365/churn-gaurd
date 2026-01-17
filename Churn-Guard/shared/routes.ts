import { z } from 'zod';
import { insertCustomerSchema, customers } from './schema';

export const api = {
  customers: {
    list: {
      method: 'GET' as const,
      path: '/api/customers',
      input: z.object({
        sort: z.enum(['riskScore', 'lastAnalyzed']).optional(),
        order: z.enum(['asc', 'desc']).optional(),
      }).optional(),
      responses: {
        200: z.array(z.custom<typeof customers.$inferSelect>()),
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/customers/:id',
      responses: {
        200: z.custom<typeof customers.$inferSelect>(),
        404: z.object({ message: z.string() }),
      },
    },
    analyze: {
      method: 'POST' as const,
      path: '/api/analyze',
      responses: {
        200: z.object({ message: z.string(), analyzedCount: z.number() }),
        500: z.object({ message: z.string() }),
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
