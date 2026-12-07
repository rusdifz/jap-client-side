import type { Metadata } from 'next';
import Error from '@/components/atoms/Error';
import Wrapper from '@/layouts/Wrapper';

export const metadata: Metadata = {
  title: 'Halaman Tidak Ditemukan (404)',
  robots: {
    index: false,
    follow: false,
  },
};

const index = () => {
  return (
    <Wrapper>
      <Error />
    </Wrapper>
  );
};

export default index;
