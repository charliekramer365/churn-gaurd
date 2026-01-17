import { NextResponse } from 'next/server';
import Stripe from 'stripe';
import { analyzeCustomer } from '@/lib/churnDetection';

export async function GET() {
  const stripeKey = process.env.STRIPE_SECRET_KEY;

  if (!stripeKey) {
    return NextResponse.json({ 
      error: 'Stripe key not configured. Add STRIPE_SECRET_KEY to Secrets.' 
    }, { status: 500 });
  }

  const stripe = new Stripe(stripeKey, {
    apiVersion: '2024-12-18.acacia',
  });

  try {
    // Get customers
    const customers = await stripe.customers.list({ limit: 50 });

    // Analyze each customer
    const analysis = await Promise.all(
      customers.data.map(c => analyzeCustomer(stripe, c.id))
    );

    // Sort by risk score
    const sorted = analysis.sort((a, b) => b.riskScore - a.riskScore);

    return NextResponse.json({
      total: customers.data.length,
      atRisk: sorted.filter(c => c.riskScore > 30).length,
      customers: sorted
    });
  } catch (error: any) {
    return NextResponse.json({ 
      error: error.message 
    }, { status: 500 });
  }
}