import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { Link } from 'react-router-dom';
import { ContactButton } from '../components/ContactButton';
import { useContactEnquiry } from '../components/ContactEnquiry';
import gallery01 from '../assets/images/gallery/estro-gallery-01.jpg';
import gallery02 from '../assets/images/gallery/estro-gallery-02.jpg';
import gallery03 from '../assets/images/gallery/estro-gallery-03.jpg';
import gallery04 from '../assets/images/gallery/estro-gallery-04.jpg';
import gallery05 from '../assets/images/gallery/estro-gallery-05.jpg';
import gallery06 from '../assets/images/gallery/estro-gallery-06.jpg';
import gallery07 from '../assets/images/gallery/estro-gallery-07.jpg';
import vdUnveilPhoto from '../../vd unveil.png';
import productLaunchPhoto from '../../product launch.png';
import './InnerPages.css';
import { ResourcesLanding, ResourceCategory, ResourceDetailPage } from './ResourcesContent';
export function ResourcesPage() {
    return _jsx(ResourcesLanding, { PageHero: PageHero });
}
export function ResourceCategoryPage({ category }) {
    return _jsx(ResourceCategory, { PageHero: PageHero, category: category });
}
export function ResourceArticlePage() {
    return _jsx(ResourceDetailPage, { PageHero: PageHero });
}
export function AboutPage() {
  const gallery = [
    { src: vdUnveilPhoto, alt: 'BoreVue and G Mamba launch at Huddle Global 2026', fit: 'contain' },
    { src: productLaunchPhoto, alt: 'BoreVue and G Mamba launch at Huddle Global 2026', fit: 'contain' },
    { src: gallery01, alt: 'Estro Tech engineering team at Infopark Thrissur' },
    { src: gallery02, alt: 'Estro Tech team members sharing a document at a meeting' },
    { src: gallery03, alt: 'Estro Tech colleagues gathered onstage at an event' },
    { src: gallery04, alt: 'Estro Tech team members presenting a plaque together' },
    { src: gallery05, alt: 'Estro Tech colleagues with a certificate at an event' },
    { src: gallery06, alt: 'Estro Tech team members gathered at a public event' },
    { src: gallery07, alt: 'Estro Tech colleagues holding a certificate together' },
  ];
  const galleryTrack = [...gallery, ...gallery];
  const faqs = [
    { question: 'Who is Estro Tech Robotics?', answer: 'Estro Tech Robotics is a technology company that designs and manufactures robots and connected systems. Our products are RobAd and RobAd Lite for retail, and BoreVue and G Mamba for drainage and pipeline networks.' },
    { question: 'Where is the company located?', answer: 'Our office and engineering team are at Infopark Thrissur in Koratty, Kerala. As a robotics company in India, we take on projects well beyond Kerala.' },
    { question: 'Is Estro Tech a recognised startup?', answer: 'Yes. We are a DPIIT-recognised startup and are supported by Kerala Startup Mission, Maker Village, Microsoft for Startups and AWS.' },
  ];
  return (
    <main id="main-content" className="inner-page">
      <PageHero eyebrow="ESTRO TECH / ABOUT US" title="About Estro Tech Robotics" copy="We are an engineering company that builds things to be used, not just shown." />
      <section className="about-story inner-section">
        <div className="page-shell about-story__grid">
          <div>
            <span className="eyebrow"><i /> OUR STORY</span>
            <h2 className="section-heading">Where it began</h2>
          </div>
          <div className="about-story__copy">
            <p>Estro Tech Robotics and Innovations Pvt Ltd is a robotics startup in Kerala, headquartered at Infopark Thrissur. We design and manufacture intelligent systems for modern retail and for public infrastructure, two areas where small failures quickly become everyday problems.</p>
            <p>Our first product was RobAd, a compact robot that helps a brand stand out on a crowded shelf. It is now running in more than 999 stores across 40+ cities. RobAd taught us a rule we still work by: a product earns its place only when it performs, day after day, in the place it was built for.</p>
            <p>That lesson pulled us toward harder problems, such as monsoon flooding and the slow, risky work of checking sewer lines by hand. BoreVue and G Mamba came out of that work. Today Estro Tech Robotics is a growing robotics company in India, with mechanical design, electronics, AI and IoT all handled by our own team.</p>
            <Link className="inline-link" to="/products/robad">Explore our products <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>
      <section className="about-huddle page-shell" aria-labelledby="about-huddle-title">
        <div className="about-huddle__images">
          <figure className="about-huddle__image-main"><img src={vdUnveilPhoto} alt="BoreVue and G Mamba launch at Huddle Global 2026" loading="lazy" decoding="async" /></figure>
          <figure className="about-huddle__image-detail"><img src={productLaunchPhoto} alt="G Mamba and BoreVue presented during their Huddle Global 2026 launch" loading="lazy" decoding="async" /></figure>
        </div>
        <div className="about-huddle__copy">
          <span className="eyebrow"><i /> HUDDLE GLOBAL 2026</span>
          <h2 className="section-heading" id="about-huddle-title">A new chapter for <span>underground infrastructure.</span></h2>
          <p>On 12 November 2026, at Huddle Global in Thiruvananthapuram, Water Resources and Housing Minister Adv. Mons Joseph formally launched BoreVue and G Mamba. Chief Minister Shri V.D. Satheesan inaugurated our stall and unveiled both systems. For our team, it marked the moment Estro Tech Robotics moved from the shop floor to the city’s underground.</p>
          <Link className="inline-link" to="/resources/news/huddle-global-2026-showcase">Read the launch story <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
      <section className="about-values section-pad page-shell">
        <article className="about-value">
          <span className="eyebrow"><i /> OUR MISSION</span>
          <h2 className="section-heading">Our mission</h2>
          <p>To build dependable robotics, AI and IoT systems that help brands reach shoppers and help cities act on problems before they become emergencies.</p>
        </article>
        <article className="about-value about-value--vision">
          <span className="eyebrow"><i /> OUR VISION</span>
          <h2 className="section-heading">Our vision</h2>
          <p>A future where intelligent technology quietly supports daily life: in the stores we visit, on the streets we use and in the networks beneath them.</p>
        </article>
      </section>
      <section className="about-story inner-section">
        <div className="page-shell about-story__grid">
          <div>
            <span className="eyebrow"><i /> OUR BASE</span>
            <h2 className="section-heading">Rooted at Infopark Thrissur</h2>
          </div>
          <div className="about-story__copy">
            <p>Working from Infopark Thrissur in Koratty puts us inside one of Kerala’s busiest technology parks, close to strong engineering talent and about an hour from Kochi, where many of our clients and partners are. For a robotics startup in Kerala, that mix matters. The support of Kerala Startup Mission and Maker Village helped us turn early prototypes into products that ship.</p>
          </div>
        </div>
      </section>
      <section className="about-gallery" aria-label="Estro Tech company gallery">
        <div className="page-shell about-gallery__heading">
          <span className="eyebrow"><i /> OUR PEOPLE / OUR WORK</span>
          <h2 className="section-heading">A closer look<br /><span>at our work</span></h2>
        </div>
        <div className="about-gallery__strip">
          {galleryTrack.map((image, index) => (
            <figure aria-hidden={index >= gallery.length} key={`${index}-${image.src}`}>
              <img className={image.fit === 'contain' ? 'about-gallery__image--contain' : undefined} src={image.src} alt={index >= gallery.length ? '' : image.alt} loading="lazy" decoding="async" />
              <figcaption>ESTRO TECH / {String((index % gallery.length) + 1).padStart(2, '0')}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section className="about-support page-shell">
        <div className="about-support__copy">
          <span className="eyebrow"><i /> RECOGNITION AND SUPPORT</span>
          <h2 className="section-heading">Recognition and support</h2>
          <p>Estro Tech Robotics is recognised by DPIIT and supported by Kerala Startup Mission, Maker Village, Microsoft for Startups and AWS. In June 2026 we raised a ₹1 crore seed round led by Genrobotics. Our retail work has been recognised by Lulu Digix Start-up, the South India Retail Excellence Awards (SIRE 2026) and the Retailers Association of India’s ReTech.</p>
        </div>
        <ContactButton>Talk with our team</ContactButton>
      </section>
      <section className="about-faq inner-section page-shell" aria-labelledby="about-faq-title">
        <span className="eyebrow"><i /> FREQUENTLY ASKED QUESTIONS</span>
        <h2 className="section-heading" id="about-faq-title">Frequently asked questions</h2>
        <div className="product-detail__faq-list">
          {faqs.map((faq) => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}
        </div>
      </section>
    </main>
  );
}

export function ServicesPage() {
  const capabilities = [
    ['Robotics and intelligent systems', 'Machines that move, handle and work reliably in tight, wet or crowded spaces.'],
    ['Embedded engineering', 'Custom circuit boards and firmware for hardware that has to run on its own in the field, often for months at a time.'],
    ['IoT and connectivity', 'Connected devices and dashboards that bring field data to the people who need it.'],
    ['AI systems and machine learning', 'Models that help your team find issues earlier and make better calls.'],
    ['Computer vision and edge intelligence', 'Visual analysis that keeps working where the network is patchy.'],
    ['Smart infrastructure', 'Monitoring for drainage, utilities and civic assets, shaped by what we learned building BoreVue.'],
  ];
  const steps = [
    ['Understand', 'We visit your site, study the problem first-hand and agree on clear measures of success.'],
    ['Engineer', 'Our team designs the hardware, the embedded engineering and the software together, so nothing is bolted on later.'],
    ['Integrate', 'We connect the new system to the tools, apps and workflows your team already relies on.'],
    ['Deploy', 'We install it, prove it under real operating conditions and stay with you for ongoing support.'],
  ];
  const faqs = [
    { question: 'Do you offer custom robotics and IoT solutions?', answer: 'Yes. Custom robotics and IoT solutions are a core part of our work. We take a project from concept and prototype through to installation and support.' },
    { question: 'Do you provide standalone embedded engineering services?', answer: 'We do. If you already have a product or prototype, our team can take on embedded engineering alone, including circuit design, firmware and testing.' },
    { question: 'Can you add AI systems to an existing setup?', answer: 'Often, yes. We first look at the data your current setup produces, then tell you honestly whether AI systems would add value and what it would take.' },
  ];
  return (
    <main id="main-content" className="inner-page services-page">
      <PageHero eyebrow="ESTRO TECH / SERVICES" className="inner-hero--services" title={<>Robotics and IoT solutions,<br />engineered end to end</>} copy="From the first sketch to a working system in the field, under one roof." />
      <section className="inner-section page-shell services-page__intro">
        <p>Some problems need a machine that does not exist yet. We design and deliver custom robotics and IoT solutions with a single in-house team that covers mechanical design, electronics, embedded engineering, AI systems and software. You deal with one group of people who understand the whole system, not a chain of vendors.</p>
      </section>
      <section className="inner-section page-shell services-page__capabilities" aria-labelledby="services-capabilities-title">
        <span className="eyebrow"><i /> OUR CAPABILITIES</span>
        <h2 className="section-heading" id="services-capabilities-title">What our team can build for you</h2>
        <div className="services-capability-grid">
          {capabilities.map(([title, copy], index) => <article key={title}><span>{String(index + 1).padStart(2, '0')}</span><h3>{title}</h3><p>{copy}</p></article>)}
        </div>
      </section>
      <section className="inner-section page-shell services-page__approach" aria-labelledby="services-approach-title">
        <span className="eyebrow"><i /> OUR APPROACH</span>
        <h2 className="section-heading" id="services-approach-title">How a project runs</h2>
        <div className="services-steps">
          {steps.map(([title, copy], index) => <article key={title}><span>{String(index + 1).padStart(2, '0')}</span><h3>{title}</h3><p>{copy}</p></article>)}
        </div>
      </section>
      <section className="inner-section page-shell services-page__industries">
        <span className="eyebrow"><i /> INDUSTRIES WE SERVE</span>
        <h2 className="section-heading">Industries we serve</h2>
        <p>We build robotics and IoT solutions for retail and FMCG brands, municipal corporations and smart city bodies, water and sewerage utilities, manufacturers and large institutional campuses. What they share is equipment that has to keep working long after the installation team has left.</p>
      </section>
      <section className="inner-section page-shell services-page__proof">
        <span className="eyebrow"><i /> PROVEN IN THE FIELD</span>
        <h2 className="section-heading">Proven in the field</h2>
        <p>Our own products are the clearest record of what this team delivers. RobAd runs in more than 999 stores, and BoreVue and G Mamba were launched at Huddle Global 2026. Each one went from idea to shipped product inside our workshop at Infopark Thrissur.</p>
      </section>
      <section className="inner-section page-shell services-page__start">
        <h2 className="section-heading">Start your project</h2>
        <p>Tell us what you are trying to solve. We will study it properly and recommend the most practical route, even if that turns out to be smaller than you expected.</p>
        <ContactButton>Start your project</ContactButton>
      </section>
      <section className="about-faq inner-section page-shell" aria-labelledby="services-faq-title">
        <span className="eyebrow"><i /> FREQUENTLY ASKED QUESTIONS</span>
        <h2 className="section-heading" id="services-faq-title">Frequently asked questions</h2>
        <div className="product-detail__faq-list">
          {faqs.map((faq) => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}
        </div>
      </section>
    </main>
  );
}export function CareersPage() {
    const { openContact } = useContactEnquiry();
    const skills = ['Robotics and embedded systems: Designing machines and the firmware that keeps them running in the field.', 'Artificial intelligence and sensing: Turning what our products record into decisions people can act on.', 'Mechanical and electrical systems: Building hardware that survives heat, rain, dust and busy aisles.', 'Software, IoT and connected devices: The dashboards and apps our clients use every day.'];
    return (_jsxs("main", { id: "main-content", className: "inner-page", children: [_jsx(PageHero, { eyebrow: "ESTRO TECH / CAREERS", title: _jsxs(_Fragment, { children: ["Help us build machines that do", _jsx("br", {}), _jsx("span", { children: "real work" })] }), copy: "Our products sit on shop shelves, inside manholes and deep in sewer lines. Building them takes people who enjoy hard problems and like seeing their work leave the lab. If that sounds like you, we would like to hear from you." }), _jsxs("section", { className: "inner-section page-shell careers-layout", children: [_jsxs("div", { children: [_jsxs("span", { className: "eyebrow", children: [_jsx("i", {}), " AREAS OF WORK"] }), _jsxs("h2", { className: "section-heading", children: ["Many disciplines, one curious team"] }), _jsx("p", { className: "inner-copy", children: "Every product we make brings several skills together around the same table." })] }), _jsx("ul", { className: "careers-skills", children: skills.map((skill, index) => _jsxs("li", { children: [_jsx("span", { children: String(index + 1).padStart(2, '0') }), skill, _jsx("b", { "aria-hidden": "true", children: "\u2197" })] }, skill)) })] }), _jsx("section", { className: "careers-openings", children: _jsxs("div", { className: "page-shell careers-openings__inner", children: [_jsxs("div", { children: [_jsxs("span", { className: "eyebrow", children: [_jsx("i", {}), " OPPORTUNITIES"] }), _jsxs("h2", { className: "section-heading", children: ["No openings right now"] }), _jsx("p", { children: "We are not hiring for a specific role at the moment, but we always read a good introduction. Send us a few lines about yourself, what you have built and the kind of work you want to do next." }), _jsxs("button", { className: "button button--primary", type: "button", onClick: () => openContact('Careers'), children: [_jsx("span", { children: "Introduce yourself" }), _jsx("span", { "aria-hidden": "true", children: "\u2197" })] })] }), _jsxs("div", { className: "careers-openings__graphic", "aria-hidden": "true", children: [_jsx("span", { children: "01" }), _jsx("i", {}), _jsx("span", { children: "02" }), _jsx("i", {}), _jsx("span", { children: "03" })] })] }) })] }));
}
export function ContactPage() {
  const faqs = [
    { question: 'Where is Estro Tech Robotics located?', answer: 'We are a robotics company in Thrissur, based at Infopark Thrissur in Koratty, Kerala.' },
    { question: 'How can I request a product demonstration?', answer: 'Use the enquiry form or the Estro Tech Robotics contact email above, and tell us which product you are interested in. We will set up a demo at our office or at your site.' },
    { question: 'Do you work with clients outside Kerala?', answer: 'Yes. RobAd already runs in more than 40 cities, and we take on projects across India.' },
  ];
  return (
    <main id="main-content" className="inner-page">
      <PageHero eyebrow="ESTRO TECH / CONTACT" title="Contact Estro Tech Robotics" copy="Tell us what you are working on, and we will take it from there." />
      <section className="inner-section page-shell contact-page-layout">
        <div className="contact-page-layout__intro">
          <span className="eyebrow"><i /> REACH ESTRO TECH</span>
          <h2 className="section-heading">Estro Tech Robotics contact details</h2>
          <p className="inner-copy">Planning a retail campaign, looking after a drainage network or exploring an idea that needs new hardware? Send us a few lines and we will put you in touch with the right person on our team.</p>
          <ContactButton>Open enquiry form</ContactButton>
        </div>
        <div className="contact-details">
          <div><span>COMPANY</span><strong>Estro Tech Robotics and Innovations Pvt Ltd</strong></div>
          <a href="mailto:contact@estrotech.in"><span>EMAIL</span><strong>contact@estrotech.in</strong><i aria-hidden="true">↗</i></a>
          <a href="tel:+917306153206"><span>PHONE</span><strong>+91 73061 53206</strong><i aria-hidden="true">↗</i></a>
          <div><span>OFFICE</span><strong>Infopark Thrissur, Koratty, Thrissur, Kerala, India</strong></div>
          <div><span>OFFICE HOURS</span><strong>Monday to Saturday</strong></div>
        </div>
      </section>
      <section className="about-faq inner-section page-shell" aria-labelledby="contact-faq-title">
        <span className="eyebrow"><i /> FREQUENTLY ASKED QUESTIONS</span>
        <h2 className="section-heading" id="contact-faq-title">Frequently asked questions</h2>
        <div className="product-detail__faq-list">
          {faqs.map((faq) => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}
        </div>
      </section>
    </main>
  );
}export function NotFoundPage() {
    return (_jsx("main", { id: "main-content", className: "inner-page not-found-page", children: _jsxs("section", { className: "not-found-scene page-shell", "aria-labelledby": "not-found-heading", children: [_jsxs("div", { className: "not-found-scene__copy", children: [_jsxs("span", { className: "eyebrow", children: [_jsx("i", {}), " ESTRO TECH / PAGE NOT FOUND"] }), _jsxs("p", { className: "not-found-scene__code", children: ["404 ", _jsx("span", { children: "/ ROUTE UNRESOLVED" })] }), _jsxs("h1", { id: "not-found-heading", children: ["This route", _jsx("br", {}), _jsx("span", { children: "went quiet." })] }), _jsx("p", { className: "not-found-scene__description", children: "We couldn't locate the page you requested. The address may have changed, or the page may no longer be available." }), _jsxs("div", { className: "not-found-scene__actions", children: [_jsxs(Link, { className: "button button--primary", to: "/", children: [_jsx("span", { children: "Back to home" }), _jsx("span", { "aria-hidden": "true", children: "\u2197" })] }), _jsxs(Link, { className: "button button--outline", to: "/products/retail-tech", children: [_jsx("span", { children: "Explore products" }), _jsx("span", { "aria-hidden": "true", children: "\u2197" })] })] })] }), _jsxs("div", { className: "not-found-scene__map", "aria-hidden": "true", children: [_jsxs("svg", { viewBox: "0 0 500 500", fill: "none", children: [_jsx("circle", { cx: "250", cy: "250", r: "196" }), _jsx("circle", { cx: "250", cy: "250", r: "145", strokeDasharray: "3 8" }), _jsx("circle", { cx: "250", cy: "250", r: "94" }), _jsx("path", { d: "M55 250h390M250 54v392M112 112l276 276m0-276L112 388" }), _jsx("path", { d: "m250 108 142 142-142 142-142-142 142-142Z" }), _jsx("path", { className: "not-found-scene__beam", d: "M250 250 389 160" }), _jsx("circle", { cx: "389", cy: "160", r: "7" }), _jsx("circle", { cx: "108", cy: "250", r: "5" }), _jsx("circle", { cx: "250", cy: "108", r: "5" }), _jsx("circle", { cx: "392", cy: "250", r: "5" }), _jsx("circle", { cx: "250", cy: "392", r: "5" })] }), _jsxs("div", { className: "not-found-scene__map-core", children: [_jsx("span", { children: "404" }), _jsx("i", {})] }), _jsx("span", { className: "not-found-scene__map-caption", children: "SIGNAL / NOT FOUND" })] }), _jsx("span", { className: "not-found-scene__serial", "aria-hidden": "true", children: "ESTRO TECH / SYSTEMS MAP / 01\u2014404" })] }) }));
}
function PageHero({ eyebrow, title, copy, className = '' }) {
    return _jsx("section", { className: `inner-hero ${className}`, children: _jsxs("div", { className: "page-shell inner-hero__inner", children: [_jsxs("span", { className: "eyebrow", children: [_jsx("i", {}), " ", eyebrow] }), _jsxs("div", { className: "inner-hero__content", children: [_jsx("h1", { className: "display-heading", children: title }), _jsx("p", { children: copy })] }), _jsx("span", { className: "inner-hero__mark", "aria-hidden": "true", children: "ESTRO TECH / ROBOTICS" })] }) });
}
