import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import blackLogo from '../assets/logos/estrotech-black.png';
import { useContactEnquiry } from './ContactEnquiry';

const navigation = [
  { label: 'Resources', to: '/resources' },
  { label: 'Services', to: '/services' },
  { label: 'About Us', to: '/about' },
  { label: 'Careers', to: '/careers' },
];

const productGroups = [
  {
    label: 'Retail Tech',
    products: [
      { label: 'RobAd', to: '/products/robad' },
      { label: 'RobAd Lite', to: '/products/robad-lite' },
    ],
  },
  {
    label: 'Sanitation Tech',
    products: [
      { label: 'G Mamba', to: '/products/mamba' },
      { label: 'BoreVue', to: '/products/borevue' },
    ],
  },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [activeProductGroup, setActiveProductGroup] = useState(null);
  const [headerVisible, setHeaderVisible] = useState(true);
  const headerRef = useRef(null);
  const productsTriggerRef = useRef(null);
  const { pathname } = useLocation();
  const { openContact } = useContactEnquiry();
  const productsActive = pathname.startsWith('/products');

  const closeMenu = () => {
    setMenuOpen(false);
    setProductsOpen(false);
    setActiveProductGroup(null);
  };

  useEffect(() => {
    setMenuOpen(false);
    setProductsOpen(false);
    setActiveProductGroup(null);
    setHeaderVisible(true);
  }, [pathname]);

  useEffect(() => {
    let idleTimer = 0;
    const onScroll = () => {
      setHeaderVisible(true);
      window.clearTimeout(idleTimer);
      if (window.scrollY <= 24 || menuOpen || productsOpen) return;
      idleTimer = window.setTimeout(() => {
        const focusIsInHeader = headerRef.current?.contains(document.activeElement);
        if (!menuOpen && !productsOpen && !focusIsInHeader) setHeaderVisible(false);
      }, 1100);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.clearTimeout(idleTimer);
      window.removeEventListener('scroll', onScroll);
    };
  }, [menuOpen, productsOpen]);

  return (
    <header
      ref={headerRef}
      className={`site-header site-header--glass${!headerVisible ? ' is-hidden' : ''}`}
      onFocusCapture={() => setHeaderVisible(true)}
    >
      <div className="site-header__inner page-shell">
        <Link to="/" className="site-header__brand" aria-label="Estro Tech home" onClick={closeMenu}>
          <img src={blackLogo} alt="Estro Tech Robotics and Innovations" />
        </Link>

        <button
          className={`menu-toggle${menuOpen ? ' is-open' : ''}`}
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => {
            setMenuOpen((open) => !open);
            setProductsOpen(false);
            setActiveProductGroup(null);
          }}
        >
          <span />
          <span />
        </button>

        <nav
          id="primary-navigation"
          className={`site-nav${menuOpen ? ' is-open' : ''}`}
          aria-label="Primary navigation"
        >
          <div className="site-nav__links">
            <NavLink to="/" onClick={closeMenu} end>Home</NavLink>

            <div
              className={`site-nav__product-menu${productsOpen ? ' is-open' : ''}`}
              onMouseEnter={() => {
                if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) setProductsOpen(true);
              }}
              onMouseLeave={() => {
                setProductsOpen(false);
                setActiveProductGroup(null);
              }}
              onBlurCapture={(event) => {
                const nextTarget = event.relatedTarget;
                if (!(nextTarget instanceof Node) || !event.currentTarget.contains(nextTarget)) {
                  setProductsOpen(false);
                  setActiveProductGroup(null);
                }
              }}
              onKeyDownCapture={(event) => {
                if (event.key === 'Escape' && productsOpen) {
                  setProductsOpen(false);
                  setActiveProductGroup(null);
                  productsTriggerRef.current?.focus();
                }
              }}
            >
              <button
                ref={productsTriggerRef}
                type="button"
                className={`site-nav__product-trigger${productsActive ? ' active' : ''}`}
                aria-expanded={productsOpen}
                aria-controls="product-category-menu"
                onClick={() => {
                  const hasHoverPointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
                  setProductsOpen((open) => {
                    const shouldOpen = hasHoverPointer || !open;
                    if (!shouldOpen || !open) setActiveProductGroup(null);
                    return shouldOpen;
                  });
                }}
              >
                Products
                <svg aria-hidden="true" viewBox="0 0 12 8">
                  <path d="m1 1.5 5 5 5-5" />
                </svg>
              </button>

              <div
                id="product-category-menu"
                className="site-nav__product-dropdown"
                aria-label="Products"
                aria-hidden={!productsOpen}
              >
                {activeProductGroup === null ? (
                  <div className="site-nav__product-categories" aria-label="Choose a product category">
                    {productGroups.map((group, index) => (
                      <button
                        type="button"
                        className="site-nav__product-category"
                        tabIndex={productsOpen ? 0 : -1}
                        onClick={() => {
                          productsTriggerRef.current?.focus();
                          setActiveProductGroup(index);
                        }}
                        key={group.label}
                      >
                        <span>{group.label}</span>
                        <i aria-hidden="true">↗</i>
                      </button>
                    ))}
                  </div>
                ) : (
                  <section className="site-nav__product-group">
                    <button
                      type="button"
                      className="site-nav__product-back"
                      tabIndex={productsOpen ? 0 : -1}
                      onClick={() => {
                        productsTriggerRef.current?.focus();
                        setActiveProductGroup(null);
                      }}
                    >
                      <span aria-hidden="true">←</span>
                      All product categories
                    </button>
                    <h2>{productGroups[activeProductGroup].label}</h2>
                    {productGroups[activeProductGroup].products.map((product) => (
                      <Link
                        to={product.to}
                        tabIndex={productsOpen ? 0 : -1}
                        onClick={closeMenu}
                        key={product.to}
                      >
                        <span><b>{product.label}</b></span>
                        <i aria-hidden="true">↗</i>
                      </Link>
                    ))}
                  </section>
                )}
              </div>
            </div>

            {navigation.map((item) => (
              <NavLink to={item.to} onClick={closeMenu} key={item.label}>
                {item.label}
              </NavLink>
            ))}
          </div>

          <button
            className="nav-contact"
            type="button"
            onClick={() => {
              closeMenu();
              openContact();
            }}
          >
            <span>Contact</span>
            <svg aria-hidden="true" viewBox="0 0 20 20">
              <path d="M4 10h11m-5-5 5 5-5 5" />
            </svg>
          </button>
        </nav>
      </div>
    </header>
  );
}
