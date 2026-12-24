import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { Link, Navigate, useParams } from 'react-router-dom';
import robadLogo from '../../Robad_black.png';
import robadLiteLogo from '../../robad lite logo.png';
import boreVueLogo from '../../BOREVUE.png';
import boreVueWhiteLogo from '../../PRODUCT LOGOS/borevueWHITE1.png';
import mambaLogo from '../../mamba logo.png';
import robadLiteContext from '../assets/images/products/robad-lite-retail-context.jpg';
import robadMain from '../assets/images/products/robad-main.webp';
import robadSecond from '../assets/images/products/robad-second.webp';
import robadLiteMain from '../assets/images/products/robad-lite-main.webp';
import borevueMain from '../assets/images/products/borevue-main.webp';
import borevueSecond from '../assets/images/products/borevue-second.webp';
import mambaMain from '../assets/images/products/mamba-main.webp';
import mambaSecond from '../assets/images/products/mamba-second.webp';
import robadFeature from '../assets/images/products/robad-cutout.png';
import robadFeature480 from '../assets/images/responsive/robad-feature-480.png';
import robadFeature960 from '../assets/images/responsive/robad-feature-960.png';
import robadLiteFeature from '../assets/images/products/robad-lite-cutout.png';
import robadLiteFeature480 from '../assets/images/responsive/robad-lite-feature-480.png';
import robadLiteFeature960 from '../assets/images/responsive/robad-lite-feature-960.png';
import borevueFeature from '../assets/images/products/borevue-cutout.png';
import borevueFeature480 from '../assets/images/responsive/borevue-feature-480.png';
import borevueFeature960 from '../assets/images/responsive/borevue-feature-960.png';
import mambaFeature from '../assets/images/products/mamba-cutout.png';
import mambaFeature480 from '../assets/images/responsive/mamba-feature-480.png';
import mambaFeature960 from '../assets/images/responsive/mamba-feature-960.png';
import { ContactButton } from '../components/ContactButton';
import { ProductFeatureShowcase } from './ProductFeatureShowcase';
import './InnerPages.css';
function ApplicationIcon({ label }) {
    const name = [
        [/supermarket/i, 'cart'],
        [/hypermarket|convenience store/i, 'storefront'],
        [/product launch/i, 'launch'],
        [/festive|onam|diwali/i, 'celebration'],
        [/sampling/i, 'sample'],
        [/category activations/i, 'tag'],
        [/packaged food/i, 'package'],
        [/personal care/i, 'bottle'],
        [/pharmacy/i, 'health'],
        [/beverage/i, 'drink'],
        [/household/i, 'home'],
        [/chain-wide/i, 'connected'],
        [/municipal/i, 'civic'],
        [/smart city/i, 'smartCity'],
        [/water and sewerage|water supply/i, 'water'],
        [/large drainage|stormwater/i, 'drainage'],
        [/industrial/i, 'factory'],
        [/airport/i, 'airplane'],
        [/port/i, 'anchor'],
        [/institutional campus/i, 'campus'],
        [/pre-rehabilitation/i, 'inspect'],
        [/post-rehabilitation/i, 'verified'],
        [/sewer network|pipeline|inspection|maintenance/i, 'pipeline'],
        [/park|open space|residential|community/i, 'community'],
        [/infrastructure/i, 'infrastructure'],
    ].find(([pattern]) => pattern.test(label))?.[1] ?? 'transit';
    const shapes = {
        cart: _jsxs(_Fragment, { children: [_jsx("path", { d: "M5 8h5l3 19h21l5-14H11" }), _jsx("path", { d: "M15 18h20M18 34a2 2 0 1 0 0 .1M32 34a2 2 0 1 0 0 .1" })] }),
        storefront: _jsxs(_Fragment, { children: [_jsx("path", { d: "M7 20h34v22H7zM5 20l4-11h30l4 11" }), _jsx("path", { d: "M15 42V27h10v15m-15-22v-5m8 5v-5m8 5v-5m8 5v-5" })] }),
        package: _jsxs(_Fragment, { children: [_jsx("path", { d: "m24 5 18 9v20l-18 9-18-9V14z" }), _jsx("path", { d: "m6 14 18 10 18-10M24 24v19M15 10l18 10" })] }),
        shopping: _jsxs(_Fragment, { children: [_jsx("path", { d: "M8 18h32l-3 24H11zM16 18l8-12 8 12" }), _jsx("path", { d: "M17 26v9m14-9v9" })] }),
        people: _jsxs(_Fragment, { children: [_jsx("circle", { cx: "17", cy: "15", r: "6" }), _jsx("circle", { cx: "33", cy: "15", r: "6" }), _jsx("path", { d: "M5 40c0-8 5-13 12-13s12 5 12 13m-8 0c0-8 5-13 12-13s12 5 12 13" })] }),
        civic: _jsxs(_Fragment, { children: [_jsx("path", { d: "m5 18 19-12 19 12M8 20h32M10 20v19m9-19v19m10-19v19m9-19v19M6 42h36" }), _jsx("path", { d: "M22 11h4" })] }),
        water: _jsxs(_Fragment, { children: [_jsx("path", { d: "M24 5C19 13 11 21 11 29a13 13 0 0 0 26 0C37 21 29 13 24 5Z" }), _jsx("path", { d: "M17 31c1 4 4 6 8 6" })] }),
        smartCity: _jsxs(_Fragment, { children: [_jsx("path", { d: "M5 42V22l10-7v27m0 0V8h14v34m0 0V18h14v24M3 42h44" }), _jsx("path", { d: "M10 27h1m-1 6h1m9-18h4m-4 7h4m-4 7h4m-4 7h4m9-12h4m-4 7h4" }), _jsx("circle", { cx: "36", cy: "11", r: "4" })] }),
        store: _jsxs(_Fragment, { children: [_jsx("path", { d: "M7 20h34l-4-11H11L7 20Z" }), _jsx("path", { d: "M10 20v21h28V20M18 41V27h11v14M7 20h34" }), _jsx("path", { d: "M10 20v-4m7 4v-4m7 4v-4m7 4v-4m7 4v-4" })] }),
        health: _jsxs(_Fragment, { children: [_jsx("path", { d: "M24 5 40 11v12c0 10-6 16-16 20C14 39 8 33 8 23V11z" }), _jsx("path", { d: "M24 15v16m-8-8h16" })] }),
        city: _jsxs(_Fragment, { children: [_jsx("path", { d: "M7 41V19l12-7v29M19 41V7h13v34m0-23h9v23M4 41h40" }), _jsx("path", { d: "M12 25h2m-2 6h2m10-17h3m-3 7h3m-3 7h3m8 0h3m-3 6h3" })] }),
        infrastructure: _jsxs(_Fragment, { children: [_jsx("path", { d: "M6 12h12v24H6zM30 12h12v24H30zM18 19h12m-12 10h12" }), _jsx("path", { d: "M10 18h4m-4 6h4m-4 6h4m20-12h4m-4 6h4m-4 6h4" })] }),
        factory: _jsxs(_Fragment, { children: [_jsx("path", { d: "M5 41V20l13 8v-8l13 8V11h11v30z" }), _jsx("path", { d: "M33 17h4m-4 6h4M11 35h4m7 0h4m7 0h4" })] }),
        pipeline: _jsxs(_Fragment, { children: [_jsx("path", { d: "M7 14h9v20H7zm25 0h9v20h-9zM16 19h16m-16 10h16" }), _jsx("circle", { cx: "24", cy: "24", r: "5" })] }),
        community: _jsxs(_Fragment, { children: [_jsx("path", { d: "m5 21 12-10 12 10v20H5zm24 0 7-6 7 6v20h-7" }), _jsx("path", { d: "M13 41V28h8v13m11-10h3m-3 7h3" })] }),
        transit: _jsxs(_Fragment, { children: [_jsx("path", { d: "M9 38V20l6-9h18l6 9v18zM9 20h30M15 11l-2 9m20-9 2 9" }), _jsx("circle", { cx: "16", cy: "31", r: "3" }), _jsx("circle", { cx: "32", cy: "31", r: "3" })] }),
        launch: _jsxs(_Fragment, { children: [_jsx("path", { d: "M24 5c8 5 12 13 11 22l-11 9-11-9c-1-9 3-17 11-22Z" }), _jsx("circle", { cx: "24", cy: "19", r: "4" }), _jsx("path", { d: "m15 29-6 8 10-3m14-5 6 8-10-3M24 36v7" })] }),
        celebration: _jsxs(_Fragment, { children: [_jsx("path", { d: "M24 5v8m0 22v8M5 24h8m22 0h8M10 10l6 6m16 16 6 6m0-28-6 6m-16 16-6 6" }), _jsx("path", { d: "m24 16 3 5 6 3-6 3-3 5-3-5-6-3 6-3z" })] }),
        sample: _jsxs(_Fragment, { children: [_jsx("path", { d: "M14 8h20M18 8l2 31h8l2-31M20 22h12" }), _jsx("path", { d: "M17 14h14" })] }),
        tag: _jsxs(_Fragment, { children: [_jsx("path", { d: "M6 9v13l20 20 16-16L22 6H9a3 3 0 0 0-3 3Z" }), _jsx("circle", { cx: "15", cy: "15", r: "2.5" })] }),
        drink: _jsxs(_Fragment, { children: [_jsx("path", { d: "M10 14h28l-3 27H13zM13 20h22M18 9l-2-4m10 4V4m7 5 3-4" }), _jsx("path", { d: "M19 27v7m10-7v7" })] }),
        home: _jsxs(_Fragment, { children: [_jsx("path", { d: "m5 22 19-16 19 16M9 20v22h30V20M19 42V28h10v14" }), _jsx("path", { d: "M34 12V7h6v10" })] }),
        connected: _jsxs(_Fragment, { children: [_jsx("circle", { cx: "24", cy: "24", r: "5" }), _jsx("circle", { cx: "9", cy: "11", r: "4" }), _jsx("circle", { cx: "39", cy: "11", r: "4" }), _jsx("circle", { cx: "9", cy: "38", r: "4" }), _jsx("circle", { cx: "39", cy: "38", r: "4" }), _jsx("path", { d: "m13 14 7 7m8 0 7-7m-22 21 7-6m8 0 7 6" })] }),
        drainage: _jsxs(_Fragment, { children: [_jsx("path", { d: "M5 12h38v8H5zm0 16h38v8H5z" }), _jsx("path", { d: "M12 20v8m8-8v8m8-8v8m8-8v8" })] }),
        airplane: _jsxs(_Fragment, { children: [_jsx("path", { d: "m42 8-4-4-11 12-17-4-4 4 16 8-8 9-6-1-3 3 9 4 5 9 3-3-1-6 9-8 8 16 4-4-4-17z" })] }),
        anchor: _jsxs(_Fragment, { children: [_jsx("circle", { cx: "24", cy: "10", r: "5" }), _jsx("path", { d: "M24 15v27m-11-17H6c0 11 8 18 18 18s18-7 18-18h-7M17 22h14" })] }),
        campus: _jsxs(_Fragment, { children: [_jsx("path", { d: "m5 17 19-11 19 11M9 20v20m10-20v20m10-20v20m10-20v20M5 42h38M13 16h22" }), _jsx("path", { d: "M20 13h8" })] }),
        inspect: _jsxs(_Fragment, { children: [_jsx("circle", { cx: "21", cy: "21", r: "13" }), _jsx("path", { d: "m31 31 11 11M15 21h12m-6-6v12" })] }),
        verified: _jsxs(_Fragment, { children: [_jsx("path", { d: "M24 5 40 11v12c0 10-6 16-16 20C14 39 8 33 8 23V11z" }), _jsx("path", { d: "m16 24 6 6 11-12" })] }),
        bottle: _jsxs(_Fragment, { children: [_jsx("path", { d: "M19 5h10v7l4 4v23H15V16l4-4z" }), _jsx("path", { d: "M19 12h10M15 24h18m-12 7h6" })] }),
    };
    return _jsx("span", { className: "product-application-icon", "aria-hidden": "true", children: _jsx("svg", { viewBox: "0 0 48 48", fill: "none", stroke: "currentColor", strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round", children: shapes[name] }) });
}
const products = {
    robad: {
        name: 'RobAd', category: 'Retail Tech', logo: robadLogo,
        featureImage: robadFeature, featureImageSrcSet: `${robadFeature480} 480w, ${robadFeature960} 960w, ${robadFeature} 1800w`, featureImageAlt: 'RobAd highlighting a product with focused light',
        heroIntro: 'Win attention at the moment of purchase. In a crowded aisle, a product has only a few seconds to be noticed. RobAd is an in-store marketing robot designed for that moment. When a shopper approaches, it highlights your product with focused light, delivers a short audio message and gently moves the pack, drawing attention exactly where buying decisions are made.',
        contextImage: robadSecond, heroImage: robadMain, heroImageAlt: 'RobAd in-store marketing robot on a supermarket shelf', contextAlt: 'RobAd in-store promotion robot during an Onam campaign in a Kerala hypermarket', contextTitle: 'Where the decision is made',
        contextCopy: 'As a retail advertising robot, RobAd carries your brand’s message to the point of sale, delivering consistent engagement in every store without the cost of on-ground promoters.',
        statement: 'RobAd, the in-store marketing robot',
        description: 'Media campaigns build awareness, but the final choice happens at the shelf.',
        featureTitle: 'Key features',
        featureIntro: 'Six features work together so your product is seen, heard and remembered, and so your team knows how every store performed.',
        workflowTitle: 'How the in-store marketing robot works',
        applicationsTitle: 'Applications',
        applicationsCopy: 'RobAd is used across supermarkets and hypermarkets for product launches, festive promotions such as Onam and Diwali, sampling campaigns and category activations, wherever a brand needs to stand out on a competitive shelf.',
        features: [
            { title: 'Shopper detection', copy: 'Activates automatically as a customer approaches.', icon: 'people' },
            { title: 'Focused lighting', copy: 'Directs attention precisely to your product.', icon: 'light' },
            { title: 'Audio messaging', copy: 'Delivers your brand message in the shopper’s language.', icon: 'audio' },
            { title: 'Product motion', copy: 'Adds subtle movement that stands out on a static shelf.', icon: 'motion' },
            { title: 'Engagement analytics', copy: 'Measures shopper interactions store by store.', icon: 'analytics' },
            { title: 'Remote management', copy: 'Update campaigns and monitor every unit centrally.', icon: 'connectivity' },
        ],
        flow: [
            { title: 'Notice', copy: 'RobAd detects a shopper as they approach the shelf.' },
            { title: 'Engage', copy: 'It engages them at the shelf and records each interaction.' },
            { title: 'Measure', copy: 'At the end of a campaign, your team receives clear performance data for every location.' },
        ],
        applications: ['Supermarkets', 'Hypermarkets', 'Product launches', 'Festive promotions: Onam and Diwali', 'Sampling campaigns', 'Category activations'],
        detailsTitle: 'Proven results',
        detailsCopy: 'Deployed in 999+ stores, delivering more than 25 lakh shopper engagements across 40+ cities, and trusted by leading FMCG brands.',
        showDetails: true,
        testimonial: { quote: 'We came to know about the Attention seeker robot designed by Estro Tech and got great response from the customers as this device responded with a prerecorded voice message of our choice and light to grab the customers attention. This is a great solution to boost your sales in crowded Hyper Markets.', name: 'Mr. Rakesh Nair', role: 'Founder, Svojas Farms — Millets and more' },
        details: [{ label: 'Stores', value: '999+' }, { label: 'Shopper engagements', value: 'More than 25 lakh' }, { label: 'Cities', value: '40+' }],
        faqs: [
            { question: 'What is an in-store marketing robot?', answer: 'A shelf-mounted device that promotes the adjacent product using light, audio and movement, engaging shoppers at the point of sale.' },
            { question: 'How is RobAd different from digital screens?', answer: 'Screens are easily overlooked. RobAd responds to the shopper in front of it and physically animates the product, creating a far more noticeable interaction.' },
            { question: 'Can RobAd be used for limited campaigns?', answer: 'Yes. Brands typically deploy it as an in-store promotion robot for a defined period, across selected stores and cities.' },
        ],
        related: [{ name: 'RobAd Lite', route: '/products/robad-lite' }],
    },
    'robad-lite': {
        name: 'RobAd Lite', category: 'Retail Tech', logo: robadLiteLogo,
        featureImage: robadLiteFeature, featureImageSrcSet: `${robadLiteFeature480} 480w, ${robadLiteFeature960} 960w, ${robadLiteFeature} 1536w`, featureImageAlt: 'RobAd Lite shelf-level marketing device on a supermarket shelf edge',
        heroIntro: 'Consistent brand presence in every aisle. RobAd Lite is a compact shelf-level marketing device that gives your product a voice at the point of sale. Mounted directly on the shelf edge, it plays scheduled audio messages and responds to passing shoppers with motion-sensitive lighting.',
        contextImage: robadLiteContext, heroImage: robadLiteMain, heroImageAlt: 'RobAd Lite shelf-level marketing device on a supermarket shelf edge', contextAlt: 'RobAd Lite used for retail shelf promotion in a pharmacy aisle', contextTitle: 'Designed for scale',
        statement: 'RobAd Lite, the shelf-level marketing device',
        featureTitle: 'Key features',
        heroImageAlt: 'RobAd Lite shelf-level marketing device on a retail shelf',
        description: 'RobAd Lite is ideal for brands planning wide retail rollouts.',
        contextCopy: 'Focused on in-store audio advertising and lighting, it offers a lower cost per store, quick installation and dependable daily performance.',
        featureIntro: 'Everything a wide rollout needs: a clear message, light that draws the eye and hardware that is easy to live with, store after store.',
        workflowTitle: 'Simple to deploy',
        applicationsTitle: 'Ideal for retail shelf promotion',
        applicationsCopy: 'Well suited to packaged foods, personal care, beverages and household products across supermarkets, pharmacies and convenience stores. It is especially effective for chain-wide promotions that must run consistently across many outlets.',
        features: [
            { title: 'Scheduled messaging', copy: 'Plays brand audio at times tailored to each store.', icon: 'clock' },
            { title: 'Motion-sensitive lighting', copy: 'Brightens as shoppers approach.', icon: 'light' },
            { title: 'Flexible campaigns', copy: 'Update messages between campaigns without replacing hardware.', icon: 'campaign' },
            { title: 'Retail-ready design', copy: 'Slim, durable and suited to high-traffic aisles.', icon: 'shield' },
        ],
        flow: [
            { title: 'Configure', copy: 'Configure your message and schedule.' },
            { title: 'Install', copy: 'Mount the unit on the shelf.' },
            { title: 'Engage', copy: 'RobAd Lite begins engaging shoppers from the first day. Once installed, it runs with minimal attention from store staff.' },
        ],
        applications: ['Packaged foods', 'Personal care', 'Beverages', 'Household products', 'Supermarkets', 'Pharmacies', 'Convenience stores', 'Chain-wide promotions'],
        detailsTitle: 'What RobAd Lite offers',
        detailsCopy: '',
        details: [{ label: 'Scheduled messages', value: 'Your audio plays at the times that suit each store’s footfall.' }, { label: 'Light accent', value: 'A soft glow that sets your product apart from its neighbours.' }, { label: 'Flexible campaigns', value: 'New messages between campaigns, with no change of hardware.' }, { label: 'Retail-ready build', value: 'Slim and durable enough for busy, high-traffic aisles.' }],
        faqs: [
            { question: 'What is a shelf-level marketing device?', answer: 'A compact unit mounted on the shelf that promotes the adjacent product through audio and light.' },
            { question: 'How does RobAd Lite differ from RobAd?', answer: 'RobAd Lite focuses on audio and lighting for large-scale rollouts, while RobAd adds shopper detection and product motion.' },
            { question: 'Can the audio message be changed?', answer: 'Yes. Messages can be updated for every new campaign.' },
        ],
        related: [{ name: 'RobAd', route: '/products/robad' }, { name: 'BoreVue', route: '/products/borevue' }],
    },
    borevue: {
        name: 'BoreVue', category: 'Sanitation Tech', logo: boreVueWhiteLogo, featureLogo: boreVueLogo,
        featureImage: borevueFeature, featureImageSrcSet: `${borevueFeature480} 480w, ${borevueFeature960} 960w, ${borevueFeature} 1024w`, featureImageAlt: 'BoreVue smart manhole monitoring system on a city manhole',
        heroIntro: 'Real-time visibility beneath the city. Urban flooding often begins out of sight, with a blocked drain that goes unnoticed until water reaches the road. BoreVue is a smart manhole monitoring system designed to change that. Sensor units installed within manholes continuously track underground conditions and alert your team early, while there is still time to respond.',
        contextImage: borevueSecond, heroImage: borevueMain, heroImageAlt: 'BoreVue smart manhole monitoring system on a city manhole', contextAlt: 'BoreVue dashboard showing live manhole status across a city', contextTitle: 'From reactive to preventive',
        contextCopy: 'BoreVue brings continuous underground infrastructure monitoring to your operations, replacing complaint-driven responses with timely, data-led action.',
        statement: 'BoreVue, the smart manhole monitoring system',
        description: 'Underground drainage networks are difficult to inspect and easy to overlook.',
        featureTitle: 'Key features',
        featureIntro: 'BoreVue gives control rooms and field teams the same live picture of the network, so the right crew reaches the right manhole in time.',
        workflowTitle: 'How manhole monitoring IoT works',
        applicationsTitle: 'Who BoreVue serves',
        applicationsCopy: 'Municipal corporations, smart city missions, water and sewerage boards, and operators of large drainage networks, including industrial parks, airports, ports and institutional campuses.',
        features: [
            { title: 'Continuous monitoring', copy: 'Live readings from every manhole in the network.', icon: 'water' },
            { title: 'Instant alerts', copy: 'Notifications the moment conditions cross defined thresholds.', icon: 'alert' },
            { title: 'Unified dashboard', copy: 'Web and mobile access for control rooms and field teams.', icon: 'dashboard' },
            { title: 'Rugged hardware', copy: 'Engineered for wet, harsh and enclosed environments.', icon: 'shield' },
        ],
        flow: [
            { title: 'Sense', copy: 'Each BoreVue unit captures readings inside the manhole.' },
            { title: 'Connect', copy: 'Readings are transmitted over IoT to a central dashboard.' },
            { title: 'Review', copy: 'When an alert is raised, your team knows exactly which location needs attention.' },
        ],
        applications: ['Municipal corporations', 'Smart city missions', 'Water and sewerage boards', 'Large drainage networks', 'Industrial parks', 'Airports', 'Ports', 'Institutional campuses'],
        detailsTitle: 'What BoreVue gives your team',
        detailsCopy: '',
        details: [{ label: 'Round-the-clock watch', value: 'Live status from every manhole you choose to monitor.' }, { label: 'Early alerts', value: 'A notification the moment conditions cross the limits you set.' }, { label: 'One dashboard', value: 'Web and mobile access for the control room and the field crew.' }, { label: 'Rugged build', value: 'Made for wet, enclosed and harsh conditions below the street.' }],
        faqs: [
            { question: 'What is a smart manhole monitoring system?', answer: 'A network of sensor units installed in manholes that reports underground conditions and alerts operators in real time.' },
            { question: 'Who uses BoreVue?', answer: 'Municipal bodies, utilities, smart city projects and large campuses that manage drainage or sewer networks.' },
            { question: 'How does BoreVue help during the monsoon?', answer: 'Early alerts give crews time to clear blockages before drains overflow onto roads.' },
        ],
        related: [{ name: 'G Mamba', route: '/products/mamba' }],
    },
    mamba: {
        name: 'G Mamba', category: 'Sanitation Tech', logo: mambaLogo,
        featureImage: mambaFeature, featureImageSrcSet: `${mambaFeature480} 480w, ${mambaFeature960} 960w, ${mambaFeature} 1536w`, featureImageAlt: 'G Mamba pipeline inspection robot inside a sewer pipe',
        heroIntro: 'Precise inspection, without putting people at risk. Manual sewer inspection is slow, costly and hazardous. G Mamba is an AI-powered pipeline inspection robot that travels inside the pipe in place of a worker. It captures a complete 360° view of the pipe wall and maps every defect to its exact location, giving engineers the evidence they need to plan repairs without excavation.',
        contextImage: mambaSecond, heroImage: mambaMain, heroImageAlt: 'G Mamba pipeline inspection robot inside a sewer pipe', contextAlt: 'G Mamba being deployed through a manhole', contextTitle: 'Safer inspections, better data',
        contextCopy: 'The result is clearer footage than a manual check and a permanent record for future reference.',
        statement: 'G Mamba, the AI-powered pipeline inspection robot',
        description: 'Deployed as a sewer inspection robot, G Mamba keeps crews safely at the surface while it performs the inspection below.',
        featureTitle: 'Key features',
        featureIntro: 'Every inspection gives your engineers a complete, location-based record of the pipe, ready to support repair planning.',
        workflowTitle: 'How the pipe inspection robot works',
        applicationsTitle: 'Applications',
        applicationsCopy: 'Municipal sewer and stormwater networks, water supply lines, industrial pipelines, and pre- and post-rehabilitation assessments.',
        features: [
            { title: '360° visual inspection', copy: 'Full coverage of the pipe’s interior surface.', icon: 'camera' },
            { title: 'Laser profiling', copy: 'Detects deformation, cracks and changes in pipe geometry.', icon: 'laser' },
            { title: 'Mapped findings', copy: 'Every defect tagged to its precise position.', icon: 'map' },
            { title: 'Adaptive mobility', copy: 'Designed for wet and uneven pipe conditions.', icon: 'wheel' },
        ],
        flow: [
            { title: 'Prepare', copy: 'The crew deploys G Mamba through a manhole.' },
            { title: 'Inspect', copy: 'The robot travels the length of the line, recording as it moves.' },
            { title: 'Review', copy: 'Engineers then review the mapped findings and prioritise repairs.' },
        ],
        applications: ['Municipal sewer networks', 'Stormwater networks', 'Water supply lines', 'Industrial pipelines', 'Pre-rehabilitation assessments', 'Post-rehabilitation assessments'],
        detailsTitle: 'What G Mamba delivers',
        detailsCopy: '',
        details: [{ label: '360° visual inspection', value: 'Full coverage of the inside of the pipe.' }, { label: 'Mapped findings', value: 'Every defect tagged to its position along the line.' }, { label: 'Built for tough pipes', value: 'Designed to keep moving in wet and uneven conditions.' }, { label: 'Reports engineers can use', value: 'Clear findings to plan, budget and schedule repairs.' }],
        faqs: [
            { question: 'What is a pipeline inspection robot?', answer: 'A remotely operated robot that travels inside pipes to record and assess their internal condition.' },
            { question: 'Can G Mamba inspect sewer lines?', answer: 'Yes. It is designed specifically for sewer and drainage networks, eliminating the need for manual entry.' },
            { question: 'Does G Mamba work with BoreVue?', answer: 'Yes. BoreVue identifies where a problem exists in the network, and G Mamba inspects that section in detail.' },
        ],
        related: [{ name: 'BoreVue', route: '/products/borevue' }],
    },
};
export function ProductDetailPage() {
    const { slug = '' } = useParams();
    const product = products[slug];
    if (slug === 'rob-ad')
        return _jsx(Navigate, { to: "/products/robad", replace: true });
    if (slug === 'rob-ad-lite')
        return _jsx(Navigate, { to: "/products/robad-lite", replace: true });
    if (!product)
        return _jsx(Navigate, { to: "/404", replace: true });
    return (_jsxs("main", { id: "main-content", className: `inner-page product-detail product-detail--${slug}`, children: [_jsxs("section", { className: "inner-hero product-detail__hero", children: [_jsxs("picture", { className: "product-detail__hero-backdrop", children: [_jsx("img", { src: product.heroImage, alt: product.heroImageAlt, fetchPriority: "high", decoding: "async" })] }), _jsxs("div", { className: "page-shell product-detail__hero-stage", children: [_jsxs("div", { className: "product-detail__hero-copy", children: [_jsxs("div", { className: "product-detail__hero-brand", children: [_jsx("img", { src: product.logo, alt: `${product.name} logo` }), _jsx("span", { children: product.category })] }), _jsx("h1", { className: "product-detail__hero-title", children: product.statement }), _jsx("p", { children: product.heroIntro }), _jsxs("div", { className: "product-detail__hero-actions", children: [_jsxs(ContactButton, { interest: product.name, children: ["Talk to our team ", _jsx("span", { "aria-hidden": "true", children: "\u2197" })] })] })] }), _jsxs("span", { className: "product-detail__hero-category", children: ["ESTRO TECH / ", product.category.toUpperCase()] })] })] }), _jsxs("section", { className: `product-detail__context product-detail__context--${slug}`, "aria-labelledby": "product-context-heading", children: [_jsxs("figure", { className: "product-detail__context-visual", children: [_jsx("img", { src: product.contextImage, alt: product.contextAlt, loading: "lazy" }), _jsxs("figcaption", { children: ["ESTRO TECH / ", product.category.toUpperCase()] })] }), _jsx("div", { className: "product-detail__context-copy", children: _jsxs("div", { className: "product-detail__context-copy-inner", children: [_jsxs("span", { className: "eyebrow", children: [_jsx("i", {}), " WHY ", product.name.toUpperCase()] }), _jsx("h2", { className: "section-heading", id: "product-context-heading", children: product.contextTitle }), _jsx("p", { children: product.description }), _jsx("p", { children: product.contextCopy })] }) })] }), _jsx(ProductFeatureShowcase, { product }), _jsxs("section", { className: "product-workflow page-shell section-pad", children: [_jsxs("div", { className: "product-workflow__heading", children: [_jsxs("span", { className: "eyebrow", children: [_jsx("i", {}), " HOW ", product.name.toUpperCase(), " WORKS"] }), _jsxs("h2", { className: "section-heading", children: product.workflowTitle })] }), _jsx("div", { className: "product-workflow__steps", children: product.flow.map((step, index) => _jsxs("article", { children: [_jsx("span", { children: String(index + 1).padStart(2, '0') }), _jsx("i", { "aria-hidden": "true" }), _jsx("h3", { children: step.title }), _jsx("p", { children: step.copy })] }, step.title)) })] }), _jsx("section", { className: "product-detail__applications", "aria-labelledby": "product-applications-heading", children: _jsxs("div", { className: "page-shell", children: [_jsxs("header", { className: "product-applications__heading", children: [_jsxs("span", { className: "eyebrow", children: [_jsx("i", {}), " APPLICATIONS"] }), _jsxs("h2", { className: "section-heading", id: "product-applications-heading", children: product.applicationsTitle }), _jsxs("p", { children: product.applicationsCopy })] }), _jsx("ul", { children: product.applications.map((application) => _jsxs("li", { children: [_jsx(ApplicationIcon, { label: application }), _jsx("span", { children: application })] }, application)) })] }) }), product.showDetails && _jsxs("section", { className: "product-specs page-shell section-pad", children: [_jsxs("div", { className: "product-specs__heading", children: [_jsxs("span", { className: "eyebrow", children: [_jsx("i", {}), " ", product.detailsTitle.toUpperCase()] }), _jsxs("h2", { className: "section-heading", children: product.detailsTitle }), _jsx("p", { children: product.detailsCopy })] }), _jsx("dl", { children: product.details.map((detail) => _jsxs("div", { children: [_jsx("dt", { children: detail.label }), _jsx("dd", { children: detail.value })] }, detail.label)) })] }), product.testimonial && _jsxs("section", { className: "product-testimonial page-shell", children: [_jsxs("blockquote", { children: [_jsx("p", { children: product.testimonial.quote }), _jsxs("footer", { children: [_jsx("strong", { children: product.testimonial.name }), _jsx("span", { children: product.testimonial.role })] })] })] }), _jsxs("section", { className: "product-detail__faqs page-shell section-pad", "aria-labelledby": "product-faq-heading", children: [_jsxs("div", { className: "product-detail__faq-intro", children: [_jsxs("span", { className: "eyebrow", children: [_jsx("i", {}), " FREQUENTLY ASKED QUESTIONS"] }), _jsxs("h2", { className: "section-heading", id: "product-faq-heading", children: ["Questions about", _jsx("br", {}), _jsxs("span", { children: [product.name, "."] })] }), _jsx(ContactButton, { interest: product.name, children: "Ask our team" })] }), _jsx("div", { className: "product-detail__faq-list", children: product.faqs.map((faq, index) => _jsxs("details", { open: index === 0, children: [_jsx("summary", { children: faq.question }), _jsx("p", { children: faq.answer })] }, faq.question)) })] })] }));
}
