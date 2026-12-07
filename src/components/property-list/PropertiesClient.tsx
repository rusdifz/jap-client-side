'use client';

import { useSearchParams } from 'next/navigation';
import ListProperty from '@/components/property-list';

const PropertiesClient = () => {
  const searchParams = useSearchParams();

  const keywordParams = searchParams.get('keyword') || undefined;
  const locationParams = searchParams.get('location') || undefined;
  const propertyTypeParams =
    searchParams.get('property_type') ||
    searchParams.get('office_type') ||
    undefined;
  const propertyStatusParams = searchParams.get('property_status') || undefined;

  return (
    <ListProperty
      keyword={keywordParams}
      location={locationParams}
      propertyType={propertyTypeParams}
      propertyStatus={propertyStatusParams}
    />
  );
};

export default PropertiesClient;
