'use client';

import Image from 'next/image';
import Link from 'next/link';
import Slider from 'react-slick';
import React, { useRef } from 'react';
import { Skeleton } from 'antd';
import useSWR from 'swr';

import { fetchApiMasterLocation } from '@/api/master-location.api';

const FALLBACK_LOCATION_IMAGE =
  'https://res.cloudinary.com/servicebizimage/image/upload/v1745684894/Jardine%20Asia%20Pasific/Popular%20Location/gxqieczyqughgi60gc38.png';

const setting = {
  infinite: true,
  speed: 300,
  slidesToShow: 6,
  slidesToScroll: 1,
  centerMode: true,
  centerPadding: '0',
  dots: false,
  arrows: false,
  autoplay: true,
  autoplaySpeed: 3000,
  responsive: [
    {
      breakpoint: 1200,
      settings: {
        slidesToShow: 3,
      },
    },
    {
      breakpoint: 992,
      settings: {
        slidesToShow: 2,
      },
    },
    {
      breakpoint: 500,
      settings: {
        slidesToShow: 1,
      },
    },
  ],
};

interface HomeSectionCategoryProps {
  initialLocations?: any[];
}

const HomeSectionCategory = ({
  initialLocations = [],
}: HomeSectionCategoryProps) => {
  const dataLoad = Array.from({ length: 6 }, (_, i) => i + 1);
  const sliderRef = useRef<Slider | null>(null);

  const hasInitialData = initialLocations.length > 0;

  const { data: popularLocationsData, isLoading } = useSWR(
    hasInitialData ? null : 'popular-locations',
    fetchApiMasterLocation,
    {
      revalidateOnFocus: false,
      revalidateOnReconnect: false,
      dedupingInterval: 60000,
    },
  );

  const popularLocations = hasInitialData
    ? initialLocations
    : popularLocationsData?.data ?? [];

  const showLoading = !hasInitialData && isLoading;

  const handlePrevClick = () => {
    sliderRef.current?.slickPrev();
  };

  const handleNextClick = () => {
    sliderRef.current?.slickNext();
  };

  return (
    <div className="block-feature-three mt-40 xl-mt-100 md-mt-20">
      {showLoading && (
        <div className="container">
          <div className="title-one text-center mb-20 xl-mb-10 md-mb-30">
            <h2>Explore Popular Location</h2>
          </div>

          <Slider
            {...setting}
            ref={sliderRef}
            className="property-location-slider-one width-50"
          >
            {dataLoad.map((_, index) => (
              <div key={index} className="item-first">
                <div
                  className="location-card-new position-relative z-1 d-flex align-items-center md-h-[200px]"
                  style={{ height: '300px' }}
                >
                  <div className="content text-center w-100 tran3s">
                    <Skeleton active />
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      )}

      {!showLoading && popularLocations.length > 0 && (
        <div className="container">
          <div className="title-one text-center mb-20 xl-mb-10 md-mb-30">
            <h2>Explore Popular Location</h2>
          </div>
          <Slider
            {...setting}
            ref={sliderRef}
            className="property-location-slider-one width-50"
          >
            {popularLocations.map((item: any) => (
              <div key={item.id} className="item-first">
                <div
                  className="location-card-new position-relative z-1 d-flex align-items-center md-h-[200px]"
                  style={{ height: '300px' }}
                >
                  <Image
                    src={
                      item.url_image && item.url_image !== ''
                        ? item.url_image
                        : FALLBACK_LOCATION_IMAGE
                    }
                    alt={`Sewa kantor di ${item.location_name} - Jakarta Asia Property`}
                    fill
                    sizes="(max-width: 500px) 100vw, (max-width: 1200px) 33vw, 17vw"
                    style={{ objectFit: 'cover', zIndex: -2 }}
                  />
                  <div className="content text-center w-100 tran3s">
                    <h3 className="text-white font-garamond fw-normal fs-4">
                      {item.location_name}
                    </h3>
                  </div>
                  <Link
                    href={`/properties?location=${encodeURIComponent(
                      item.location_name,
                    )}`}
                    className="stretched-link"
                    aria-label={`Lihat properti di ${item.location_name}`}
                  />
                </div>
              </div>
            ))}
          </Slider>

          {popularLocations.length > 6 && (
            <ul className="slider-arrows slick-arrow-one d-flex justify-content-between style-none position-relative">
              <li onClick={handlePrevClick} className="prev_a slick-arrow">
                <i className="fa-sharp fa-light fa-angle-left"></i>
              </li>
              <li onClick={handleNextClick} className="next_a slick-arrow">
                <i className="fa-sharp fa-light fa-angle-right"></i>
              </li>
            </ul>
          )}
        </div>
      )}
    </div>
  );
};

export default HomeSectionCategory;
