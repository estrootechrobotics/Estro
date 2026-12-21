import marketAisle from '../../Market Aisle.png';
import industrialPipeline from '../../Industrial Pipeline.png';
import wetCity from '../../Wet City.png';
import robadRetail from '../assets/images/products/robad-main.webp';
import robadLiteRetail from '../assets/images/products/robad-lite-retail-context.jpg';
import founderTeam from '../assets/images/gallery/estro-gallery-07.jpg';
import seedMilestone from '../assets/images/gallery/estro-gallery-02.jpg';
import sireAward from '../assets/images/gallery/estro-gallery-01.jpg';
import vdUnveilPhoto from '../../vd unveil.png';
import productLaunchPhoto from '../../product launch.png';
import { Link, useParams } from 'react-router-dom';
import './ResourcesContent.css';

const resourceCategories = [
  { title: 'Blogs', detail: 'Perspectives on robotics and in-store engagement.', to: '/resources/blogs', number: '01' },
  { title: 'News', detail: 'Our announcements and updates.', to: '/resources/news', number: '02' },
  { title: 'Case Studies', detail: 'Published outcomes and application areas.', to: '/resources/case-studies', number: '03' },
  { title: 'Press Releases', detail: 'Official announcements and media updates.', to: '/resources/press-releases', number: '04' },
];

const estroLinkedIn = {
  label: 'Estro Tech Robotics on LinkedIn',
  url: 'https://in.linkedin.com/company/estro-tech-robotics',
};
const huddleGlobalSource = {
  label: 'Huddle Global 2026 official event site',
  url: 'https://huddleglobal.co.in/',
};
const huddleLaunchSource = {
  label: 'Christo Kollannur’s Huddle Global launch and event update',
  url: 'https://in.linkedin.com/in/christo-kollannur-7a44a1135',
};
const fundingSources = [
  estroLinkedIn,
  {
    label: 'Vidya Academy funding coverage',
    url: 'https://news.vidyaacademy.ac.in/2026/06/11/vidya-alumnus-mr-rahul-vincent-leads-estro-tech-robotics-to-rs1-crore-seed-funding-milestone/',
  },
  {
    label: 'Genrobotics funding announcement',
    url: 'https://www.mdniche.com/media_room_detail/6559',
  },
];
const rahulProfileSource = {
  label: 'Vidya Academy founder profile and comments',
  url: 'https://news.vidyaacademy.ac.in/2026/06/11/vidya-alumnus-mr-rahul-vincent-leads-estro-tech-robotics-to-rs1-crore-seed-funding-milestone/',
};
const christoFounderSources = [
  {
    label: 'MSME-DI Thrissur Annual Report 2021–22 (page 72)',
    url: 'https://msmedithrissur.gov.in/assets/uploads/downloadfile/Annual-Report-of-MSME-DI-Thrissur-2021-22.pdf#page=72',
  },
  {
    label: 'St Mary’s College report on Christo Kollannur’s UV robot session (page 11)',
    url: 'https://stmaryscollegethrissur.edu.in/admin/uploads/dept_report/95/dept_report.pdf#page=11',
  },
  {
    label: 'The New Indian Express: oxygen concentrator project',
    url: 'https://www.newindianexpress.com/amp/story/good-news/2021/Nov/19/kerala-students-make-affordable-oxygen-concentrator-2385327.html',
  },
];

