import { NextResponse } from 'next/server';
import { analyzeAnswers } from '@/lib/ai/semantic-similarity';
import { Question } from '@/lib/types';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { question, hostAnswer, guestAnswer, hostName, guestName } = body;

    if (!question || !hostAnswer || !guestAnswer) {
      return NextResponse.json({ error: 'Missing required parameters' }, { status: 400 });
    }

    const analysis = await analyzeAnswers(
      question as Question,
      hostAnswer,
      guestAnswer,
      hostName || 'Host',
      guestName || 'Partner'
    );

    return NextResponse.json(analysis);
  } catch (error) {
    console.error('AI Analysis Route error:', error);
    return NextResponse.json({ error: 'Failed to evaluate semantic similarity' }, { status: 500 });
  }
}
