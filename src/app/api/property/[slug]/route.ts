import { NextRequest, NextResponse } from 'next/server';
import { baseApi } from '@/libs/utils/base.api';

export async function GET(
  _request: NextRequest,
  { params }: { params: { slug: string } },
) {
  try {
    const { slug } = params;
    const base = baseApi(`/api/v1/client/properties/${slug}`);

    const res = await fetch(base.url, {
      headers: base.headers,
      next: { revalidate: 60 },
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: 'Property not found' },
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
