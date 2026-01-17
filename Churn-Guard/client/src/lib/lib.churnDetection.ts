import Stripe from 'stripe';

export interface ChurnSignal {
  customerId: string;
  customerEmail: string;
  riskScore: number;
  signals: Array<{
    type: string;
    severity: 'low' | 'medium' | 'high';
    description: string;
  }>;
  recommendation: string;
}

export async function analyzeCustomer(
  stripe: Stripe,
  customerId: string
): Promise<ChurnSignal> {
  const customer = await stripe.customers.retrieve(customerId);
  const subscriptions = await stripe.subscriptions.list({ 
    customer: customerId,
    limit: 10 
  });
  const charges = await stripe.charges.list({ 
    customer: customerId, 
    limit: 20 
  });

  let riskScore = 0;
  const signals = [];

  // Signal 1: Failed payments
  const failedCharges = charges.data.filter(c => c.status === 'failed');
  if (failedCharges.length > 0) {
    riskScore += 30;
    signals.push({
      type: 'payment_failures',
      severity: 'high' as const,
      description: `${failedCharges.length} failed payments detected`
    });
  }

  // Signal 2: Canceled subscriptions
  const canceledSubs = subscriptions.data.filter(s => s.status === 'canceled');
  if (canceledSubs.length > 0) {
    riskScore += 40;
    signals.push({
      type: 'canceled_subscription',
      severity: 'high' as const,
      description: 'Has canceled subscriptions'
    });
  }

  // Signal 3: No recent activity
  if (charges.data.length > 0) {
    const lastChargeDate = new Date(charges.data[0].created * 1000);
    const daysSince = (Date.now() - lastChargeDate.getTime()) / (1000 * 60 * 60 * 24);

    if (daysSince > 60) {
      riskScore += 25;
      signals.push({
        type: 'dormant',
        severity: 'medium' as const,
        description: `No activity for ${Math.floor(daysSince)} days`
      });
    }
  }

  // Signal 4: Card expiring soon
  if (customer.invoice_settings?.default_payment_method) {
    try {
      const pm = await stripe.paymentMethods.retrieve(
        customer.invoice_settings.default_payment_method as string
      );
      if (pm.card) {
        const expDate = new Date(pm.card.exp_year, pm.card.exp_month - 1);
        const monthsUntil = (expDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24 * 30);

        if (monthsUntil < 2 && monthsUntil > 0) {
          riskScore += 20;
          signals.push({
            type: 'card_expiring',
            severity: 'medium' as const,
            description: 'Payment card expires soon'
          });
        }
      }
    } catch (e) {
      // Payment method might not be accessible
    }
  }

  // Determine recommendation
  let recommendation = '📧 Send re-engagement email';
  if (riskScore > 60) recommendation = '📞 Personal outreach required';
  else if (riskScore > 30) recommendation = '🎁 Send product promotion';

  return {
    customerId,
    customerEmail: (customer as any).email || 'No email',
    riskScore: Math.min(riskScore, 100),
    signals: signals.length > 0 ? signals : [{
      type: 'healthy',
      severity: 'low' as const,
      description: 'No risk signals detected'
    }],
    recommendation
  };
}