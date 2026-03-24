import { useEffect } from 'react';

export default function CustomCursor() {
  useEffect(() => {
    const dot  = document.getElementById('cursorDot');
    const ring = document.getElementById('cursorRing');
    if (!dot || !ring) return;

    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;
    let animId;

    function onMouseMove(e) {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.left = mouseX + 'px';
      dot.style.top  = mouseY + 'px';
    }

    function animateRing() {
      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;
      ring.style.left = ringX + 'px';
      ring.style.top  = ringY + 'px';
      animId = requestAnimationFrame(animateRing);
    }

    function onMouseOver(e) {
      if (e.target.closest('a, button, [role="button"]')) {
        ring.style.width  = '48px';
        ring.style.height = '48px';
        ring.style.borderColor = 'var(--gold)';
      }
    }

    function onMouseOut(e) {
      if (e.target.closest('a, button, [role="button"]')) {
        ring.style.width  = '30px';
        ring.style.height = '30px';
        ring.style.borderColor = 'var(--primary-light)';
      }
    }

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseover', onMouseOver);
    document.addEventListener('mouseout',  onMouseOut);
    animateRing();

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseover', onMouseOver);
      document.removeEventListener('mouseout',  onMouseOut);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <>
      <div className="cursor-dot"  id="cursorDot"></div>
      <div className="cursor-ring" id="cursorRing"></div>
    </>
  );
}
