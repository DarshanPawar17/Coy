import { NextRequest, NextResponse } from 'next/server';
import { recordSwipe } from '@/lib/db';
import { SwipeAction } from '@/types';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { profileId, action } = body;

    if (!profileId || typeof profileId !== 'string') {
      return NextResponse.json(
        { success: false, error: 'Missing or invalid profileId' },
        { status: 400 }
      );
    }

    if (action !== 'like' && action !== 'pass') {
      return NextResponse.json(
        { success: false, error: 'Action must be "like" or "pass"' },
        { status: 400 }
      );
    }

    const result = recordSwipe(profileId, action as SwipeAction);
    return NextResponse.json(result);
  } catch (error: any) {
    console.error('Error processing swipe:', error);
    const status = error.message?.includes('not found') ? 404 : 500;
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to record swipe' },
      { status }
    );
  }
}
