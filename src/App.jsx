import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import { ContactEnquiryProvider } from './components/ContactEnquiry';
import { HomePage } from './pages/HomePage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { AboutPage, CareersPage, ContactPage, NotFoundPage, ResourcesPage, ResourceCategoryPage, ResourceArticlePage, ServicesPage } from './pages/CompanyPages';
function MotionObserver() {
    const { pathname } = useLocation();
    useEffect(() => {
        document.body.classList.add('has-motion');
        const nodes = Array.from(document.querySelectorAll('.reveal, main section'));
        nodes.forEach((node) => {
            if (node.matches('main section'))
                node.classList.add('scroll-reveal');
        });
        if (!('IntersectionObserver' in window)) {
            nodes.forEach((node) => node.classList.add('is-visible'));
            return;
        }
        const observer = new IntersectionObserver((entries, currentObserver) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    currentObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });
        nodes.forEach((node) => observer.observe(node));
        return () => observer.disconnect();
    }, [pathname]);
    return null;
}
function RouteMetadata() {
    const location = useLocation();
    useEffect(() => {
        const isHome = location.pathname === '/';
        const pageName = location.pathname.split('/').filter(Boolean).at(-1)?.replaceAll('-', ' ')
            .split(' ').map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
        const titles = {
            '/products/robad': 'RobAd: In-Store Marketing Robot for Retail Brands | Estro', '/products/rob-ad': 'RobAd: In-Store Marketing Robot for Retail Brands | Estro',
            '/products/robad-lite': 'RobAd Lite: Shelf-Level Marketing Device for Retail | Estro', '/products/rob-ad-lite': 'RobAd Lite: Shelf-Level Marketing Device for Retail | Estro',
            '/products/borevue': 'BoreVue: Smart Manhole Monitoring System | Estro Tech',
            '/products/mamba': 'G Mamba: Pipeline Inspection Robot for Sewers | Estro Tech',
            '/about': 'About Estro Tech Robotics | Robotics Startup in Kerala',
            '/services': 'Robotics and IoT Solutions, Embedded and AI Systems | Estro',
            '/careers': 'Careers in Robotics, AI and IoT | Estro Tech, Thrissur',
            '/contact': 'Estro Tech Robotics Contact | Robotics Company in Thrissur',
            '/resources': 'Resources: Blogs, News and Case Studies | Estro Tech',
            '/resources/blogs': 'Blogs on Retail Robotics and Smart Infrastructure | Estro Tech',
            '/resources/news': 'News and Milestones | Estro Tech Robotics',
            '/resources/case-studies': 'Case Studies: RobAd, BoreVue and G Mamba | Estro Tech',
            '/resources/press-releases': 'Press Releases | Estro Tech Robotics',
            '/404': 'Page Not Found | Estro Tech',
        };
        const knownRoutes = new Set([
            '/products/robad', '/products/rob-ad', '/products/robad-lite', '/products/rob-ad-lite',
            '/products/borevue', '/products/mamba', '/resources', '/resources/blogs', '/resources/news', '/resources/case-studies', '/resources/press-releases',
            '/about', '/services', '/careers', '/contact', '/404',
        ]);
        document.title = isHome ? 'Estro Tech: Robotics Company in Kerala, AI and IoT Solutions' : (titles[location.pathname] ?? `${knownRoutes.has(location.pathname) ? pageName : 'Page Not Found'} | Estro Tech`);
        const descriptions = {
            '/': 'Estro Tech Robotics is a robotics company in Kerala building retail robots and underground infrastructure systems for brands and cities across India.',
            '/products/robad': 'RobAd is an in-store marketing robot that wins shopper attention at the shelf with light, voice and motion. Running in 999+ stores across 40+ Indian cities.',
            '/products/robad-lite': 'RobAd Lite is a compact shelf-level marketing device for in-store audio advertising, made for brands running retail shelf promotion across many stores.',
            '/products/borevue': 'BoreVue is a smart manhole monitoring system that gives city teams live visibility underground and early alerts, before a drain overflows onto the road.',
            '/products/mamba': 'G Mamba is a pipeline inspection robot that records a full 360° view of the pipe wall and maps every defect, so crews can plan repairs from the surface.',
            '/about': 'Estro Tech Robotics is a robotics startup in Kerala, based at Infopark Thrissur, building AI and IoT systems for retail brands and city infrastructure.',
            '/services': 'Custom robotics and IoT solutions from Estro Tech: embedded engineering, AI systems and field deployment for retail, cities and industry, built by one team.',
            '/careers': 'Build robots that work in stores, drains and pipelines. Explore careers at Estro Tech Robotics, Infopark Thrissur, across robotics, AI, hardware and IoT.',
            '/contact': 'Estro Tech Robotics contact details: a robotics company in Thrissur at Infopark Koratty. Talk to us about RobAd, BoreVue, G Mamba or a custom project.',
            '/resources': 'Blogs, news, case studies and press releases from Estro Tech Robotics, on retail robotics, underground infrastructure and what we are building in Kerala.',
            '/resources/blogs': 'Our team writes on in-store marketing, retail strategy, underground infrastructure and the journey of building a robotics company from Kerala.',
            '/resources/news': 'Product launches, funding, awards and media features from Estro Tech Robotics, including the launch of BoreVue and G Mamba at Huddle Global 2026.',
            '/resources/case-studies': 'See how our products perform on site: a RobAd retail case study with measured sales results, plus application briefs for BoreVue and G Mamba.',
            '/resources/press-releases': 'Official announcements from Estro Tech Robotics, including the launch of BoreVue and G Mamba and our ₹1 crore seed round led by Genrobotics.',
        };
        const description = descriptions[location.pathname] ?? 'Learn more about our robotics and intelligent systems.';
        let meta = document.querySelector('meta[name="description"]');
        if (!meta) {
            meta = document.createElement('meta');
            meta.name = 'description';
            document.head.appendChild(meta);
        }
        meta.content = description;
    }, [location.pathname]);
    return null;
}
function ScrollManager() {
    const { pathname, hash } = useLocation();
    useEffect(() => {
        requestAnimationFrame(() => {
            if (hash) {
                document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
            }
            else {
                window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
            }
        });
    }, [pathname, hash]);
    return null;
}
export default function App() {
    return (_jsxs(ContactEnquiryProvider, { children: [_jsx("a", { className: "skip-link", href: "#main-content", children: "Skip to content" }), _jsx(MotionObserver, {}), _jsx(RouteMetadata, {}), _jsx(ScrollManager, {}), _jsx(SiteHeader, {}), _jsxs(Routes, { children: [_jsx(Route, { path: "/", element: _jsx(HomePage, {}) }), _jsx(Route, { path: "/products/:slug", element: _jsx(ProductDetailPage, {}) }), _jsx(Route, { path: "/resources", element: _jsx(ResourcesPage, {}) }), _jsx(Route, { path: "/resources/:section/:slug", element: _jsx(ResourceArticlePage, {}) }), _jsx(Route, { path: "/resources/blogs", element: _jsx(ResourceCategoryPage, { category: "Blogs" }) }), _jsx(Route, { path: "/resources/news", element: _jsx(ResourceCategoryPage, { category: "News" }) }), _jsx(Route, { path: "/resources/case-studies", element: _jsx(ResourceCategoryPage, { category: "Case Studies" }) }), _jsx(Route, { path: "/resources/press-releases", element: _jsx(ResourceCategoryPage, { category: "Press Releases" }) }), _jsx(Route, { path: "/about", element: _jsx(AboutPage, {}) }), _jsx(Route, { path: "/services", element: _jsx(ServicesPage, {}) }), _jsx(Route, { path: "/careers", element: _jsx(CareersPage, {}) }), _jsx(Route, { path: "/contact", element: _jsx(ContactPage, {}) }), _jsx(Route, { path: "/404", element: _jsx(NotFoundPage, {}) }), _jsx(Route, { path: "*", element: _jsx(NotFoundPage, {}) })] }), _jsx(SiteFooter, {})] }));
}
