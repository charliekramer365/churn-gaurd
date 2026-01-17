import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";

// GET /api/customers
export function useCustomers(sort?: 'riskScore' | 'lastAnalyzed', order?: 'asc' | 'desc') {
  return useQuery({
    queryKey: [api.customers.list.path, sort, order],
    queryFn: async () => {
      const url = buildUrl(api.customers.list.path);
      const params = new URLSearchParams();
      if (sort) params.append("sort", sort);
      if (order) params.append("order", order);
      
      const res = await fetch(`${url}?${params.toString()}`, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch customers");
      return api.customers.list.responses[200].parse(await res.json());
    },
  });
}

// GET /api/customers/:id
export function useCustomer(id: number) {
  return useQuery({
    queryKey: [api.customers.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.customers.get.path, { id });
      const res = await fetch(url, { credentials: "include" });
      if (res.status === 404) throw new Error("Customer not found");
      if (!res.ok) throw new Error("Failed to fetch customer details");
      return api.customers.get.responses[200].parse(await res.json());
    },
    enabled: !!id,
  });
}

// POST /api/analyze
export function useAnalyzeCustomers() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      const res = await fetch(api.customers.analyze.path, {
        method: api.customers.analyze.method,
        credentials: "include",
      });
      if (!res.ok) throw new Error("Analysis failed");
      return api.customers.analyze.responses[200].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.customers.list.path] });
    },
  });
}
