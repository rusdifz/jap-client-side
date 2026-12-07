import type { Metadata } from 'next';
import { Suspense } from 'react';
import Wrapper from '@/layouts/Wrapper';
import PropertiesClient from '@/components/property-list/PropertiesClient';

export const metadata: Metadata = {
  title: 'Sewa Kantor & Daftar Properti Komersial Jakarta',
  description:
    'Temukan gedung perkantoran, serviced office, virtual office, dan coworking space terbaik di Jakarta & Jabodetabek bersama Jakarta Asia Property (PT Jardine Asia Pacific).',
  alternates: {
    canonical: '/properties',
  },
};

const PropertiesPage = () => {
  return (
    <Wrapper>
      <Suspense fallback={<div className="pt-150 pb-150 text-center">Loading properties...</div>}>
        <PropertiesClient />
      </Suspense>
    </Wrapper>
  );
};

export default PropertiesPage;
