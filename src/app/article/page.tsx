import type { Metadata } from 'next';
import ArticleList from '@/layouts/article-list';
import Wrapper from '@/layouts/Wrapper';

export const metadata: Metadata = {
  title: 'Artikel & Publikasi Properti',
  description:
    'Berita, artikel, dan wawasan terbaru seputar pasar perkantoran dan properti komersial Jakarta dari Jakarta Asia Property (PT Jardine Asia Pacific).',
  alternates: {
    canonical: '/article',
  },
};

const index = () => {
  return (
    <Wrapper>
      <ArticleList />
    </Wrapper>
  );
};

export default index;
