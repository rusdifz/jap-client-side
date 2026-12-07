import { NextRequest, NextResponse } from 'next/server';
import { baseApi } from '@/libs/utils/base.api';

export async function GET(request: NextRequest) {
  try {
    const queryString = request.nextUrl.searchParams.toString();
    const base = baseApi(
      `/api/v1/client/properties${queryString ? `?${queryString}` : ''}`,
    );

    const res = await fetch(base.url, {
      headers: base.headers,
      next: { revalidate: 60 },
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: 'Failed to fetch properties' },
        { status: res.status },
      );
    }

    const data = await res.json();
    return NextResponse.json(data, {
      status: 200,
      headers: { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=30' },
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error?.message || 'Internal Server Error' },
      { status: 500 },
    );
  }
}
