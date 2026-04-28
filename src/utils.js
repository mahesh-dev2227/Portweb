// export default function greet() {

//         const cursor = document.getElementById('cursor');
//     const ring = document.getElementById('cursor-ring');
//     let mx = 0, my = 0, rx = 0, ry = 0;

//     document.addEventListener('mousemove', e => {
//       mx = e.clientX; my = e.clientY;
//       cursor.style.left = mx - 6 + 'px';
//       cursor.style.top = my - 6 + 'px';
//     });

//     function animateRing() {
//       rx += (mx - rx - 18) * 0.12;
//       ry += (my - ry - 18) * 0.12;
//       ring.style.left = rx + 'px';
//       ring.style.top = ry + 'px';
//       requestAnimationFrame(animateRing);
//     }
//     animateRing();

//     document.querySelectorAll('a, button, .project-card').forEach(el => {
//       el.addEventListener('mouseenter', () => {
//         cursor.style.transform = 'scale(2.5)';
//         ring.style.transform = 'scale(1.5)';
//       });
//       el.addEventListener('mouseleave', () => {
//         cursor.style.transform = 'scale(1)';
//         ring.style.transform = 'scale(1)';
//       });
//     });

//     // Scroll reveal
//     const observer = new IntersectionObserver((entries) => {
//       entries.forEach(e => {
//         if (e.isIntersecting) {
//           e.target.style.opacity = '1';
//           e.target.style.transform = 'translateY(0)';
//         }
//       });
//     }, { threshold: 0.1 });

//     document.querySelectorAll('.skill-card, .step, .project-card').forEach(el => {
//       el.style.opacity = '0';
//       el.style.transform = 'translateY(24px)';
//       el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
//       observer.observe(el);
//     });
  
    
// }




export default function greet() {
  const cursor = document.getElementById('cursor');
  const ring = document.getElementById('cursor-ring');

  // ✅ Safety check
  if (!cursor || !ring) return;

  let mx = 0, my = 0, rx = 0, ry = 0;
  let animationFrame;

  const mouseMoveHandler = (e) => {
    mx = e.clientX;
    my = e.clientY;

    cursor.style.left = mx - 6 + 'px';
    cursor.style.top = my - 6 + 'px';
  };

  document.addEventListener('mousemove', mouseMoveHandler);

  function animateRing() {
    rx += (mx - rx - 18) * 0.12;
    ry += (my - ry - 18) * 0.12;

    ring.style.left = rx + 'px';
    ring.style.top = ry + 'px';

    animationFrame = requestAnimationFrame(animateRing);
  }

  animateRing();

  const hoverElements = document.querySelectorAll('a, button, .project-card');

  hoverElements.forEach(el => {
    el.addEventListener('mouseenter', handleEnter);
    el.addEventListener('mouseleave', handleLeave);
  });

  function handleEnter() {
    cursor.style.transform = 'scale(2.5)';
    ring.style.transform = 'scale(1.5)';
  }

  function handleLeave() {
    cursor.style.transform = 'scale(1)';
    ring.style.transform = 'scale(1)';
  }

  // Scroll reveal
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  const revealEls = document.querySelectorAll('.skill-card, .step, .project-card');

  revealEls.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });

  // ✅ CLEANUP FUNCTION (VERY IMPORTANT in React)
  return () => {
    document.removeEventListener('mousemove', mouseMoveHandler);
    cancelAnimationFrame(animationFrame);

    hoverElements.forEach(el => {
      el.removeEventListener('mouseenter', handleEnter);
      el.removeEventListener('mouseleave', handleLeave);
    });

    observer.disconnect();
  };
}