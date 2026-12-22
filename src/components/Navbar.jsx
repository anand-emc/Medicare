import React, { useRef, useState } from "react";
import { navbarStyles as s } from "../assets/dummyStyles (1)";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { SignOutButton, useClerk } from "@clerk/react";
import logo from "../assets/logo.png";
import { Key, User } from "lucide-react";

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
      <nav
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

                <button
                  onClick={() => clerk.openSignIn()}
                  className={s.loginButton}
                >
                  <Key className={s.loginIcon} />
                  Login
                </button>
              </>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
