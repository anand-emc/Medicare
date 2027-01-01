import React from "react";
import { bannerStyles as s } from "../assets/dummyStyles (1)";
import {
    Calendar,
  Clock,
  Phone,
  Ribbon,
  ShieldUser,
  Star,
  Stethoscope,
  Users,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import banner from '../assets/BannerImg.png';

const Banner = () => {

    const navigate = useNavigate();


  return (
    <div className={s.bannerContainer}>
      <div className={s.mainContainer}>
        <div className={s.borderOutline}>
          <div className={s.outerAnimatedBand}></div>
          <div className={s.innerWhiteBorder}></div>
        </div>
        <div className={s.contentContainer}>
          <div className={s.flexContainer}>
            <div className={s.leftContent}>
              <div className={s.headerBadgeContainer}>
                <div className={s.stethoscopeContainer}>
                  <div className={s.stethoscopeInner}>
                    <Stethoscope className={s.stethoscopeIcon} />
                  </div>
                </div>
                <div className={s.titleContainer}>
                  <h1 className={s.title}>
                    Medi
                    <span className={s.titleGradient}>Care+</span>
                  </h1>
                  <div className={s.starsContainer}>
                    <div className={s.starsInner}>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star className={s.starIcon} key={star} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <p className={s.tagline}>
                Premium Healthcare
                <span className={`block ${s.taglineHighlight}`}>
                  At Your Fingertips
                </span>
              </p>
              <div className={s.featuresGrid}>
                <div className={`${s.featureItem} ${s.featureBorderGreen}`}>
                  <Ribbon className={s.featureIcon} />
                  <span className={s.featureText}>Certified Specialists</span>
                </div>

                <div className={`${s.featureItem} ${s.featureBorderBlue}`}>
                  <Clock className={s.featureIcon} />
                  <span className={s.featureText}>24/7 Availability</span>
                </div>

                <div className={`${s.featureItem} ${s.featureBorderEmerald}`}>
                  <ShieldUser className={s.featureIcon} />
                  <span className={s.featureText}>Safe &amp; Secure</span>
                </div>

                <div className={`${s.featureItem} ${s.featureBorderPurple}`}>
                  <Users className={s.featureIcon} />
                  <span className={s.featureText}>500+ Doctors</span>
                </div>
              </div>
              <div className={s.ctaButtonsContainer}>
                <button onClick={()=>navigate("/doctors")}
                    className={s.bookButton}>
                        <div className={s.bookButtonOverlay}></div>
                        <div className={s.bookButtonContent}>
                            <Calendar className={s.bookButtonIcon}/>
                            <span>Book Appointment Now</span>
                        </div>
                    </button>

                    <button onClick={()=>(window.location.href = "tel:9791613867")}
                        className={s.emergencyButton}>
                            <div className={s.emergencyButtonContent}>
                                <Phone className={s.emergencyButtonIcon}/>
                                <span className={s}>Emergency Call</span>
                            </div>
                    </button>
              </div>
            </div>
            <div className={s.rightImageSection}>
                <div className={s.imageContainer}>
                    <div className={s.imageFrame}>
                        <img src={banner} alt="banner" className={s.image}/>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
