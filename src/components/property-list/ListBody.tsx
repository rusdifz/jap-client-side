'use client';

import { FormEvent, useCallback, useEffect, useState } from 'react';
import { toast } from 'react-toastify';

import {
  LocationEnum,
  PropertyStatusEnum,
  PropertyTypeEnum,
} from '@/libs/enums';
import BannerTop from '../organisms/BannerTop';
import ResultListArea from './ResultArea';
import { IPagination, IProperties, ResponseAPI } from '@/libs/interfaces';
import { fetchApiProperties } from '@/api/property.api';
import { ReqPropertiesDTO } from '@/libs/dto/request';

type Props = {
  keywordParams: string | undefined;
  locationParams: LocationEnum | string | undefined;
  propertyTypeParams: PropertyTypeEnum | string | undefined;
  propertyStatusParams: PropertyStatusEnum | string | undefined;
};

const ListBody: React.FC<Props> = ({
  keywordParams,
  locationParams,
  propertyTypeParams,
  propertyStatusParams,
}) => {
  const [pagination, setPagination] = useState<IPagination>({
    page: 1,
    total: 1,
    total_page: 1,
  });
  const [properties, setProperties] = useState<IProperties[]>([]);
  const [isLoading, setLoading] = useState(true);

  const [keyword, setKeyword] = useState<string | undefined>(keywordParams);
  const [location, setLocation] = useState<any>(locationParams);
  const [propertyType, setPropertyType] = useState<any>(propertyTypeParams);
  const [propertyStatus, setPropertyStatus] =
    useState<any>(propertyStatusParams);

  const buildFilter = useCallback(
    (
      page: number,
      loc: any,
      type: any,
      status: any,
      kw: string | undefined,
    ): ReqPropertiesDTO => {
      const normalizedLocation =
        loc && loc !== LocationEnum.ALL_AREA ? loc : undefined;

      return {
        page,
        limit: 12,
        location: normalizedLocation,
        property_type: type || undefined,
        property_status: status || undefined,
        search_keyword: kw && kw.trim() !== '' ? kw.trim() : undefined,
      };
    },
    [],
  );

  useEffect(() => {
    let active = true;
    const initialLocation =
      locationParams && locationParams !== LocationEnum.ALL_AREA
        ? locationParams
        : undefined;

    setKeyword(keywordParams || '');
    setLocation(initialLocation || LocationEnum.ALL_AREA);
    setPropertyType(propertyTypeParams || null);
    setPropertyStatus(propertyStatusParams || null);
    setLoading(true);

    const propsFilter: ReqPropertiesDTO = {
      page: 1,
      limit: 12,
      keyword: keywordParams,
      location: initialLocation ?? LocationEnum.THAMRIN,
      property_type: propertyTypeParams,
      property_status: propertyStatusParams,
    };

    fetchApiProperties(propsFilter)
      .then((resp) => {
        if (!active) return;
        setPagination(
          resp.pagination ?? { page: 1, total: 0, total_page: 1 },
        );
        setProperties(resp.data ?? []);
        setLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        console.error('error get initiate office list', err);
        setLoading(false);
        setProperties([]);
      });

    return () => {
      active = false;
    };
  }, [keywordParams, locationParams, propertyTypeParams, propertyStatusParams]);

  const fetchFilteredProperties = async (page: number) => {
    setLoading(true);
    const propsFilter = buildFilter(
      page,
      location,
      propertyType,
      propertyStatus,
      keyword,
    );

    try {
      const resp: ResponseAPI<IProperties[]> =
        await fetchApiProperties(propsFilter);

      if (!resp.error) {
        setPagination(
          resp.pagination ?? { page: 1, total: 0, total_page: 1 },
        );
        setProperties(resp.data ?? []);
      } else {
        setProperties([]);
      }
    } catch (error: any) {
      setPagination({
        page: 1,
        total: 0,
        total_page: 1,
      });
      setProperties([]);
      toast.error('Gagal memuat daftar properti. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  const handlePageClick = async (event: { selected: number }) => {
    const newPage = event.selected + 1;
    await fetchFilteredProperties(newPage);
  };

  const handleSubmitForm = async (e: FormEvent) => {
    e.preventDefault();
    await fetchFilteredProperties(1);
  };

  return (
    <>
      <BannerTop
        location={location}
        setLocation={setLocation}
        propertyType={propertyType}
        setPropertyType={setPropertyType}
        propertyStatus={propertyStatus}
        setPropertyStatus={setPropertyStatus}
        keyword={keyword}
        setKeyword={setKeyword}
        handleSubmitForm={handleSubmitForm}
      />
      <ResultListArea
        properties={properties}
        pagination={pagination}
        isLoading={isLoading}
        handlePageClick={handlePageClick}
        style={true}
      />
    </>
  );
};

export default ListBody;
