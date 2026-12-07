'use client';

import { useEffect, useState } from 'react';
import { Spin, Result } from 'antd';
import ReactPlayer from 'react-player';

import { fetchApiArticleDetail } from '@/api/article.api';
import { IArticleDetail } from '@/libs/interfaces';
import BlogSidebar from '@/components/moleculs/article/BlogSidebar';

interface PageProps {
  id: string;
  initialArticle?: IArticleDetail | null;
}

const BlogDetails = ({ id, initialArticle = null }: PageProps) => {
  const [article, setArticle] = useState<IArticleDetail | null>(initialArticle);
  const [isLoading, setLoading] = useState<boolean>(!initialArticle);

  useEffect(() => {
    if (initialArticle) {
      setArticle(initialArticle);
      setLoading(false);
      return;
    }

    let active = true;
    setLoading(true);

    fetchApiArticleDetail(id)
      .then((resp) => {
        if (!active) return;
        setArticle(resp?.data ?? null);
        setLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        console.error('error get articles', err);
        setArticle(null);
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id, initialArticle]);

  if (isLoading) {
    return (
      <div className="position-relative z-1">
        <div className="empty-section position-relative z-1">
          <Spin spinning={true} size="large">
            <Result
              status="info"
              title="Memuat Data..."
              subTitle="Silakan tunggu sebentar"
              className="min-h-screen h-500"
            />
          </Spin>
        </div>
      </div>
    );
  }

  function ArticleContent({ htmlContent }: { htmlContent: string }) {
    return <div dangerouslySetInnerHTML={{ __html: htmlContent }} />;
  }

  return (
    <div className="blog-details border-top mt-130 xl-mt-100 pt-100 xl-pt-80 mb-150 xl-mb-100">
      <div className="container">
        <div className="row gx-xl-5">
          <div className="col-lg-8">
            <div className="blog-post-meta mb-60 lg-mb-40">
              <div className="post-info">
                {article?.created_by}. {article?.updated_at}
              </div>
              <h1 className="blog-title h3">{article?.title}</h1>
            </div>
          </div>
        </div>
        <div className="row gx-xl-5">
          <div className="col-lg-8">
            <article className="blog-post-meta">
              <figure
                className="post-img position-relative m0"
                style={{
                  backgroundImage: article?.thumbnail
                    ? `url(${article.thumbnail})`
                    : `url(/assets/images/blog/blog_img_11.jpg)`,
                }}
              />

              {article?.content && (
                <div className="post-data pt-50 md-pt-30">
                  <ArticleContent htmlContent={article.content} />
                </div>
              )}

              {article?.url_youtube && (
                <div className="post-data pt-20 md-pt-30 pb-20 md-pb-30">
                  <ReactPlayer
                    className="react-player"
                    url={article.url_youtube}
                    width="100%"
                    height={500}
                    controls
                  />
                </div>
              )}

              <div className="bottom-widget d-sm-flex align-items-center justify-content-between">
                <ul className="d-flex align-items-center tags style-none pt-20">
                  <li>Tag: {article?.tags}</li>
                </ul>
              </div>
            </article>
          </div>

          <BlogSidebar style={true} />
        </div>
      </div>
    </div>
  );
};

export default BlogDetails;
