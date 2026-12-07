'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Skeleton } from 'antd';

import { IArticleList } from '@/libs/interfaces';
import { fetchApiArticleList } from '@/api/article.api';

const BlogRcPost = () => {
  const [articles, setArticles] = useState<IArticleList[]>([]);
  const [isLoading, setLoading] = useState<boolean>(true);
  const dataLoad = Array.from({ length: 3 }, (_, i) => i + 1);

  useEffect(() => {
    let active = true;
    fetchApiArticleList({ page: 1, limit: 3 })
      .then((resp) => {
        if (!active) return;
        setArticles(resp.data ?? []);
        setLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        console.error('error get articles', err);
        setArticles([]);
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  if (isLoading) {
    return (
      <div className="recent-news bg-white bg-wrapper mb-30">
        <h5 className="mb-20">Recent Update</h5>
        {dataLoad.map((_, index) => (
          <div
            key={index}
            className="news-block d-flex align-items-center pb-25"
          >
            <div>
              <Skeleton.Image />
            </div>
            <div className="post ps-4">
              <Skeleton />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="recent-news bg-white bg-wrapper mb-30">
      <h5 className="mb-20">Recent Update</h5>
      {articles.map((item, index) => (
        <div key={item.slug || index} className="news-block d-flex align-items-center pb-25">
          <div>
            <Image
              src={item.thumbnail ?? '/assets/images/blog/blog_img_08.jpg'}
              alt={item.title || 'Article thumbnail'}
              width={80}
              height={80}
              style={{ objectFit: 'cover' }}
            />
          </div>
          <div className="post ps-4">
            <h4 className="mb-5">
              <Link href={`/article/${item.slug}`} className="title tran3s">
                {item.title}
              </Link>
            </h4>
            <div className="date">{item.updated_at}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default BlogRcPost;
