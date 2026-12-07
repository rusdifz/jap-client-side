'use client';

import Image from 'next/image';
import SearchDropdownHome from '../moleculs/SearchDropdownHome';

const BannerTopHome = () => {
  return (
    <div className="hero-banner-four position-relative z-1 xl-pt-120 md-pt-60 pb-50 xl-pb-120 md-pb-20">
      <div className="hero-slider-one m0">
        <div className="item m-0 position-relative w-100 h-100">
          <Image
            alt="Jakarta Asia Property - PT Jardine Asia Pacific Office Space Jakarta"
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
        <div className="row pt-120 md-pt-80">
          <div className="col-12 text-center">
            <h1
              className="font-garamond text-white fw-600 mb-2"
              style={{
                fontSize: 'clamp(30px, 4.2vw, 52px)',
                textShadow: '0 2px 18px rgba(0, 0, 0, 0.7)',
              }}
            >
              Jakarta Asia Property
            </h1>
            <p
              className="text-white fs-18 mb-0"
              style={{
                textShadow: '0 2px 12px rgba(0, 0, 0, 0.75)',
              }}
            >
              A Subsidiary of PT Jardine Asia Pacific — Office Space &amp;
              Commercial Property Consultant
            </p>
          </div>
        </div>
        <div className="row pb-5 mt-60 md-mt-40">
          <SearchDropdownHome />
        </div>
      </div>
    </div>
  );
};

export default BannerTopHome;
