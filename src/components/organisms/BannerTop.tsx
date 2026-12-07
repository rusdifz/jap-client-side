'use client';

import Image from 'next/image';
import SearchDropdown from '../moleculs/SearchDropdown';
import { LocationEnum, PropertyTypeEnum } from '@/libs/enums';
import { FormEvent } from 'react';

type Props = {
  location: LocationEnum | any;
  setLocation: any;
  propertyType: PropertyTypeEnum | any;
  setPropertyType: any;
  propertyStatus: string | any;
  setPropertyStatus: any;
  keyword: string | undefined;
  setKeyword: any;
  handleSubmitForm: (e: FormEvent) => void;
};

const BannerTop: React.FC<Props> = ({
  location,
  setLocation,
  propertyType,
  setPropertyType,
  propertyStatus,
  setPropertyStatus,
  keyword,
  setKeyword,
  handleSubmitForm,
}) => {
  return (
    <div className="hero-banner-four position-relative z-1 xl-pt-120 md-pt-60 pb-50 xl-pb-120 md-pb-20">
      <div className="hero-slider-one m0">
        <div className="item m-0 position-relative w-100 h-100">
          <Image
            alt="Jakarta Asia Property - Commercial Office Listings"
            src="/assets/images/banner/banner-image-13.jpg"
            fill
            priority
            sizes="100vw"
            style={{
              objectFit: 'cover',
              objectPosition: 'center top',
            }}
            className="hero-img"
          />
        </div>
      </div>

      <div className="container flex z-1">
        <div className="row pb-5 mt-100 l-pb-5">
          <SearchDropdown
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
        </div>
      </div>
    </div>
  );
};

export default BannerTop;
