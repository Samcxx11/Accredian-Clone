import { NextRequest, NextResponse } from 'next/server';

// In-memory store (replace with DB in production)
const leads: Record<string, unknown>[] = [];

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, company, teamSize, interest, message } = body;

    if (!name || !email || !company) {
      return NextResponse.json({ error: 'Name, email, and company are required.' }, { status: 400 });
    }

    const lead = {
      id: Date.now().toString(),
      name,
      email,
      company,
      teamSize: teamSize || null,
      interest: interest || null,
      message: message || null,
      createdAt: new Date().toISOString(),
    };

    leads.push(lead);

    console.log('New lead captured:', lead);

    return NextResponse.json({ success: true, message: 'Demo request received!', lead }, { status: 201 });
  } catch (err) {
    console.error('Lead API error:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({ count: leads.length, leads });
}
