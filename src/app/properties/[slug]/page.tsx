import type { Metadata } from 'next';
import PropertyDetail from '@/layouts/property-detail';
import Wrapper from '@/layouts/Wrapper';
import { fetchApiPropertyDetail } from '@/api/property.api';
import { IProperty } from '@/libs/interfaces';

interface PageProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  try {
    const resp = await fetchApiPropertyDetail(params.slug);
    const property = resp?.data;

    if (property?.name) {
      const description = property.description
        ? property.description.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 155)
        : `Sewa kantor di ${property.name}, ${property.location}. Konsultasi properti komersial bersama Jakarta Asia Property (PT Jardine Asia Pacific).`;

      return {
        title: `${property.name} - Sewa Kantor ${property.location || 'Jakarta'}`,
        description,
        alternates: {
          canonical: `/properties/${params.slug}`,
        },
        openGraph: {
          title: `${property.name} | Jakarta Asia Property - PT Jardine Asia Pacific`,
          description,
          images: property.thumbnail ? [property.thumbnail] : undefined,
        },
      };
    }
  } catch {
    // Fallback metadata when API is unavailable during build/metadata generation
  }

  return {
    title: 'Detail Properti Kantor Jakarta',
    description:
      'Informasi sewa kantor dan properti komersial di Jakarta bersama Jakarta Asia Property, a subsidiary of PT Jardine Asia Pacific.',
    alternates: {
      canonical: `/properties/${params.slug}`,
    },
  };
}

const Index = async ({ params }: PageProps) => {
  const { slug } = params;
  let initialProperty: IProperty | null = null;

  try {
    const resp = await fetchApiPropertyDetail(slug);
    initialProperty = resp?.data ?? null;
  } catch {
    initialProperty = null;
  }

  return (
    <Wrapper>
      <PropertyDetail slug={slug} initialProperty={initialProperty} />
    </Wrapper>
  );
};

export default Index;
