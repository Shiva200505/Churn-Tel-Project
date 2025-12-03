import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET() {
  try {
    const statsPath = path.join(process.cwd(), 'data', 'telecom_customers.json');
    const fallbackPath = path.join(process.cwd(), 'data', 'sample_customers.json');
    let data = [];
    if (fs.existsSync(statsPath)) {
      data = JSON.parse(fs.readFileSync(statsPath, 'utf8'));
    } else if (fs.existsSync(fallbackPath)) {
      data = JSON.parse(fs.readFileSync(fallbackPath, 'utf8'));
    } else {
      return NextResponse.json({ totalCustomers: 0, churnedCustomers: 0, churnRate: 0, avgTenure: 0, avgMonthlyCharges: 0 });
    }
    const totalCustomers = data.length;
    const churnedCustomers = data.filter(c => c.churn === 'Yes').length;
    const churnRate = totalCustomers ? Number(((churnedCustomers / totalCustomers) * 100).toFixed(2)) : 0;
    const avgTenure = totalCustomers ? Number((data.reduce((sum, c) => sum + (c.tenure || 0), 0) / totalCustomers).toFixed(1)) : 0;
    const avgMonthlyCharges = totalCustomers ? Number((data.reduce((sum, c) => sum + (c.monthlyCharges || 0), 0) / totalCustomers).toFixed(2)) : 0;
    return NextResponse.json({ totalCustomers, churnedCustomers, churnRate, avgTenure, avgMonthlyCharges });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to get statistics', details: error.message },
      { status: 500 }
    );
  }
}
