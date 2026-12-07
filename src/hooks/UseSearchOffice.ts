'use client';

import { ChangeEvent, FormEvent, useState } from 'react';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';

import { IPagination, ResponseAPI, IProperties } from '@/libs/interfaces';
import { fetchApiProperties } from '@/api/property.api';

import { LocationEnum } from '@/libs/enums';
import {
  fetchOfficesList,
  fetchPaginationOffices,
  setLoadingOffice,
} from '@/redux/features/officeSlice';
import { ReqPropertiesDTO } from '@/libs/dto/request';

const UseSearchOffice = () => {
  const dispatch = useDispatch();

  const [pagination, setPagination] = useState<IPagination>({
    page: 1,
    total: 0,
    total_page: 1,
  });

  const [isLoading, setLoading] = useState(true);
  const [sortOptionNew, setSortOptionNew] = useState<string>('');
  const [location, setLocation] = useState<any>(LocationEnum.THAMRIN);
  const [officeType, setOfficeType] = useState<any>(null);
  const [selectedAmenitiesNew, setSelectedAmenitiesNew] = useState<string[]>(
    [],
  );
  const [keyword, setKeyword] = useState<string | null>(null);
  const [propertyStatus, setPropertyStatus] = useState<any>();

  const handleSortNewChange = (event: ChangeEvent<HTMLSelectElement>) => {
    setSortOptionNew(event.target.value);
  };

  const handleLocationNewChange = (event: ChangeEvent<HTMLSelectElement>) => {
    setLocation(event.target.value);
  };

  const handleOfficeTypeChange = (event: ChangeEvent<HTMLSelectElement>) => {
    setOfficeType(event.target.value);
  };

  const handleAmenityNewChange = (event: ChangeEvent<HTMLInputElement>) => {
    const amenity = event.target.value;
    setSelectedAmenitiesNew((prev) =>
      prev.includes(amenity)
        ? prev.filter((a) => a !== amenity)
        : [...prev, amenity],
    );
  };

  const handleKeywordChange = (event: ChangeEvent<HTMLInputElement> | any) => {
    setKeyword(event.target.value);
  };

  const executeSearch = async (page: number) => {
    setLoading(true);
    dispatch(setLoadingOffice(true));

    const propsFilter: ReqPropertiesDTO = {
      page,
      limit: 12,
      ...(sortOptionNew ? { sort: sortOptionNew } : {}),
      ...(location && location !== LocationEnum.ALL_AREA
        ? { location }
        : {}),
      ...(officeType ? { property_type: officeType } : {}),
      ...(selectedAmenitiesNew.length > 0
        ? { features: selectedAmenitiesNew }
        : {}),
      ...(keyword ? { search_keyword: keyword } : {}),
      ...(propertyStatus ? { property_status: propertyStatus } : {}),
    };

    try {
      const resp: ResponseAPI<IProperties[]> =
        await fetchApiProperties(propsFilter);

      if (!resp.error) {
        dispatch(fetchOfficesList(resp.data));
        dispatch(fetchPaginationOffices(resp.pagination));
        setPagination(resp.pagination);
      }
    } catch (error: any) {
      setPagination({
        page: 1,
        total: 0,
        total_page: 1,
      });
      toast.error('Gagal memuat data properti.');
    } finally {
      dispatch(setLoadingOffice(false));
      setLoading(false);
    }
  };

  const handlePageClick = async (event: { selected: number }) => {
    await executeSearch(event.selected + 1);
  };

  const handleSubmitForm = async (e: FormEvent) => {
    e.preventDefault();
    await executeSearch(1);
  };

  const resetFilters = () => {
    setSortOptionNew('');
    setOfficeType('');
    setLocation('');
    setSelectedAmenitiesNew([]);
  };

  return {
    pagination,
    setPagination,
    sortOptionNew,
    location,
    setLocation,
    officeType,
    setOfficeType,
    propertyStatus,
    setPropertyStatus,
    selectedAmenitiesNew,
    keyword,
    handleSortNewChange,
    handleLocationNewChange,
    handleOfficeTypeChange,
    handleAmenityNewChange,
    handleKeywordChange,
    resetFilters,
    handlePageClick,
    handleSubmitForm,
    isLoading,
    setLoading,
    setKeyword,
  };
};

export default UseSearchOffice;
