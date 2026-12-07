'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import NiceSelect from '@/ui/NiceSelect';
import {
  optionsLocation,
  optionsProperty,
  optionsPropertyStatus,
} from '@/libs/const';
import {
  LocationEnum,
  PropertyStatusEnum,
  PropertyTypeEnum,
} from '@/libs/enums';

const SearchDropdownHome = () => {
  const router = useRouter();
  const [keyword, setKeyword] = useState<string>('');
  const [location, setLocation] = useState<LocationEnum | string>('');
  const [propertyType, setPropertyType] = useState<PropertyTypeEnum | string>('');
  const [propertyStatus, setPropertyStatus] = useState<
    PropertyStatusEnum | string
  >('');

  const handleSubmitFormNew = () => {
    const params = new URLSearchParams();
    if (location) params.set('location', location);
    if (propertyType) params.set('property_type', propertyType);
    if (propertyStatus) params.set('property_status', propertyStatus);
    if (keyword.trim()) params.set('keyword', keyword.trim());

    const queryString = params.toString();
    router.push(queryString ? `/properties?${queryString}` : '/properties');
  };

  return (
    <div className="search-wrapper-one layout-two mt-60 xl-mt-60 lg-mt-40 position-relative">
      <div className="bg-wrapper border-1 rounded-3 m-auto">
        <div className="tab-content">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmitFormNew();
            }}
          >
            <div className="row gx-0 align-items-center">
              <div className="col-xl-2 col-lg-3 col-md-6">
                <div className="input-box-one border-left border-lg-0">
                  <div className="labelNew">Search Keyword</div>
                  <input
                    type="text"
                    placeholder="Nama Gedung...."
                    className="type-input"
                    name="keyword"
                    value={keyword}
                    onChange={(e) => {
                      setKeyword(e.target.value);
                    }}
                  />
                </div>
              </div>

              <div className="col-xl-3 col-lg-3">
                <div className="input-box-one border-left">
                  <div className="labelNew">I’m looking to...</div>
                  <NiceSelect
                    className="nice-select fw-normal"
                    options={optionsProperty}
                    defaultCurrent={0}
                    onChange={(e) => {
                      setPropertyType(e.target.value);
                    }}
                    name="property_type"
                    placeholder=""
                  />
                </div>
              </div>

              <div className="col-xl-2 col-lg-3">
                <div className="input-box-one border-left">
                  <div className="labelNew">Property Type</div>
                  <NiceSelect
                    className="nice-select fw-normal"
                    options={optionsPropertyStatus}
                    defaultCurrent={0}
                    onChange={(e) => {
                      setPropertyStatus(e.target.value);
                    }}
                    name="property_status"
                    placeholder=""
                  />
                </div>
              </div>

              <div className="col-xl-2 col-lg-3">
                <div className="input-box-one border-left">
                  <div className="labelNew">Location</div>
                  <NiceSelect
                    className="nice-select fw-normal"
                    options={optionsLocation}
                    defaultCurrent={0}
                    onChange={(e) => {
                      setLocation(e.target.value);
                    }}
                    name="location"
                    placeholder=""
                  />
                </div>
              </div>

              <div className="col-xl-2">
                <div className="input-box-one lg-mt-10">
                  <button
                    type="submit"
                    className="fw-500 text-uppercase tran3s search-btn-four"
                  >
                    <span>Search</span>
                    <i className="fa-light fa-magnifying-glass" />
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SearchDropdownHome;
