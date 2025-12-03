import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const customerData = await request.json();
    
    // Forward the request to the Express backend
    const response = await fetch('http://localhost:3001/api/predict', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(customerData),
    });

    if (!response.ok) {
      const errorData = await response.json();
      return NextResponse.json(
        { error: errorData.error || 'Failed to get prediction' },
        { status: response.status }
      );
    }

    const result = await response.json();
    return NextResponse.json(result);
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { error: 'Failed to get prediction', details: error.message },
      { status: 500 }
    );
  }
}