const blogs = [
  {
    category: 'Retail robotics',
    date: '17 January 2025',
    title: 'Future of Retail Marketing: Embracing In-Store Robots',
    description: 'A look at how light, sound and motion can bring product stories to life in physical retail spaces.',
    slug: 'future-of-retail-marketing',
    image: marketAisle,
    imageAlt: 'Retail aisle illustrating in-store product engagement',
    section: 'blogs',
    body: [
      { heading: 'Visibility at the point of choice', text: 'In a busy store, products compete for attention at the shelf. Our article considers how an in-store robot can use motion, lighting and sound to bring a product message into that environment.' },
      { heading: 'A physical retail interaction', text: 'RobAd is described as responding to shopper presence and presenting a message near the product. The intended experience is to make a promotion more noticeable while keeping it in the context of the aisle.' },
      { heading: 'From attention to learning', text: 'The article also discusses engagement data as a way for brands and retailers to review how a campaign performs and make more informed decisions about future activity.' },
    ],
  },
  {
    category: 'Retail strategy',
    date: '5 December 2024',
    title: 'How Can Planograms & POS Strategies Boost Your Retail Sales?',
    description: 'Explore the relationship between product placement, point-of-sale strategy and interactive retail engagement.',
    slug: 'planograms-and-pos-strategies',
    image: robadLiteRetail,
    imageAlt: 'RobAd Lite shown in a retail setting',
    section: 'blogs',
    body: [
      { heading: 'Make the shelf work harder', text: 'A planogram gives products a deliberate place in the store. Product height, grouping and placement can influence what shoppers notice as they move through an aisle.' },
      { heading: 'Bring point-of-sale displays to life', text: 'Our article explores pairing shelf planning with RobAd’s light, sound and motion to make a selected product more visible in a physical retail setting.' },
      { heading: 'Connect placement and engagement', text: 'When an interactive display is aligned with a product’s position and promotion, the experience can be easier for shoppers to notice and for retail teams to review.' },
    ],
  },
  {
    category: 'Company perspective',
    date: 'November 2026',
    title: 'From retail shelves to the infrastructure beneath them',
    description: 'At Huddle Global 2026, we introduced two systems for underground infrastructure alongside the retail technology that started our journey.',
    slug: 'from-retail-to-underground-infrastructure',
    image: industrialPipeline,
    imageAlt: 'Industrial pipeline representing Estro Tech’s underground infrastructure work',
    section: 'blogs',
    sourceLinks: [estroLinkedIn, huddleLaunchSource, huddleGlobalSource],
    body: [
      { heading: 'Two environments, one engineering approach', text: 'We began with RobAd, an in-store marketing robot built to draw attention to products in busy retail aisles. At Huddle Global 2026, we introduced G-Mamba for robotic pipeline inspection and BoreVue for smart manhole monitoring.' },
      { heading: 'Making hidden infrastructure easier to see', text: 'G-Mamba is designed to travel inside underground pipelines and report what it sees. BoreVue is designed to monitor manhole conditions, including water levels and overflow risks. Each system addresses a different part of the underground network.' },
      { heading: 'Built in Kerala, shared at Huddle', text: 'At Huddle Global 2026, Water Resources and Housing Minister Adv. Mons Joseph formally launched G-Mamba and BoreVue. Chief Minister Shri V.D. Satheesan officially unveiled the systems to visitors and inaugurated Estro Tech’s exhibition stall.' },
    ],
  },
  {
    category: 'Founder journey',
    date: '2021–2023',
    title: 'From campus prototypes to real-world robotics',
    description: 'Public profiles document Christo Kollannur’s early work on prototypes, UV disinfection robotics and building Estro Tech from an engineering campus.',
    slug: 'christo-kollannur-campus-prototypes',
    image: founderTeam,
    imageAlt: 'Estro Tech team members together at an event',
    section: 'blogs',
    sourceLinks: christoFounderSources,
    body: [
      { heading: 'The first prototypes', text: 'A 2021–22 profile from the MSME Development Institute, Thrissur, records that Christo Kollannur began developing medical-device and healthcare-robot prototypes through the Innovation and Entrepreneurship Development Centre at Government Engineering College, Thrissur.' },
      { heading: 'Learning by building', text: 'A later St Mary’s College report describes a session where Christo discussed the development of the UV disinfection robot, prototype work and the process of building a startup. The New Indian Express also reported on a pandemic-era oxygen concentrator developed by engineering students with Estro Tech.' },
      { heading: 'A practical engineering thread', text: 'Across these accounts, the recurring theme is practical problem solving: making prototypes, testing them in context and working toward products that address real needs.' },
    ],
  },
  {
    category: 'Founder perspective',
    date: '11 June 2026',
    title: 'Rahul Vincent’s advice to the next generation of builders',
    description: 'In a Vidya Academy profile, our co-founder reflects on Estro Tech’s journey and shares advice for students interested in entrepreneurship.',
    slug: 'rahul-vincent-founder-advice',
    image: seedMilestone,
    imageAlt: 'Estro Tech team marking a company milestone',
    section: 'blogs',
    sourceLinks: [rahulProfileSource],
    body: [
      { heading: 'A campus-to-company journey', text: 'Vidya Academy’s profile identifies Rahul Vincent as Estro Tech’s co-founder and CTO and connects the company’s ₹1 crore seed funding milestone with its growth in robotics, automation and AIoT.' },
      { heading: 'Create value by solving hard problems', text: 'In comments published with the profile, Rahul encourages aspiring founders to focus on creating value, learn from setbacks and stay committed to solving meaningful problems.' },
      { heading: 'Read the original profile', text: 'The linked source includes Rahul’s reflections and the academy’s account of Estro Tech’s development. Open it for the full profile and original wording.' },
    ],
  },
];

