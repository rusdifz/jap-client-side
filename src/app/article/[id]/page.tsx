import type { Metadata } from 'next';
import BlogDetails from '@/layouts/article-detail';
import Wrapper from '@/layouts/Wrapper';
import { fetchApiArticleDetail } from '@/api/article.api';
import { IArticleDetail } from '@/libs/interfaces';

interface PageProps {
  params: {
    id: string;
  };
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  try {
    const resp = await fetchApiArticleDetail(params.id);
    const article = resp?.data;

    if (article?.title) {
      const description = article.content
        ? article.content.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 155)
        : `${article.title} - Publikasi resmi Jakarta Asia Property (PT Jardine Asia Pacific).`;

      return {
        title: article.title,
        description,
        alternates: {
          canonical: `/article/${params.id}`,
        },
        openGraph: {
          title: article.title,
          description,
          images: article.thumbnail ? [article.thumbnail] : undefined,
        },
      };
    }
  } catch {
    // Fallback metadata when API is unavailable
  }

  return {
    title: 'Artikel Properti Jakarta',
    description:
      'Artikel dan publikasi properti komersial dari Jakarta Asia Property, a subsidiary of PT Jardine Asia Pacific.',
    alternates: {
      canonical: `/article/${params.id}`,
    },
  };
}

const index = async ({ params }: PageProps) => {
  let initialArticle: IArticleDetail | null = null;

  try {
    const resp = await fetchApiArticleDetail(params.id);
    initialArticle = resp?.data ?? null;
  } catch {
    initialArticle = null;
  }

  return (
    <Wrapper>
      <BlogDetails id={params.id} initialArticle={initialArticle} />
    </Wrapper>
  );
};

export default index;
