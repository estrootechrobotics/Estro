import { useState } from 'react';
import { Link } from 'react-router-dom';
import robadLogo from '../../Robad_black.png';
import robadLiteLogo from '../../robad lite logo.png';
import mambaLogo from '../../mamba logo.png';
import boreVueLogo from '../../BOREVUE.png';
import robadScene from '../assets/images/products/robad-main.webp';
import mambaScene from '../assets/images/products/mamba-second.webp';
import './SplitSectorHero.css';

const sectors = [
  {
    id: 'retail',
    number: '01',
    label: 'Retail technology',
    title: 'Retail Technology',
    description: 'We design intelligent robots and connected systems that help brands win at the shelf.',
    image: robadScene,
    imageAlt: 'Estro Tech Robotics, a robotics company in Kerala',
    imagePosition: '66% center',
    products: [
      { name: 'RobAd', logo: robadLogo, route: '/products/robad' },
      { name: 'RobAd Lite', logo: robadLiteLogo, route: '/products/robad-lite' },
    ],
    link: '/products/robad',
    linkText: 'Explore our products',
  },
  {
    id: 'sanitation',
    number: '02',
    label: 'Sanitation & infrastructure',
    title: 'Sanitation & Infrastructure',
    description: 'We design intelligent robots and connected systems that help cities manage what lies beneath their streets.',
    image: mambaScene,
    imageAlt: 'G Mamba pipeline inspection robot inside a sewer pipe',
    imagePosition: 'left center',
    products: [
      { name: 'G Mamba', logo: mambaLogo, route: '/products/mamba' },
      { name: 'BoreVue', logo: boreVueLogo, route: '/products/borevue' },
    ],
    link: '/products/mamba',
    linkText: 'Explore our products',
  },
];

function SectorPanel({ sector }) {
  return (
    <article className={`sector-panel sector-panel--${sector.id}`} data-sector={sector.id} aria-labelledby={`${sector.id}-sector-title`}>
      <img
        className="sector-panel__image"
        src={sector.image}
        alt={sector.imageAlt}
        fetchPriority={sector.id === 'retail' ? 'high' : 'auto'}
        decoding="async"
        style={{ objectPosition: sector.imagePosition }}
      />
      <div className="sector-panel__wash" aria-hidden="true" />
      <div className="sector-panel__content">
        <span className="sector-panel__eyebrow"><i aria-hidden="true" />{sector.number} / {sector.label}</span>
        <h2 id={`${sector.id}-sector-title`}>{sector.title}</h2>
        <p className="sector-panel__description">{sector.description}</p>
        <nav className="sector-panel__products" aria-label={`${sector.label} products`}>
          {sector.products.map((product) => (
            <Link className="sector-product" to={product.route} aria-label={`Explore ${product.name}`} key={product.name}>
              <img src={product.logo} alt={product.name} />
              <span aria-hidden="true">↗</span>
            </Link>
          ))}
        </nav>
        <Link className="sector-panel__link" to={sector.link}>
          {sector.linkText}<span aria-hidden="true">↗</span>
        </Link>
      </div>
    </article>
  );
}

export function SplitSectorHero() {
  const [activeSide, setActiveSide] = useState(null);

  function handlePointerMove(event) {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const position = (event.clientX - bounds.left) / bounds.width;
    if (position <= 0.14) {
      setActiveSide('retail');
    } else if (position >= 0.86) {
      setActiveSide('sanitation');
    } else {
      setActiveSide(null);
    }
  }

  return (
    <section
      className="sector-hero"
      data-active={activeSide ?? undefined}
      aria-label="Explore Estro Tech retail and sanitation robotics"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setActiveSide(null)}
      onFocusCapture={(event) => {
        const panel = event.target.closest('[data-sector]');
        setActiveSide(panel?.getAttribute('data-sector') ?? null);
      }}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setActiveSide(null);
      }}
    >
      <header className="sector-hero__heading">
        <h1>A robotics company in Kerala, <span>engineering for the real world</span></h1>
        <p>We design intelligent robots and connected systems that help brands win at the shelf and help cities manage what lies beneath their streets.</p>
      </header>
      {sectors.map((sector) => <SectorPanel sector={sector} key={sector.id} />)}
    </section>
  );
}
