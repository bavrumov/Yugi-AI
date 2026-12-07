import { NextRequest, NextResponse } from 'next/server';
import { getDummyJudgeRuling, getJudgeRuling } from '@/lib/ai';
import { getQueryError, isProdEnv } from '@/lib/util';
import { checkRateLimit, getClientIp } from '@/lib/ratelimit';

export const maxDuration = 60;

export async function POST(request: NextRequest) {
  try {
    const { success } = await checkRateLimit(getClientIp(request));
    if (!success) {
      return NextResponse.json(
        { error: 'Too many requests. Please wait a moment and try again.' },
        { status: 429 }
      );
    }

    const { query, lang } = await request.json();

    const queryError = getQueryError(query);
    if (queryError) {
      return NextResponse.json(
        { error: queryError },
        { status: 400 }
      );
    }
    
    // Use the dummy endpoint for local development and testing
    const language = typeof lang === 'string' ? lang : undefined;
    const response = isProdEnv() ? await getJudgeRuling(query, language) : await getDummyJudgeRuling(query, language);

    return NextResponse.json({ response });
  } catch (error) {
    console.error('Error processing request:', error);
    return NextResponse.json(
      { error: 'Failed to process request' },
      { status: 500 }
    );
  }
}
