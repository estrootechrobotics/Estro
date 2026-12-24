import { Link } from 'react-router-dom';
import robadLogo from '../../Robad_black.png';
import robadLiteLogo from '../../robad lite logo.png';
import mambaLogo from '../../mamba logo.png';
import boreVueLogo from '../../BOREVUE.png';
import plantingDesktopImage from '../../Robot Tending a Young Sapling.png';
import plantingMobileImage from '../../Robot Planting a Sapling in Nature fro mobiles.png';
import './SplitSectorHero.css';

const sectors = [
  {
    id: 'sanitation',
    number: '01',
    label: 'Sanitation & infrastructure',
    title: 'Sanitation &\nInfrastructure',
    description: 'BoreVue monitors manholes, while G Mamba inspects pipelines, helping city engineers plan maintenance proactively.',
    products: [
      { name: 'G Mamba', logo: mambaLogo, route: '/products/mamba' },
      { name: 'BoreVue', logo: boreVueLogo, route: '/products/borevue' },
    ],
  },
  {
    id: 'retail',
    number: '02',
    label: 'Retail technology',
    title: <>Retail<br />Technology</>,
    description: 'RobAd and RobAd Lite help brands get noticed at the shelf, where the final buying decision is made.',
    products: [
      { name: 'RobAd', logo: robadLogo, route: '/products/robad' },
      { name: 'RobAd Lite', logo: robadLiteLogo, route: '/products/robad-lite' },
    ],
  },
];

function SectorPanel({ sector }) {
  return (
    <article className={`sector-panel sector-panel--${sector.id}`} data-sector={sector.id} aria-labelledby={`${sector.id}-sector-title`}>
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
      </div>
    </article>
  );
}

export function SplitSectorHero() {
  const heroImageBase = `${import.meta.env.BASE_URL}images/hero/`;

  return (
    <section
      className="sector-hero"
      aria-label="Estro Tech Robotics, building practical robots for retail and city infrastructure"
    >
      <section className="sector-hero__intro" aria-label="Estro Tech introduction">
        <picture className="sector-hero__planting" aria-hidden="true">
          <source media="(max-width: 700px)" srcSet={plantingMobileImage} />
          <img src={plantingDesktopImage} alt="" fetchPriority="high" decoding="async" />
        </picture>
        <header className="sector-hero__heading">
          <h1>
            <span className="sector-hero__heading-primary">A robotics company in Kerala,</span>
            <span className="sector-hero__heading-accent">engineering for the real world</span>
          </h1>
          <p>We design intelligent robots and connected systems that solve real problems for businesses, cities and the people who depend on them.</p>
        </header>
      </section>
      <section className="sector-hero__worlds" aria-label="Retail and sanitation technology products">
        <picture className="sector-hero__products-backdrop" aria-hidden="true">
          <source media="(max-width: 700px)" srcSet={`${heroImageBase}estro-products-mobile.png`} />
          <source
            srcSet={`${heroImageBase}estro-hero-1280.jpg 1280w, ${heroImageBase}estro-hero-1920.jpg 1920w, ${heroImageBase}estro-hero-2560.jpg 2560w`}
            sizes="100vw"
          />
          <img src={`${heroImageBase}estro-hero-1920.jpg`} alt="" loading="lazy" decoding="async" />
        </picture>
        <div className="sector-hero__panels">
          {sectors.map((sector) => <SectorPanel sector={sector} key={sector.id} />)}
        </div>
      </section>
    </section>
  );
}