const news = [
  {
    category: 'Product launch',
    date: 'November 2026',
    title: 'G-Mamba and BoreVue introduced at Huddle Global 2026',
    description: 'Water Resources and Housing Minister Adv. Mons Joseph formally launched G-Mamba and BoreVue at Huddle Global 2026.',
    slug: 'huddle-global-2026-showcase',
    section: 'news',
    image: productLaunchPhoto,
    imageAlt: 'G-Mamba and BoreVue presented during their Huddle Global 2026 launch',
    sourceLinks: [estroLinkedIn, huddleLaunchSource, huddleGlobalSource],
    body: [
      { heading: 'Launched by Minister Mons Joseph', text: 'At Huddle Global 2026, Adv. Mons Joseph, Kerala’s Minister for Water Resources and Housing, formally launched G-Mamba and BoreVue. The event took place from 12 to 14 November at The Leela Raviz Kovalam.' },
      { heading: 'Dignitaries and supporters', text: 'Our launch post names Mr. Venu Rajamony, IFS, and Tom Thomas, COO of Kerala Startup Mission, among the dignitaries present. It also acknowledges Anoop Ambika, Ashok Kurian Panjikaran (AKP), Vishaal B. Kadam and Varun Geethamony from Kerala Startup Mission; Genrobotics supporters Vimal Govind M.K., Arun George, Rashid Karimbanakkal, Nikhil N.P. and Jaleesh P.; and event coordinator Agil Ajith.' },
      { heading: 'The team behind the launch', text: 'The post credits founders Christo Varghese, Rahul Vincent and Bonsto Wilson, together with Akhil Titus, Suad Badusha V.M., Ebin C.P., Fathih Sulaiman P.T., Edwin Davis Thaikkadan, Adhil Shanavas, Vighnesh Venu and Henan Varghese.' },
      { heading: 'Two infrastructure challenges', text: 'G-Mamba is our robotic pipeline-inspection system. BoreVue is our smart manhole-monitoring system, designed to provide real-time visibility into conditions such as water levels and overflow risks.' },
      { heading: 'Built with our ecosystem', text: 'Our launch announcement thanked Kerala Startup Mission and Genrobotics for their support. The event marked a new chapter alongside our established work in retail robotics with RobAd.' },
    ],
  },
  {
    category: 'Government engagement',
    date: 'November 2026',
    title: 'Kerala Chief Minister V.D. Satheesan unveils G-Mamba and BoreVue',
    description: 'Chief Minister Shri V.D. Satheesan unveiled the two Estro Tech systems during his visit to our exhibition stall at Huddle Global 2026.',
    slug: 'kerala-chief-minister-unveils-products',
    section: 'news',
    image: vdUnveilPhoto,
    imageAlt: 'Kerala Chief Minister V.D. Satheesan unveiling a product at Estro Tech’s Huddle Global stall',
    sourceLinks: [huddleLaunchSource, huddleGlobalSource],
    body: [
      { heading: 'An unveiling at Huddle Global', text: 'Kerala Chief Minister Shri V.D. Satheesan unveiled G-Mamba and BoreVue at Estro Tech’s exhibition stall during Huddle Global 2026. The Chief Minister also inaugurated the stall.' },
      { heading: 'Guests and partners', text: 'Our event update says the Chief Minister was joined by Shri P.K. Kunhalikutty, Minister for Industries and IT. It also thanks the Kerala Startup Mission team—Anoop Ambika, Ashok Kurian Panjikaran (AKP), Vishaal B. Kadam, Varun Geethamony, Tom Thomas, Dr. Deepu Krishnan P.R. and Abhishek J. Prakash—alongside Genrobotics supporters Vimal Govind M.K., Arun George and Jaleesh P., and event coordinators Agil Ajith and Sanath Subin Raj.' },
      { heading: 'Estro Tech team', text: 'The team named in the update includes founders Christo Varghese, Rahul Vincent and Bonsto Wilson, with Jackson Christopher, Akhil Titus, Suad Badusha V.M., Ebin C.P., Fathih Sulaiman P.T., Edwin Davis Thaikkadan, Adhil Shanavas and Vighnesh Venu.' },
      { heading: 'Systems for underground infrastructure', text: 'G-Mamba is our robotic pipeline-inspection system, while BoreVue is designed for smart manhole monitoring. Both products were developed to improve visibility into underground infrastructure.' },
      { heading: 'A separate milestone for our team', text: 'Water Resources and Housing Minister Adv. Mons Joseph formally launched the products at the event. The Chief Minister’s unveiling marked another important moment for our team and our work in Kerala.' },
    ],
  },
  {
    category: 'Company news',
    date: '5 June 2026',
    title: 'Genrobotics leads ₹1 crore seed round for Estro Tech Robotics',
    description: 'The investment supports our robotics, AIoT and infrastructure technology work.',
    slug: 'genrobotics-seed-round',
    section: 'news',
    image: seedMilestone,
    imageAlt: 'Estro Tech team marking a company milestone',
    sourceLinks: fundingSources,
    body: [
      { heading: 'A robotics-focused investment', text: 'Genrobotics led a ₹1 crore seed investment in Estro Tech Robotics, announced on 5 June 2026. The announcement describes the investment as support for our work in robotics, AIoT, automation and intelligent systems.' },
      { heading: 'Infrastructure technology', text: 'The funding announcement outlines work on inspection robotics for underground utility networks and AI-driven sewer monitoring. We have since introduced G-Mamba and BoreVue, which address pipeline inspection and manhole monitoring respectively.' },
      { heading: 'Retail work continues', text: 'The announcement also describes plans to continue scaling RobAd while strengthening research and development.' },
    ],
  },
  {
    category: 'Recognition',
    date: '2026',
    title: 'Estro Tech recognized for Retail Innovation at SIRE 2026',
    description: 'Our retail technology work received recognition at the South India Retail Excellence Awards.',
    slug: 'sire-2026-retail-innovation-recognition',
    section: 'news',
    image: sireAward,
    imageAlt: 'Estro Tech team at a company event',
    sourceLinks: [estroLinkedIn],
    body: [
      { heading: 'Recognition for retail technology', text: 'We shared that Estro Tech Robotics was recognized for Retail Innovation at the South India Retail Excellence Awards 2026. The recognition reflects our work on shopper engagement inside stores.' },
      { heading: 'A team milestone', text: 'We see this as recognition of the work of our team and the trust of our clients, partners and supporters. RobAd remains our in-store platform for helping brands communicate with shoppers at the shelf.' },
    ],
  },
  {
    category: 'Founder story',
    date: '19 November 2021',
    title: 'Estro Tech team collaborates on an oxygen concentrator',
    description: 'The New Indian Express reported on a pandemic-era oxygen concentrator developed by Government Engineering College, Thrissur students with Estro Tech Robotics.',
    slug: 'oxygen-concentrator-project-2021',
    section: 'news',
    image: founderTeam,
    imageAlt: 'Estro Tech team members together at an event',
    sourceLinks: [{ label: 'The New Indian Express report', url: 'https://www.newindianexpress.com/amp/story/good-news/2021/Nov/19/kerala-students-make-affordable-oxygen-concentrator-2385327.html' }],
    body: [
      { heading: 'A student-led engineering project', text: 'The New Indian Express reported that students from Government Engineering College, Thrissur developed an oxygen concentrator with Estro Tech Robotics during the COVID-19 pandemic. The prototype was handed over to Government Medical College Hospital, Thrissur.' },
      { heading: 'Designed for local conditions', text: 'The report describes the team’s aim to build a device suited to Kerala’s climate and to supply oxygen to multiple patients. It also quotes co-founder Christo Kollannur on the project’s design goals.' },
      { heading: 'Read the coverage', text: 'Open the original article for its reporting, project details and quotations from the team.' },
    ],
  },
  {
    category: 'Media feature',
    date: '11 May 2024',
    title: 'Channel IAM features Estro Tech’s retail robotics work',
    description: 'The Channel IAM video feature looks at RobAd and how robotics, light, sound and motion can support product engagement in stores.',
    slug: 'channeliam-retail-robotics-feature',
    section: 'news',
    image: robadRetail,
    imageAlt: 'RobAd in a supermarket aisle',
    sourceLinks: [{ label: 'Watch the Channel IAM feature on YouTube', url: 'https://www.youtube.com/watch?v=-WDAM6OwSso' }],
    body: [
      { heading: 'A look at RobAd', text: 'Channel IAM’s feature introduces RobAd as an in-store marketing system and discusses how it combines robotics with light, sound and motion in physical retail environments.' },
      { heading: 'Media coverage', text: 'This is a product-focused video feature, rather than a founder interview. The original video is linked below.' },
    ],
  },
];

