import React, { useEffect, useRef, useState ,useCallback, useLayoutEffect } from "react";
import { navbarStyles as s } from "../assets/dummyStyles";
import logoImg from "../assets/logo.png";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  Calendar,
  Grid,
  Home,
  List,
  MenuIcon,
  PlusSquare,
  UserPlus,
  Users,
  X,
} from "lucide-react";
import { useAuth, useClerk, useUser } from "@clerk/react";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const navInnerRef = useRef(null);
  const indicatorRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  //clerk
  const clerk = useClerk?.();
  const { getToken, isLoaded: authLoaded } = useAuth();
  const { isSignIn, user, isLoaded: userLoaded } = useUser();

  const moveIndicator = useCallback(() => {
    const container = navInnerRef.current;
    const ind = indicatorRef.current;
    if (!container || !ind) return;

    const active = container.querySelector(".nav-item.active");
    if (!active) {
      ind.style.opacity = "0";
      return;
    }

    const containerRect = container.getBoundingClientRect();
    const activeRect = active.getBoundingClientRect();

    const left = activeRect.left - containerRect.left + container.scrollLeft;
    const width = activeRect.width;

    ind.style.transform = `translateX(${left}px)`;
    ind.style.width = `${width}px`;
    ind.style.opacity = "1";
  }, []);

  useLayoutEffect(() => {
    moveIndicator();
    const t = setTimeout(() => {
      moveIndicator();
    }, 120);
    return () => clearTimeout(t);
  }, [location.pathname, moveIndicator]);

  useEffect(() => {
    const container = navInnerRef.current;
    if (!container) return;

    const onScroll = () => {
      moveIndicator();
    };
    container.addEventListener("scroll", onScroll, { passive: true });

    const ro = new ResizeObserver(() => {
      moveIndicator();
    });
    ro.observe(container);
    if (container.parentElement) ro.observe(container.parentElement);

    window.addEventListener("resize", moveIndicator);

    moveIndicator();

    return () => {
      container.removeEventListener("scroll", onScroll);
      ro.disconnect();
      window.removeEventListener("resize", moveIndicator);
    };
  }, [moveIndicator]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape" && open) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    let mounted = true;
    const storeToken = async () => {
      if (!authLoaded || !userLoaded) return;
      if (!isSignIn) {
        try {
          localStorage.removeItem("clerk_token");
        } catch (e) {
          //ignore
        }
        return;
      }
      try {
        if (getToken) {
          const token = await getToken();
          if (!mounted) return;
          if (token) {
            try {
              localStorage.setItem("clerk_token", token);
            } catch (e) {
              console.warn("Failed to write clerk token in localstorage", e);
            }
          }
        }
      } catch (err) {
        console.warn("Could not retriee clerk to token", err);
      }
    };
    storeToken();
    return () => {
      mounted = false;
    };
  }, [isSignIn, authLoaded, userLoaded, getToken]);

  // to open clerk login box
  const handleOpenSignIn = () => {
    if (!clerk || !clerk.openSignIn) {
      console.warn("Clerk is not available");
      return;
    }
    clerk.openSignIn();
    navigate("/h");
  };

  //to signOut
  const handleSignOut = async () => {
    if (!clerk || !clerk.signOut) {
      console.warn("Clerk is not available");
      return;
    }
    try {
      await clerk.signOut();
    } catch (err) {
      console.error("Sing out failed", err);
    } finally {
      try {
        localStorage.removeItem("clerk_token");
      } catch (e) {
        //ignore
      }
      navigate("/");
    }
  };

  return (
    <header className={s.header}>
      <nav className={s.navContainer}>
        <div className={s.flexContainer}>
          <div className={s.logoContainer}>
            <img src={logoImg} alt="logo" className={s.logoImage} />
            <Link to="/">
              <div className={s.logoLink}>MediCare</div>
              <div className={s.logoSubtext}>Healthcare Solutions</div>
            </Link>
          </div>
          <div className={s.centerNavContainer}>
            <div className={s.glowEffect}>
              <div className={s.centerNavInner}>
                <div
                  ref={navInnerRef}
                  tabIndex={0}
                  className={s.centerNavScrollContainer}
                  style={{
                    WebkitOverflowScrolling: "touch",
                  }}
                >
                  <CenterNavItem
                    to="/h"
                    label="Dashboard"
                    icon={<Home size={16} />}
                  />
                  <CenterNavItem
                    to="/add"
                    label="Add Doctor"
                    icon={<UserPlus size={16} />}
                  />
                  <CenterNavItem
                    to="/list"
                    label="List Doctors"
                    icon={<Users size={16} />}
                  />
                  <CenterNavItem
                    to="/appointments"
                    label="Appointments"
                    icon={<Calendar size={16} />}
                  />
                  <CenterNavItem
                    to="/service-dashboard"
                    label="Service Dashboard"
                    icon={<Grid size={16} />}
                  />
                  <CenterNavItem
                    to="/add-service"
                    label="Add Service"
                    icon={<PlusSquare size={16} />}
                  />
                  <CenterNavItem
                    to="/list-service"
                    label="List Services"
                    icon={<List size={16} />}
                  />
                  <CenterNavItem
                    to="/service-appointments"
                    label="Service Appointments"
                    icon={<Calendar size={16} />}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className={s.rightContainer}>
            {isSignIn ? (
              <button
                onClick={handleSignOut}
                className={s.signOutButton + " " + s.cursorPointer}
              >
                Sign Out
              </button>
            ) : (
              <div className="hidden lg:flex items-center gap-12">
                <button
                  onClick={handleOpenSignIn}
                  className={s.loginButton + " " + s.cursorPointer}
                >
                  Login
                </button>
              </div>
            )}

            <button className={s.mobileMenuButton} onClick={() =>setOpen((v) => !v)}>
              {open ? <X size={18}/>  : <MenuIcon size={18}/>}
            </button>
          </div>
        </div>
        {open && (
          <div className={s.mobileOverlay} onClick={() => setOpen(false)}/>
        )}
        {open && (
          <div className={s.mobileMenuContainer} id="mobile-menu">
            <div className={s.mobileMenuInner}>
                <MobileItem
                to="/add"
                label="Add Doctor"
                icon={<UserPlus size={16} />}
                onClick={() => setOpen(false)}
              />
              <MobileItem
                to="/list"
                label="List Doctors"
                icon={<Users size={16} />}
                onClick={() => setOpen(false)}
              />
              <MobileItem
                to="/appointments"
                label="Appointments"
                icon={<Calendar size={16} />}
                onClick={() => setOpen(false)}
              />

              <MobileItem
                to="/service-dashboard"
                label="Service Dashboard"
                icon={<Grid size={16} />}
                onClick={() => setOpen(false)}
              />
              <MobileItem
                to="/add-service"
                label="Add Service"
                icon={<PlusSquare size={16} />}
                onClick={() => setOpen(false)}
              />
              <MobileItem
                to="/list-service"
                label="List Services"
                icon={<List size={16} />}
                onClick={() => setOpen(false)}
              />
              <MobileItem
                to="/service-appointments"
                label="Service Appointments"
                icon={<Calendar size={16} />}
                onClick={() => setOpen(false)}
              />
              <div className={s.mobileAuthContainer}>
                {isSignIn ? (
                  <button onclick={()=>{
                    handleSignOut();
                    setOpen(false);
                  }} className={s.mobileSignOutButton}>
                    Sign Out
                  </button>
                ) : (
                  <div className=" space-y-2">
                    <button onclick={()=>{
                      handleOpenSignIn();
                      setOpen(false);
                    }} className={s.mobileLoginButton + " " + s.cursorPointer}>
                      Login
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;

function CenterNavItem({ to, icon, label }) {
  return (
    <NavLink
      to={to}
      end
      className={({ isActive }) =>
        `nav-item ${isActive ? "active" : ""} ${s.centerNavItemBase} ${
          isActive ? s.centerNavItemActive : s.centerNavItemInactive
        }`
      }
    >
      <span>{icon}</span>
      <span className="font-medium">{label}</span>
    </NavLink>
  );
}

function MobileItem({to,icon,label,onClick}) {
  return (
    <NavLink to={to} onClick={onclick} className={({isActive}) =>
    `${s.mobileItemBase} ${
      isActive ? s.mobileItemActive : s.mobileItemInactive
    }`}>
       {icon}
       <span className="font-medium text-sm">{label}</span>
    </NavLink>
  )
}