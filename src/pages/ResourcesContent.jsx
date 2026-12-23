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
  { title: 'Blogs', detail: 'Our thinking on robotics, retail engagement and city infrastructure.', to: '/resources/blogs', number: '01' },
  { title: 'News', detail: 'Launches, milestones and recognition.', to: '/resources/news', number: '02' },
  { title: 'Case Studies', detail: 'How RobAd, BoreVue and G Mamba perform in real deployments.', to: '/resources/case-studies', number: '03' },
  { title: 'Press Releases', detail: 'Our official announcements for the media.', to: '/resources/press-releases', number: '04' },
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
    description: 'Why we believe light, sound and movement at the shelf can tell a product’s story better than another poster.',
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
    description: 'How product placement and point-of-sale planning work together, and where interactive shelf devices fit in.',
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
    description: 'Why a company that started on supermarket shelves is now building for drains and pipelines, and what we showed at Huddle Global 2026.',
    slug: 'from-retail-to-underground-infrastructure',
    image: industrialPipeline,
    imageAlt: 'Industrial pipeline representing Estro Tech’s underground infrastructure work',
    section: 'blogs',
    sourceLinks: [estroLinkedIn, huddleLaunchSource, huddleGlobalSource],
    body: [
      { heading: 'Two environments, one engineering approach', text: 'We began with RobAd, an in-store marketing robot built to draw attention to products in busy retail aisles. At Huddle Global 2026, we introduced G Mamba for pipeline inspection and BoreVue for smart manhole monitoring.' },
      { heading: 'Making hidden infrastructure easier to see', text: 'G Mamba is designed to travel inside underground pipelines and report what it sees. BoreVue is designed to monitor manhole conditions, including water levels and overflow risks. Each system addresses a different part of the underground network.' },
      { heading: 'Built in Kerala, shared at Huddle', text: 'At Huddle Global 2026, Water Resources and Housing Minister Adv. Mons Joseph formally launched G Mamba and BoreVue. Chief Minister Shri V.D. Satheesan officially unveiled the systems to visitors and inaugurated our exhibition stall.' },
    ],
  },
  {
    category: 'Founder journey',
    date: '2021–2023',
    title: 'From campus prototypes to working robots',
    description: 'How our co-founder Christo Kollannur went from early prototypes and UV disinfection robots on an engineering campus to building Estro Tech.',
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
    description: 'Our co-founder Rahul Vincent on what building Estro Tech has taught him, and his advice for students who want to start something of their own.',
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

const blogsNewestFirst = [blogs[2], blogs[4], blogs[0], blogs[1], blogs[3]];

const news = [
  {
    category: 'Product launch',
    date: '12 November 2026',
    title: 'We launched G Mamba and BoreVue at Huddle Global 2026',
    description: 'Water Resources and Housing Minister Adv. Mons Joseph formally launched our two systems for underground infrastructure.',
    slug: 'huddle-global-2026-showcase',
    section: 'news',
    image: productLaunchPhoto,
    imageAlt: 'G Mamba and BoreVue presented during their Huddle Global 2026 launch',
    sourceLinks: [estroLinkedIn, huddleLaunchSource, huddleGlobalSource],
    body: [
      { heading: 'Launched at Huddle Global', text: 'We launched BoreVue and G Mamba at Huddle Global 2026. Water Resources and Housing Minister Adv. Mons Joseph formally launched both systems for underground infrastructure.' },
      { heading: 'Guests and partners', text: 'We welcomed Mr. Venu Rajamony, IFS, and Tom Thomas, COO of Kerala Startup Mission, among other dignitaries. We also thank Anoop Ambika, Ashok Kurian Panjikaran (AKP), Vishaal B. Kadam and Varun Geethamony from Kerala Startup Mission; Genrobotics supporters Vimal Govind M.K., Arun George, Rashid Karimbanakkal, Nikhil N.P. and Jaleesh P.; and event coordinator Agil Ajith.' },
      { heading: 'Our underground systems', text: 'BoreVue monitors manholes, while G Mamba inspects underground pipelines.' },
      { heading: 'Built with our ecosystem', text: 'The event marked a new chapter alongside our established work in retail robotics with RobAd.' },
    ],
  },
  {
    category: 'Government engagement',
    date: '12 November 2026',
    title: 'The Chief Minister of Kerala unveils G Mamba and BoreVue at our stall',
    description: 'Chief Minister Shri V.D. Satheesan visited our stall at Huddle Global 2026, inaugurated it and unveiled both systems.',
    slug: 'kerala-chief-minister-unveils-products',
    section: 'news',
    image: vdUnveilPhoto,
    imageAlt: 'Kerala Chief Minister V.D. Satheesan unveiling BoreVue and G Mamba at our Huddle Global stall',
    sourceLinks: [huddleLaunchSource, huddleGlobalSource],
    body: [
      { heading: 'An unveiling at Huddle Global', text: 'Chief Minister Shri V.D. Satheesan visited our exhibition stall at Huddle Global 2026, inaugurated it and unveiled G Mamba and BoreVue.' },
      { heading: 'Guests and partners', text: 'We were joined by Shri P.K. Kunhalikutty, Minister for Industries and IT. We also thank the Kerala Startup Mission team—Anoop Ambika, Ashok Kurian Panjikaran (AKP), Vishaal B. Kadam, Varun Geethamony, Tom Thomas, Dr. Deepu Krishnan P.R. and Abhishek J. Prakash—alongside Genrobotics supporters Vimal Govind M.K., Arun George and Jaleesh P., and event coordinators Agil Ajith and Sanath Subin Raj.' },
      { heading: 'Systems for underground infrastructure', text: 'BoreVue monitors manholes and G Mamba inspects pipelines. Both products were developed to improve visibility into underground infrastructure.' },
      { heading: 'A separate launch milestone', text: 'Water Resources and Housing Minister Adv. Mons Joseph formally launched the products at the event.' },
    ],
  },
  {
    category: 'Company news',
    date: '5 June 2026',
    title: 'We raised a ₹1 crore seed round led by Genrobotics',
    description: 'The investment is going into our robotics, AIoT and infrastructure work.',
    slug: 'genrobotics-seed-round',
    section: 'news',
    image: seedMilestone,
    imageAlt: 'Estro Tech team marking a company milestone',
    sourceLinks: fundingSources,
    body: [
      { heading: 'A robotics-focused investment', text: 'We raised a ₹1 crore seed round led by Genrobotics on 5 June 2026. The funding supports our work in robotics, AIoT, automation and intelligent systems.' },
      { heading: 'Infrastructure technology', text: 'We are developing inspection robotics for underground utility networks and monitoring systems for sewer infrastructure.' },
      { heading: 'Retail work continues', text: 'We are continuing to scale RobAd while strengthening our research and development.' },
    ],
  },
  {
    category: 'Recognition',
    date: '2026',
    title: 'Our retail work wins recognition at SIRE 2026',
    description: 'We were recognised for retail innovation at the South India Retail Excellence Awards.',
    slug: 'sire-2026-retail-innovation-recognition',
    section: 'news',
    image: sireAward,
    imageAlt: 'Estro Tech team at a company event',
    sourceLinks: [estroLinkedIn],
    body: [
      { heading: 'Recognition for retail technology', text: 'We were recognised for Retail Innovation at the South India Retail Excellence Awards 2026 for our work on shopper engagement inside stores.' },
      { heading: 'A team milestone', text: 'We see this as recognition of our team and the trust of our clients, partners and supporters. RobAd helps brands communicate with shoppers at the shelf.' },
    ],
  },
  {
    category: 'Media feature',
    date: '11 May 2024',
    title: 'Channel IAM features RobAd',
    description: 'Channel IAM filmed a feature on RobAd and on how we use light, sound and motion to help products get noticed in stores.',
    slug: 'channeliam-retail-robotics-feature',
    section: 'news',
    image: robadRetail,
    imageAlt: 'RobAd in a supermarket aisle',
    sourceLinks: [{ label: 'Watch the Channel IAM feature on YouTube', url: 'https://www.youtube.com/watch?v=-WDAM6OwSso' }],
    body: [
      { heading: 'A look at RobAd', text: 'We joined Channel IAM for a feature on RobAd and how we use light, sound and motion to support product engagement in physical retail environments.' },
      { heading: 'Watch the feature', text: 'The original video is linked below.' },
    ],
  },
  {
    category: 'Founder story',
    date: '19 November 2021',
    title: 'Our early team helped build an oxygen concentrator',
    description: 'During the pandemic, we worked with students of Government Engineering College, Thrissur on an oxygen concentrator, a project covered by The New Indian Express.',
    slug: 'oxygen-concentrator-project-2021',
    section: 'news',
    image: founderTeam,
    imageAlt: 'Estro Tech team members together at an event',
    sourceLinks: [{ label: 'The New Indian Express report', url: 'https://www.newindianexpress.com/amp/story/good-news/2021/Nov/19/kerala-students-make-affordable-oxygen-concentrator-2385327.html' }],
    body: [
      { heading: 'A student-led engineering project', text: 'During the pandemic, we worked with students from Government Engineering College, Thrissur on an oxygen concentrator. We handed the prototype over to Government Medical College Hospital, Thrissur.' },
      { heading: 'Designed for local conditions', text: 'We wanted to build a device suited to Kerala’s climate and able to supply oxygen to multiple patients. The New Indian Express covered the project and quoted our co-founder Christo Kollannur.' },
      { heading: 'Read the coverage', text: 'Open the original article for more about the project.' },
    ],
  },
];

const newsInDocumentOrder = news;
const useCases = [
  {
    category: 'Retail case study',
    title: 'How RobAd lifted shelf sales for an FMCG brand',
    description: 'We are confirming the campaign details and measurement before publishing this case study.',
    slug: 'robad-in-store-engagement',
    image: robadRetail,
    imageAlt: 'Supermarket aisle representing the RobAd retail case study',
    section: 'case-studies',
    body: [
      { heading: 'The retail challenge', text: 'The case study looks at an FMCG product competing for attention in a store. The aim was to make the product more noticeable and invite shoppers to engage with it.' },
      { heading: 'The RobAd approach', text: 'We used RobAd to present a product message at the shelf as part of an in-store promotion.' },
      { heading: 'Campaign results', text: 'We are confirming the campaign details and measurement before publishing results.' },
    ],
  },
  {
    category: 'Application brief · Pipeline inspection',
    title: 'Pipeline inspection with G Mamba',
    description: 'How we use G Mamba to inspect sewer and stormwater lines from inside, and what a crew receives at the end of each survey: a full visual record with every defect mapped to its position.',
    slug: 'underground-utility-inspection',
    image: industrialPipeline,
    imageAlt: 'Industrial pipeline representing robotic pipeline inspection with G Mamba',
    section: 'case-studies',
    sourceLinks: [estroLinkedIn],
    body: [
      { heading: 'Inspecting inside a pipeline', text: 'We use G Mamba to inspect sewer and stormwater lines from inside. At the end of each survey, the crew receives a full visual record with every defect mapped to its position.' },
      { heading: 'Information for operators', text: 'The mapped findings give your engineers a record of pipe condition they can review and use when planning work.' },
      { heading: 'Scope of this application brief', text: 'This brief describes how we use G Mamba for inspection. It does not claim a named customer deployment or a measured project outcome.' },
    ],
  },
  {
    category: 'Application brief · Manhole monitoring',
    title: 'Manhole monitoring with BoreVue',
    description: 'How we help city teams keep watch on manholes across a drainage network and get early warning of overflow risk, especially in the monsoon.',
    slug: 'sewer-infrastructure-monitoring',
    image: wetCity,
    imageAlt: 'Urban drainage infrastructure representing BoreVue manhole monitoring',
    section: 'case-studies',
    sourceLinks: [estroLinkedIn],
    body: [
      { heading: 'Visibility below street level', text: 'We help municipal teams and infrastructure operators keep watch on manholes across a drainage network.' },
      { heading: 'Monitoring and alerts', text: 'BoreVue gives city teams live visibility underground and early warning of overflow risk, especially during the monsoon.' },
      { heading: 'Scope of this application brief', text: 'This brief describes product application. It does not claim a named customer deployment or a measured project outcome.' },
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
            Read {story.section === 'case-studies' ? (story.category.startsWith('Application brief') ? 'application brief' : 'case study') : story.section === 'blogs' ? 'blog' : 'news'} <span aria-hidden="true">↗</span>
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
        title={<>Ideas, updates<br /><span>and results from our team</span></>}
        copy="What we are learning, what we have launched and how our products perform on site."
      />
      <section className="inner-section page-shell resources-hub__categories">
        <div className="inner-section__heading reveal">
          <span className="eyebrow"><i /> EXPLORE / 04 CATEGORIES</span>
          <h2 className="section-heading">Knowledge for<br /><span>what comes next</span></h2>
        </div>
        <div className="resource-category-grid">
          {resourceCategories.map((item) => (
            <Link className="resource-category" to={item.to} key={item.to}>
              <span>{item.number} / RESOURCES</span>
              <h3>{item.title}</h3>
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
        stories={blogsNewestFirst}
        to="/resources/blogs"
      />
      <ResourceSection
        index="news"
        eyebrow="02 / NEWS"
        title="What’s happening."
        description="Product launches, company milestones and updates from our ecosystem."
        stories={newsInDocumentOrder}
        to="/resources/news"
      />
      <ResourceSection
        index="use-cases"
        eyebrow="03 / CASE STUDIES"
        title="Robotics in context."
        description="What happens when our products leave the workshop and go to work."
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
  const title = isCases ? 'Case Studies' : isBlog ? 'Blogs' : isNews ? 'News' : 'Press Releases';
  const stories = isBlog ? blogsNewestFirst : isNews ? newsInDocumentOrder : isCases ? useCases : [];
  const description = isBlog
    ? 'Notes from the people who design, build and deploy our products.'
    : isNews
      ? 'Our launches, milestones and moments worth sharing.'
      : isCases
        ? 'What happens when our products leave the workshop and go to work.'
        : 'Our official announcements. For media enquiries, write to contact@estrotech.in.';

  return (
    <main id="main-content" className="inner-page resources-hub resources-hub--category">
      <ResourceHero
        PageHero={PageHero}
        eyebrow={`ESTRO TECH / ${title.toUpperCase()}`}
        title={isCases ? 'Our case studies' : isBlog ? 'Blogs from our team' : isNews ? 'News from our team' : 'Press releases'}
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
  const story = [...blogsNewestFirst, ...newsInDocumentOrder, ...useCases].find((item) => item.section === section && item.slug === slug);

  if (!story) {
    return <ResourceCategory PageHero={PageHero} category="Blogs" />;
  }

  const sectionName = section === 'case-studies' ? 'CASE STUDIES' : section.toUpperCase();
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
            <Link to={`/resources/${section}`}>Back to {section === 'case-studies' ? 'case studies' : section}</Link>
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