const useCases = [
  {
    category: 'Published case study · Retail',
    title: 'In-store product engagement',
    description: 'Our published RobAd case study describes an Indian FMCG product at a deployed store and reports a 300% sales increase and 60% shopper engagement at the targeted location.',
    slug: 'robad-in-store-engagement',
    image: robadRetail,
    imageAlt: 'Supermarket aisle representing the RobAd retail case study',
    section: 'case-studies',
    results: ['300% sales increase', '60% shopper engagement'],
    body: [
      { heading: 'The retail challenge', text: 'The published case study describes an Indian FMCG product competing for attention in a deployed store. The focus was to make the product more noticeable and invite shoppers to engage with it.' },
      { heading: 'The RobAd approach', text: 'RobAd uses shopper detection together with light, sound and movement to present a product message at the shelf. The case study describes the system being used as part of an in-store promotion.' },
      { heading: 'Reported outcome', text: 'Our original case study reports a 300% sales increase and engagement from 60% of shoppers at the targeted location. These figures refer to the specific case described.' },
    ],
  },
  {
    category: 'Product application · Pipeline inspection',
    title: 'Pipeline inspection with G-Mamba',
    description: 'G-Mamba is designed to inspect underground pipelines and report visual and route information to the operator.',
    slug: 'underground-utility-inspection',
    image: industrialPipeline,
    imageAlt: 'Industrial pipeline representing robotic pipeline inspection with G-Mamba',
    section: 'case-studies',
    sourceLinks: [estroLinkedIn],
    body: [
      { heading: 'Inspecting inside a pipeline', text: 'G-Mamba is a robotic crawler designed to enter underground pipelines and give operators a view of their internal condition. Estro Tech describes the system for pipe diameters from 150 to 950 mm.' },
      { heading: 'Information for operators', text: 'Our product information describes live video, pipeline-route mapping, a digital pipe model and crack-location reporting. These functions help inspection teams review the pipe without relying only on external signs.' },
      { heading: 'Scope of this use case', text: 'This page describes the product’s stated application based on Estro Tech’s published information. It does not claim a named customer deployment or a measured project outcome.' },
    ],
  },
  {
    category: 'Product application · Manhole monitoring',
    title: 'Manhole monitoring with BoreVue',
    description: 'BoreVue is designed to give infrastructure teams real-time visibility into manhole water levels and overflow risks.',
    slug: 'sewer-infrastructure-monitoring',
    image: wetCity,
    imageAlt: 'Urban drainage infrastructure representing BoreVue manhole monitoring',
    section: 'case-studies',
    sourceLinks: [estroLinkedIn],
    body: [
      { heading: 'Visibility below street level', text: 'BoreVue is our smart manhole-monitoring system. Estro Tech describes it as a way for municipal teams and infrastructure operators to see changing conditions beneath the street.' },
      { heading: 'Monitoring and alerts', text: 'Our published product information lists real-time water-level monitoring, overflow detection and early alerts, with remote access through a cloud platform.' },
      { heading: 'Scope of this use case', text: 'This is a product application overview based on Estro Tech’s public description. It does not claim a named customer deployment or a measured project outcome.' },
    ],
  },
];

