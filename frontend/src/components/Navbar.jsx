import React, { useEffect, useRef, useState } from "react";
import { navbarStyles as s } from "../assets/dummyStyles (1)";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { useAuth, useClerk, UserButton } from "@clerk/react";
import logo from "../assets/logo.png";
import { Key, Menu, User, X } from "lucide-react";

const STORAGE_KEY = "doctorToken_v1";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isDoctorLoggedIn, setIsDoctorLoggedIn] = useState(() => {
    try {
      return Boolean(localStorage.getItem(STORAGE_KEY));
    } catch {
      return false;
    }
  });

  const location = useLocation();
  const navRef = useRef(null);
  const clerk = useClerk();
  const navigate = useNavigate();
  const { isLoaded, isSignedIn } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setShowNavbar(false);
      } else {
        setShowNavbar(true);
      }
      setLastScrollY(currentScrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === STORAGE_KEY) {
        setIsDoctorLoggedIn(Boolean(e.newValue));
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isOpen && navRef.current && !navRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  const navItems = [
    { label: "Home", href: "/" },
    { label: "Doctors", href: "/doctors" },
    { label: "Services", href: "/services" },
    { label: "Appointments", href: "/appointments" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <>
      <div className={s.navbarBorder}></div>
      <nav ref={navRef}
        className={`${s.navbarContainer} ${
          showNavbar ? s.navbarVisible : s.navbarHidden
        }`}
      >
        <div className={s.contentWrapper}>
          <div className={s.flexContainer}>
            <Link to="/" className={s.logoLink}>
              <div className={s.logoContainer}>
                <div className={s.logoImageWrapper}>
                  <img src={logo} alt="logo" className={s.logoImage} />
                </div>
              </div>
              <div className={s.logoTextContainer}>
                <h1 className={s.logoTitle}>MediCare</h1>
                <p className={s.logoSubtitle}>Healthcare Solutions</p>
              </div>
            </Link>

            <div className={s.desktopNav}>
              <div className={s.navItemsContainer}>
                {navItems.map((item) => {
                  const isActive = location.pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      to={item.href}
                      className={`${s.navItem} ${
                        isActive ? s.navItemActive : s.navItemInactive
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className={s.rightContainer}>
              <>
                <Link to="/doctor-admin/login" className={s.doctorAdminButton}>
                  <User className={s.doctorAdminIcon} />
                  <span className={s.doctorAdminText}>Doctor Admin</span>
                </Link>

                {isLoaded && !isSignedIn && (
                  <button
                    onClick={() => clerk.openSignIn()}
                    className={s.loginButton}
                  >
                    <Key className={s.loginIcon} />
                    Login
                  </button>
                )}
              </>

              {isLoaded && isSignedIn && <UserButton afterSignOutUrl="/" />}

              <button
                onClick={() => setIsOpen(!isOpen)}
                className={s.mobileToggle}
              >
                {isOpen ? (
                  <X className={s.toggleIcon} />
                ) : (
                  <Menu className={s.toggleIcon} />
                )}
              </button>
            </div>
          </div>

          {isOpen && (
            <div className={s.mobileMenu}>
              {navItems.map((item, idx) => {
                const isActive = location.pathname === item.href;
                return (
                  <Link
                    key={idx}
                    to={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`${s.mobileMenuItem} ${
                      isActive
                        ? s.mobileMenuItemActive
                        : s.mobileMenuItemInactive
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

              {isLoaded && !isSignedIn && (
                <>
                  <Link
                    to="/doctor-admin/login"
                    className={s.mobileDoctorAdminButton}
                    onClick={() => setIsOpen(false)}
                  >
                    Doctor Admin
                  </Link>

                  <div className={s.mobileLoginContainer}>
                    <button
                      onClick={() => {
                        setIsOpen(false);
                        clerk.openSignIn();
                      }}
                      className={s.mobileLoginButton}
                    >
                      Login
                    </button>
                  </div>
                </>
              )}
            </div>
          )}
        </div>

        <style>{s.animationStyles}</style>
      </nav>
    </>
  );
};

export default Navbar;
