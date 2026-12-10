import { useEffect, useRef, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';
import { Header, Footer } from './components/UI';
import Loader from './components/Loader';
import Home from './pages/Home';
import { Products, ProductDetails, About, Services, Contact, Wishlist, Cart, NotFound } from './pages/Pages';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function App() {
      const location = useLocation();
      const shell = useRef();
      const main = useRef();
      const lenis = useRef();
      const initial = useRef(true);
      const [loading, setLoading] = useState(true);

      useEffect(() => {
            const media = matchMedia('(prefers-reduced-motion: reduce)');
            let cleanup = () => { };
            const setup = () => {
                  cleanup();
                  if (media.matches) return;
                  const smooth = new Lenis({ duration: 1.1, smoothWheel: true, syncTouch: false, anchors: true });
                  lenis.current = smooth;
                  smooth.on('scroll', ScrollTrigger.update);
                  const tick = time => smooth.raf(time * 1000);
                  gsap.ticker.add(tick);
                  gsap.ticker.lagSmoothing(0);
                  cleanup = () => {
                        gsap.ticker.remove(tick);
                        smooth.destroy();
                        lenis.current = null;
                  };
            };
            setup();
            media.addEventListener('change', setup);
            return () => { cleanup(); media.removeEventListener('change', setup); };
      }, []);

      useEffect(() => {
            document.body.style.overflow = loading ? 'hidden' : '';
            if (loading) lenis.current?.stop();
            else {
                  lenis.current?.start();
                  lenis.current?.resize();
                  ScrollTrigger.refresh();
            }
            return () => { document.body.style.overflow = ''; };
      }, [loading]);

      useEffect(() => {
            const titles = { '/': 'Home', '/about': 'Our Story', '/products': 'The Collection', '/services': 'Our Craft', '/contact': 'Contact', '/wishlist': 'Wishlist', '/cart': 'Shopping Bag' };
            document.title = `${titles[location.pathname] || 'The Collection'} | STAR LEATHER`;
            if (!location.hash) {
                  lenis.current?.scrollTo(0, { immediate: true });
                  window.scrollTo(0, 0);
            } else {
                  requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView());
            }
            if (!initial.current) main.current?.focus({ preventScroll: true });
            initial.current = false;
      }, [location.pathname, location.hash]);

      // Header & Footer chrome transitions once loader completes
      useGSAP(() => {
            if (loading) return;
            const mm = gsap.matchMedia();
            mm.add('(prefers-reduced-motion: no-preference)', () => {
                  gsap.from('.announcement', { y: -12, opacity: 0, duration: .45, ease: 'power2.out', clearProps: 'all' });
                  gsap.from('.header .brand, .desktop-nav a, .header-actions .icon-button', {
                        y: -10,
                        opacity: 0,
                        stagger: .045,
                        duration: .45,
                        ease: 'power2.out',
                        clearProps: 'all'
                  });

                  const footerEl = shell.current?.querySelector('.site-footer');
                  if (footerEl) {
                        gsap.timeline({
                              scrollTrigger: { trigger: footerEl, start: 'top 88%', once: true },
                              defaults: { ease: 'power2.out', clearProps: 'all' }
                        })
                              .from('.footer-brand-col', { y: 22, opacity: 0, duration: .55 })
                              .from('.footer-columns > div', { y: 20, opacity: 0, stagger: .08, duration: .5 }, '-=.35')
                              .from('.footer-meta', { opacity: 0, duration: .4 }, '-=.25')
                              .from('.footer-giant', { y: 28, opacity: 0, duration: .7, ease: 'power3.out' }, '-=.35');
                  }
            });
            return () => mm.revert();
      }, { scope: shell, dependencies: [loading] });

      // Route & section component animations
      useGSAP(() => {
            if (loading) return;
            const mm = gsap.matchMedia();

            mm.add('(prefers-reduced-motion: no-preference)', () => {
                  gsap.from(main.current, { opacity: .25, y: 10, duration: .35, ease: 'power2.out', clearProps: 'all' });

                  if (location.pathname === '/') {
                        const heroTl = gsap.timeline({ defaults: { ease: 'power3.out', clearProps: 'all' } });
                        heroTl.from('.hero h1 span', { y: 28, opacity: 0, stagger: .09, duration: .65 })
                              .from('.hero-copy p, .hero-copy .button', { y: 16, opacity: 0, stagger: .08, duration: .5 }, '-=.35')
                              .from('.hero-decoration button', { scaleX: 0, transformOrigin: 'left center', stagger: .06, duration: .35 }, '-=.3')
                              .from('.hero-image', { opacity: 0, scale: 1.025, duration: .75 }, 0)
                              .from('.heritage-seal', { scale: .75, rotation: -14, opacity: 0, duration: .65, ease: 'back.out(1.4)' }, '-=.48');

                        gsap.to('.hero-image img', {
                              yPercent: 8,
                              ease: 'none',
                              scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
                        });

                        gsap.to('.heritage-seal', {
                              rotation: 18,
                              y: -12,
                              ease: 'none',
                              scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
                        });

                        const marqueeEl = main.current?.querySelector('.brand-marquee');
                        if (marqueeEl) {
                              gsap.from(marqueeEl, {
                                    y: 14,
                                    opacity: 0,
                                    duration: .5,
                                    ease: 'power2.out',
                                    clearProps: 'all',
                                    scrollTrigger: { trigger: marqueeEl, start: 'top 94%', once: true }
                              });
                        }

                        const collectionsEl = main.current?.querySelector('.collections');
                        if (collectionsEl) {
                              gsap.timeline({
                                    scrollTrigger: { trigger: collectionsEl, start: 'top 88%', once: true },
                                    defaults: { ease: 'power2.out', clearProps: 'all' }
                              })
                                    .from('.collection-intro > *', { y: 18, opacity: 0, stagger: .06, duration: .45 })
                                    .from('.collection-card', { y: 28, opacity: 0, stagger: .1, duration: .6 }, '-=.3');
                        }

                        const craftEl = main.current?.querySelector('.craft-section');
                        if (craftEl) {
                              gsap.timeline({
                                    scrollTrigger: { trigger: craftEl, start: 'top 86%', once: true },
                                    defaults: { ease: 'power2.out', clearProps: 'all' }
                              })
                                    .from('.craft-section > img', { y: 24, scale: .97, opacity: 0, duration: .6 })
                                    .from('.craft-copy > *', { y: 16, opacity: 0, stagger: .07, duration: .45 }, '-=.4')
                                    .from('.craft-section .features > div', { x: 18, opacity: 0, stagger: .1, duration: .45 }, '-=.35');
                        }

                        const bannerEl = main.current?.querySelector('.heritage-banner');
                        if (bannerEl) {
                              gsap.timeline({
                                    scrollTrigger: { trigger: bannerEl, start: 'top 88%', once: true },
                                    defaults: { ease: 'power2.out', clearProps: 'all' }
                              })
                                    .from(bannerEl, { y: 22, scale: .985, opacity: 0, duration: .55 })
                                    .from('.heritage-banner h2, .heritage-banner p, .heritage-banner .button', { y: 14, opacity: 0, stagger: .08, duration: .45 }, '-=.35');
                        }

                        const shopEl = main.current?.querySelector('.shop-section');
                        if (shopEl) {
                              gsap.timeline({
                                    scrollTrigger: { trigger: shopEl, start: 'top 86%', once: true },
                                    defaults: { ease: 'power2.out', clearProps: 'all' }
                              })
                                    .from('.category-row > h2, .category-tabs button, .all-products', { y: 14, opacity: 0, stagger: .04, duration: .45 })
                                    .from('.best-intro > *', { y: 14, opacity: 0, stagger: .06, duration: .45 }, '-=.28')
                                    .from('.shop-section .product-card', { y: 26, opacity: 0, stagger: .08, duration: .55 }, '-=.3');
                        }

                        const storyEl = main.current?.querySelector('.story-row');
                        if (storyEl) {
                              gsap.timeline({
                                    scrollTrigger: { trigger: storyEl, start: 'top 86%', once: true },
                                    defaults: { ease: 'power2.out', clearProps: 'all' }
                              })
                                    .from('.story-row > img', { y: 22, scale: .98, opacity: 0, duration: .55 })
                                    .from('.story-copy > *', { y: 16, opacity: 0, stagger: .07, duration: .45 }, '-=.35')
                                    .from('.responsible', { y: 22, scale: .97, opacity: 0, duration: .55 }, '-=.35');
                        }

                        const testimonialsEl = main.current?.querySelector('.testimonials');
                        if (testimonialsEl) {
                              gsap.timeline({
                                    scrollTrigger: { trigger: testimonialsEl, start: 'top 90%', once: true },
                                    defaults: { ease: 'power2.out', clearProps: 'all' }
                              })
                                    .from('.testimonials > div:first-child, .testimonials blockquote, .testimonial-controls', {
                                          y: 18,
                                          opacity: 0,
                                          stagger: .09,
                                          duration: .5
                                    });
                        }
                  } else {
                        gsap.from('.page-heading > *, .breadcrumbs', {
                              y: 16,
                              opacity: 0,
                              stagger: .06,
                              duration: .45,
                              ease: 'power2.out',
                              clearProps: 'all'
                        });

                        gsap.utils.toArray('.catalog-toolbar, .results-meta, .editorial-split > *, .responsibility-section, .service-grid article, .service-note, .contact-layout aside, .contact-form label, .detail-photo, .detail-copy > *, .cart-item, .order-summary, .empty-state, .heritage-banner, .craft-section, [data-reveal]').forEach((el, i) => {
                              gsap.from(el, {
                                    y: 20,
                                    opacity: 0,
                                    duration: .5,
                                    delay: Math.min(i * .03, .24),
                                    ease: 'power2.out',
                                    clearProps: 'all',
                                    scrollTrigger: { trigger: el, start: 'top 92%', once: true }
                              });
                        });

                        const subCards = main.current?.querySelectorAll('.product-grid .product-card');
                        if (subCards?.length) {
                              gsap.from(subCards, {
                                    y: 22,
                                    opacity: 0,
                                    stagger: .06,
                                    duration: .45,
                                    ease: 'power2.out',
                                    clearProps: 'all',
                                    scrollTrigger: { trigger: subCards[0], start: 'top 92%', once: true }
                              });
                        }
                  }
            });

            const refresh = () => {
                  lenis.current?.resize();
                  ScrollTrigger.refresh();
            };
            main.current?.querySelectorAll('img').forEach(img => img.addEventListener('load', refresh, { once: true }));
            refresh();

            return () => {
                  main.current?.querySelectorAll('img').forEach(img => img.removeEventListener('load', refresh));
                  mm.revert();
            };
      }, { scope: main, dependencies: [location.pathname, loading], revertOnUpdate: true });

      return (
            <>
                  {loading && <Loader onComplete={() => setLoading(false)} />}
                  <div ref={shell} className="site-shell">
                        <a className="skip-link" href="#main">Skip to content</a>
                        <Header />
                        <main ref={main} id="main" tabIndex={-1}>
                              <Routes>
                                    <Route path="/" element={<Home />} />
                                    <Route path="/about" element={<About />} />
                                    <Route path="/products" element={<Products />} />
                                    <Route path="/products/:id" element={<ProductDetails />} />
                                    <Route path="/services" element={<Services />} />
                                    <Route path="/contact" element={<Contact />} />
                                    <Route path="/wishlist" element={<Wishlist />} />
                                    <Route path="/cart" element={<Cart />} />
                                    <Route path="*" element={<NotFound />} />
                              </Routes>
                        </main>
                        <Footer />
                  </div>
            </>
      );
}
