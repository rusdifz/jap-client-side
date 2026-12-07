'use client';

import { useDispatch } from 'react-redux';
import { useEffect, useState } from 'react';
import { Spin, Result } from 'antd';

import { officeDetail } from '@/redux/features/officeSlice';
import { PropSlug } from '@/libs/type/property.type';
import Error from '@/components/atoms/Error';

import { IProperty } from '@/libs/interfaces';
import ResultBody from '@/components/templates/ResultPropertyDetail';
import { fetchApiPropertyDetail } from '@/api/property.api';

const PropertyDetail: React.FC<PropSlug> = ({ slug, initialProperty = null }) => {
  const dispatch = useDispatch();

  const [property, setProperty] = useState<IProperty | null>(initialProperty);
  const [isLoading, setLoading] = useState<boolean>(!initialProperty);
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialProperty) {
      setProperty(initialProperty);
      dispatch(officeDetail(initialProperty));
      setLoading(false);
      return;
    }

    let active = true;
    setLoading(true);
    setError('');

    fetchApiPropertyDetail(slug)
      .then((resp) => {
        if (!active) return;
        const data = resp?.data ?? null;
        setProperty(data);
        if (data) {
          dispatch(officeDetail(data));
        }
        setLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        console.error('error get property detail', err);
        setError(err?.message || 'Failed to load property');
        setProperty(null);
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug, initialProperty, dispatch]);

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

  if (error || !property) {
    return (
      <div className="position-relative z-1">
        <Error />
      </div>
    );
  }

  return (
    <div className="position-relative z-1">
      <ResultBody />
    </div>
  );
};

export default PropertyDetail;
