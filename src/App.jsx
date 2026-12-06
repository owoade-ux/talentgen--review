import { useEffect, useRef } from 'react';
import { Routes, Route, useLocation } from 'react-router';
import Header from './components/Header';
import Hero from './components/Hero';
import LogoWall from './components/LogoWall';
import Services from './components/Services';
import Approach from './components/Approach';
import FAQ from './components/FAQ';
import AboutUs from './components/AboutUs';
import CTABlock from './components/CTABlock';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import Blog from './components/Blog';
import BlogPost from './components/BlogPost';
import NotFound from './components/NotFound';
import './animations.css';

export const HOME_TITLE =
  'TalentGen | Transformation, People & Operations Advisory for Growing African Businesses';

function Home() {
  useEffect(() => {
    document.title = HOME_TITLE;
    const id = window.location.hash.slice(1);
    if (id) {
      document.getElementById(id)?.scrollIntoView();
      // Keep URLs free of #section fragments.
      window.history.replaceState(window.history.state, '', '/');
    }
  }, []);

  return (
    <>
      <Hero />
      <LogoWall />
      <Services />
      <Approach />
      <FAQ />
      <AboutUs />
      <CTABlock />
      <Newsletter />
    </>
  );
}

export default function App() {
  const { pathname } = useLocation();
  const firstRender = useRef(true);

  useEffect(() => {
    if (firstRender.current) firstRender.current = false;
    else window.scrollTo(0, 0);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
            observer.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    const els = document.querySelectorAll('.reveal:not(.visible), .reveal-left:not(.visible), .reveal-right:not(.visible)');
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
