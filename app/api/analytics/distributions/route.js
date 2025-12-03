import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET() {
  try {
    const primaryPath = path.join(process.cwd(), 'data', 'telecom_customers.json');
    const fallbackPath = path.join(process.cwd(), 'data', 'sample_customers.json');
    let data = [];
    if (fs.existsSync(primaryPath)) {
      data = JSON.parse(fs.readFileSync(primaryPath, 'utf8'));
    } else if (fs.existsSync(fallbackPath)) {
      data = JSON.parse(fs.readFileSync(fallbackPath, 'utf8'));
    } else {
      return NextResponse.json({ churnByContract: [], churnByPayment: [], churnByTenure: [] });
    }

    const churnByContract = {};
    const churnByPayment = {};
    const tenureBuckets = {
      '0-12 months': { total: 0, churn: 0 },
      '13-24 months': { total: 0, churn: 0 },
      '25-36 months': { total: 0, churn: 0 },
      '37+ months': { total: 0, churn: 0 },
    };

    for (const c of data) {
      const contract = c.contract;
      const payment = c.paymentMethod;
      const churnYes = c.churn === 'Yes';
      churnByContract[contract] = churnByContract[contract] || { total: 0, churn: 0 };
      churnByContract[contract].total++;
      if (churnYes) churnByContract[contract].churn++;
      churnByPayment[payment] = churnByPayment[payment] || { total: 0, churn: 0 };
      churnByPayment[payment].total++;
      if (churnYes) churnByPayment[payment].churn++;
      const t = c.tenure || 0;
      const bucket = t <= 12 ? '0-12 months' : t <= 24 ? '13-24 months' : t <= 36 ? '25-36 months' : '37+ months';
      tenureBuckets[bucket].total++;
      if (churnYes) tenureBuckets[bucket].churn++;
    }

    const churnByContractArr = Object.entries(churnByContract).map(([type, v]) => ({ type, value: v.total ? Number(((v.churn / v.total) * 100).toFixed(1)) : 0 }));
    const churnByPaymentArr = Object.entries(churnByPayment).map(([method, v]) => ({ method, value: v.total ? Number(((v.churn / v.total) * 100).toFixed(1)) : 0 }));
    const churnByTenureArr = Object.entries(tenureBuckets).map(([range, v]) => ({ range, value: v.total ? Number(((v.churn / v.total) * 100).toFixed(1)) : 0 }));
    return NextResponse.json({ churnByContract: churnByContractArr, churnByPayment: churnByPaymentArr, churnByTenure: churnByTenureArr });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to compute analytics distributions', details: error.message },
      { status: 500 }
    );
  }
}
