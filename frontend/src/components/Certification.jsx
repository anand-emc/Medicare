import React from "react";
import { certificationStyles as s } from "../assets/dummyStyles (1)";

import C3 from "../assets/C3.png";
import C1 from "../assets/C1.png";
import C2 from "../assets/C2.png";
import C4 from "../assets/C4.svg";
import C5 from "../assets/C5.png";
import C6 from "../assets/C6.png";
import C7 from "../assets/C7.svg";

const Certification = () => {
  const certifications = [
    { id: 1, name: "Medical Commission", image: C1 },
    { id: 2, name: "Government Approved", image: C2 },
    {
      id: 3,
      name: "NABH Accredited",
      image: C3,
      alt: "NABH Accreditation",
    },
    { id: 4, name: "Medical Council", image: C4 },
    {
      id: 5,
      name: "Quality Healthcare",
      image: C5,
      alt: "Quality Healthcare",
    },
    {
      id: 6,
      name: "Paramedical Council",
      image: C6,
      alt: "Patient Safety",
    },
    {
      id: 7,
      name: "Ministry of Health",
      image: C7,
      alt: "Ministry of Health",
    },
  ];

  const duplicatedCertifications = [
    ...certifications,
    ...certifications,
    ...certifications,
  ];

  return (
    <div className={s.container}>
      <style>{s.animationStyles}</style>

      {/* Background */}
      <div className={s.backgroundGrid}>
        <div className={s.topLine}></div>

        <div className={s.gridContainer}>
          <div className={s.grid}>
            {Array.from({ length: 144 }).map((_, i) => (
              <div key={i} className={s.gridCell}></div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className={s.contentWrapper}>
        {/* Heading */}
        <div className={s.headingContainer}>
          <div className={s.headingInner}>
            <div className={s.leftLine}></div>

            <h2 className={s.title}>
              <span className={s.titleText}>CERTIFIED & EXCELLENCE</span>
            </h2>

            <div className={s.rightLine}></div>
          </div>

          <p className={s.subtitle}>
            Government recognized and internationally accredited healthcare
            standards
          </p>
          <div className={s.badgeContainer}>
            <div className={s.badgeDot}></div>

            <span className={s.badgeText}>OFFICIALLY CERTIFIED</span>
          </div>
        </div>

        {/* Certification Marquee */}
        <div className={s.logosContainer}>
          <div className={s.logosInner}>
            <div className={s.logosFlexContainer}>
              <div className={s.logosMarquee}>
                {duplicatedCertifications.map((cert, index) => (
                  <div key={`${cert.id}-${index}`} className={s.logoItem}>
                    <img
                      src={cert.image}
                      alt={cert.alt || cert.name}
                      className={s.logoImage}
                    />

                    <p className={s.logoText}>{cert.name}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Certification;
