import type { Metadata } from 'next';
import AboutUs from '@/layouts/about-us';
import Wrapper from '@/layouts/Wrapper';

export const metadata: Metadata = {
  title: 'Tentang Kami - Jakarta Asia Property (PT Jardine Asia Pacific)',
  description:
    'Jakarta Asia Property, a subsidiary of PT Jardine Asia Pacific (Jardine Asia Pasific), konsultan properti komersial & sewa kantor di Jakarta sejak 2016.',
  alternates: {
    canonical: '/about-us',
  },
};

const index = () => {
  return (
    <Wrapper>
      <AboutUs />
    </Wrapper>
  );
};

export default index;