function ResourceHero({ PageHero, title, copy, eyebrow }) {
  return <PageHero eyebrow={eyebrow} title={title} copy={copy} />;
}

function StoryCard({ story, index = 0 }) {
  return (
    <article className={`resource-story-card reveal${story.visual ? ` resource-story-card--${story.visual}` : ''}`}>
      {story.image ? (
        <div className="resource-story-card__image">
          <img src={story.image} alt={story.imageAlt} loading="lazy" decoding="async" />
          <span>{String(index + 1).padStart(2, '0')}</span>
        </div>
      ) : (
        <div className="resource-story-card__visual" aria-hidden="true">
          <span>{story.visual === 'huddle' ? 'HUDDLE\nGLOBAL' : 'ESTRO\nTECH'}</span>
          <i>{story.date}</i>
        </div>
      )}
      <div className="resource-story-card__body">
        <div className="resource-story-card__meta"><span>{story.category}</span>{story.date && <time>{story.date}</time>}</div>
        <h3>{story.title}</h3>
        <p>{story.description}</p>
        {story.results && <div className="resource-story-card__results">{story.results.map((result) => <span key={result}>{result}</span>)}</div>}
        <div className="resource-story-card__actions">
          <Link to={`/resources/${story.section}/${story.slug}`}>
            Read {story.section === 'case-studies' ? 'use case' : story.section === 'blogs' ? 'blog' : 'news'} <span aria-hidden="true">↗</span>
          </Link>
          {story.sourceLinks?.[0] && (
            <a href={story.sourceLinks[0].url} target="_blank" rel="noreferrer" aria-label={`Open source: ${story.sourceLinks[0].label}`}>
              Source <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function ResourceSection({ eyebrow, title, description, stories, to, index }) {
  return (
    <section className="resource-content-section" aria-labelledby={`resource-section-${index}`}>
      <div className="resource-content-section__heading page-shell reveal">
        <div>
          <span className="eyebrow"><i />{eyebrow}</span>
          <h2 className="section-heading" id={`resource-section-${index}`}>{title}</h2>
        </div>
        <div className="resource-content-section__aside">
          <p>{description}</p>
          <Link to={to} aria-label={`Explore ${eyebrow}`}>Explore section <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
      <div className="resource-story-grid page-shell">
        {stories.map((story, storyIndex) => <StoryCard story={story} index={storyIndex} key={story.title} />)}
      </div>
    </section>
  );
}

export function ResourcesLanding({ PageHero }) {
  return (
    <main id="main-content" className="inner-page resources-hub">
      <ResourceHero
        PageHero={PageHero}
        eyebrow="ESTRO TECH / RESOURCES"
        title={<>Ideas, updates<br /><span>and applications.</span></>}
        copy="Explore our perspectives on retail robotics, company news and real-world applications of our systems."
      />
      <section className="inner-section page-shell resources-hub__categories">
        <div className="inner-section__heading reveal">
          <span className="eyebrow"><i /> EXPLORE / 04 CATEGORIES</span>
          <h2 className="section-heading">Knowledge for<br /><span>what comes next.</span></h2>
        </div>
        <div className="resource-category-grid">
          {resourceCategories.map((item) => (
            <Link className="resource-category" to={item.to} key={item.to}>
              <span>{item.number} / RESOURCES</span>
              <h3>{item.title === 'Case Studies' ? 'Use Cases' : item.title}</h3>
              <p>{item.detail}</p>
              <b aria-hidden="true">↗</b>
            </Link>
          ))}
        </div>
      </section>
      <ResourceSection
        index="blogs"
        eyebrow="01 / BLOGS"
        title="Ideas from the field."
        description="Perspectives on retail robotics, infrastructure systems and what we are building in Kerala."
        stories={blogs}
        to="/resources/blogs"
      />
      <ResourceSection
        index="news"
        eyebrow="02 / NEWS"
        title="What’s happening."
        description="Product launches, company milestones and updates from our ecosystem."
        stories={news}
        to="/resources/news"
      />
      <ResourceSection
        index="use-cases"
        eyebrow="03 / USE CASES"
        title="Robotics in context."
        description="A published retail case study and product application briefs for pipeline inspection and manhole monitoring."
        stories={useCases}
        to="/resources/case-studies"
      />
    </main>
  );
}

export function ResourceCategory({ PageHero, category }) {
  const normalized = category.toLowerCase();
  const isBlog = normalized === 'blogs';
  const isNews = normalized === 'news';
  const isCases = normalized === 'case studies' || normalized === 'use cases';
  const isPress = normalized === 'press releases';
  const title = isCases ? 'Use Cases' : isBlog ? 'Blogs' : isNews ? 'News' : 'Press Releases';
  const stories = isBlog ? blogs : isNews ? news : isCases ? useCases : [];
  const description = isBlog
    ? 'Our perspectives and ideas on robotics and retail engagement.'
    : isNews
      ? 'Our announcements, milestones and updates.'
      : isCases
        ? 'A published RobAd case study and application areas we have identified.'
        : 'Our official announcements and media updates.';

  return (
    <main id="main-content" className="inner-page resources-hub resources-hub--category">
      <ResourceHero
        PageHero={PageHero}
        eyebrow={`ESTRO TECH / ${title.toUpperCase()}`}
        title={<>{isCases ? 'Robotics in' : title + ' from'}<br /><span>{isCases ? 'real settings.' : 'our team.'}</span></>}
        copy={description}
      />
      <section className="resource-category-content page-shell">
        <div className="resource-category-content__heading reveal">
          <div>
            <span className="eyebrow"><i /> {isCases ? 'APPLICATIONS & CASE STUDIES' : `LATEST / ${title.toUpperCase()}`}</span>
            <h2 className="section-heading">{isCases ? <>Solutions in<br /><span>real-world context.</span></> : <>Latest {title.toLowerCase()}<br /><span>from our team.</span></>}</h2>
          </div>
          <Link to="/resources" className="resource-back-link">All resources <span aria-hidden="true">↗</span></Link>
        </div>
        {stories.length ? (
          <div className="resource-story-grid">
            {stories.map((story, index) => <StoryCard story={story} index={index} key={story.title} />)}
          </div>
        ) : (
          <div className="resource-press-note">
            <span className="resource-press-note__index">04</span>
            <div><h3>Press releases</h3><p>Our announcements are currently featured in the News section.</p></div>
            <Link to="/resources/news">View news <span aria-hidden="true">↗</span></Link>
          </div>
        )}
      </section>
    </main>
  );
}

export function ResourceDetailPage({ PageHero }) {
  const { section, slug } = useParams();
  const story = [...blogs, ...news, ...useCases].find((item) => item.section === section && item.slug === slug);

  if (!story) {
    return <ResourceCategory PageHero={PageHero} category="Blogs" />;
  }

  const sectionName = section === 'case-studies' ? 'USE CASES' : section.toUpperCase();
  return (
    <main id="main-content" className="inner-page resource-detail-page">
      <ResourceHero
        PageHero={PageHero}
        eyebrow={`ESTRO TECH / ${sectionName}`}
        title={<>{story.title}</>}
        copy={story.description}
      />
      <article className="resource-detail page-shell">
        <div className="resource-detail__hero-image">
          {story.image ? <img src={story.image} alt={story.imageAlt} /> : <div className={`resource-detail__visual resource-detail__visual--${story.visual}`} aria-hidden="true"><span>{story.visual === 'huddle' ? 'HUDDLE\nGLOBAL' : 'ESTRO\nTECH'}</span><i>{story.date}</i></div>}
        </div>
        <div className="resource-detail__layout">
          <aside className="resource-detail__metadata">
            <span>{story.category}</span>
            {story.date && <time>{story.date}</time>}
            <Link to={`/resources/${section}`}>Back to {section === 'case-studies' ? 'use cases' : section}</Link>
          </aside>
          <div className="resource-detail__body">
            <p className="resource-detail__intro">{story.description}</p>
            {story.body.map((paragraph) => (
              <section key={paragraph.heading}>
                <h2>{paragraph.heading}</h2>
                <p>{paragraph.text}</p>
              </section>
            ))}
            {story.results && <div className="resource-detail__results">{story.results.map((result) => <strong key={result}>{result}</strong>)}</div>}
            {story.sourceLinks?.length > 0 && (
              <div className="resource-detail__sources" aria-label="Source pages">
                <span>Source pages</span>
                {story.sourceLinks.map((source) => (
                  <a href={source.url} target="_blank" rel="noreferrer" key={source.url}>
                    {source.label}<b aria-hidden="true">↗</b>
                  </a>
                ))}
              </div>
            )}
            <Link className="resource-detail__all-link" to="/resources">Explore all resources <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </article>
    </main>
  );
}
