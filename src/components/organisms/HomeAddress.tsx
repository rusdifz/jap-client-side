'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useInView } from 'react-intersection-observer';

const HomeSectionAddress = () => {
  const { ref: mapContainerRef, inView: showMap } = useInView({
    triggerOnce: true,
    rootMargin: '250px',
  });

  const footer_content = {
    email: 'infosewakantorjakarta@gmail.com',
    number: '+62-821-1178-2867',
    icon: ['youtube', 'tiktok', 'instagram'],
    icon_link: [
      'https://youtube.com/@jakartasiaproperty?si=orvP7QZX4dc-k2ue',
      'https://www.tiktok.com/@sewakantorjakarta?_t=ZS-8uMvyc1aCsK&_r=1',
      'https://www.instagram.com/jakartaasiaproperty?igsh=MXB1OTRqYWZvenMzMA==',
    ],
  };

  const { email, number, icon, icon_link } = footer_content;

  return (
    <div className="fancy-banner-maps position-relative z-1 mt-50 xl-mt-120 mb-50">
      <div className="container">
        <div className="row">
          <div className="col-lg-6 m-auto">
            <div className="title-footer-maps mb-40 lg-mb-20">
              <h4 className="font-garamond">Get In Touch With Us</h4>
              <p className="fs-14 fw-500 mb-1">
                Jakarta Asia Property (PT Jardine Asia Pacific)
              </p>
              <p className="fs-13 pt-10">
                World Trade Center 5,
                <br />
                11th Floor
                <br />
                Jl. Jendral Sudirman Kav 29-31
                <br />
                Jakarta Selatan, Indonesia 12920
              </p>
              <ul className="style-none contact-info">
                <li className="d-flex align-items-center">
                  <Image
                    src="/assets/images/icon/icon_30.svg"
                    alt="Email icon"
                    width={20}
                    height={20}
                  />
                  <Link href={`mailto:${email}`}>{email}</Link>
                </li>
                <li className="d-flex align-items-center">
                  <Image
                    src="/assets/images/icon/icon_31.svg"
                    alt="WhatsApp icon"
                    width={20}
                    height={20}
                  />
                  <Link
                    href="https://wa.me/6282111782867?text=Hello%20I%20need%20more%20information"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {number}
                  </Link>
                </li>
              </ul>
              <ul className="style-none d-flex align-items-center social-icon">
                {icon.map((iconName, i) => (
                  <li key={i}>
                    <Link
                      href={icon_link[i]}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={iconName}
                    >
                      <i className={`fa-brands fa-${iconName}`}></i>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="col-lg-6 m-auto" ref={mapContainerRef}>
            {showMap ? (
              <iframe
                title="Jakarta Asia Property - PT Jardine Asia Pacific Office Map"
                src="https://maps.google.com/maps?hl=en&q=Jakarta%20Asia%20Property&t=&z=12&ie=UTF8&iwloc=B&output=embed"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="footer-maps"
              />
            ) : (
              <div
                className="footer-maps d-flex align-items-center justify-content-center bg-light rounded"
                aria-hidden="true"
              >
                <span className="text-muted fs-14">Loading map...</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeSectionAddress;
