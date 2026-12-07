import { NextResponse } from 'next/server';
import { baseApi } from '@/libs/utils/base.api';

export async function GET() {
  try {
    const base = baseApi('/api/v1/client/popular-location');
    const res = await fetch(base.url, {
      headers: base.headers,
      next: { revalidate: 300 },
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: 'Failed to fetch popular locations' },
        { status: res.status },
      );
    }

    const data = await res.json();
    return NextResponse.json(data, {
      status: 200,
      headers: { 'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=60' },
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error?.message || 'Internal Server Error' },
      { status: 500 },
    );
  }
}
