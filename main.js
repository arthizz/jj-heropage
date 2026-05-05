  const mobileMenu = document.getElementById('mobile-menu');
  const h1 = document.getElementById('h1');
  const h2 = document.getElementById('h2');
  const h3 = document.getElementById('h3');
  let menuOpen = false;

  const tl = gsap.timeline({ defaults: { ease:'power3.out' } });

  tl.to('#badge',      { opacity:1, y:0, duration:.6 }, .3);
  tl.to('#headline',   { opacity:1, duration:0 }, .5);
  tl.to('#headline .line-inner', { y:'0%', duration:.9, stagger:.12, ease:'power4.out' }, .5);
  tl.to('#sub',        { opacity:1, y:0, duration:.7 }, 1.1);
  tl.to('#cta',        { opacity:1, y:0, duration:.7 }, 1.25);
  tl.to('#stats',      { opacity:1, y:0, duration:.7 }, 1.4);
  tl.to('#hero-right', { opacity:1, x:0, scale:1, duration:1, ease:'power3.out' }, .6);

  const primaryBtn = document.querySelector('a[href="#"]');
  primaryBtn.addEventListener('mouseenter', () => gsap.to('#arrow', { x:4, duration:.25 }));
  primaryBtn.addEventListener('mouseleave', () => gsap.to('#arrow', { x:0, duration:.25 }));

  const panel = document.getElementById('hero-right');
  if (window.matchMedia('(min-width:1024px)').matches) {
    document.addEventListener('mousemove', e => {
      const x = (e.clientX / window.innerWidth  - .5) * 14;
      const y = (e.clientY / window.innerHeight - .5) * 10;
      gsap.to(panel, { rotateY:x*.4, rotateX:-y*.3, duration:.8, ease:'power2.out' });
    });
  }