'use strict';
(() => {
  const scene = document.querySelector('.tree-scene');
  const stage = document.querySelector('.tree-stage');
  const tree = document.getElementById('tree-sway');
  const dogWindow = document.getElementById('shiro-window');
  const dog = document.getElementById('shiro');
  const visitor = document.getElementById('kun-drop');
  const kun = document.getElementById('kun');
  const particles = document.getElementById('sparkles');
  const status = document.getElementById('surprise-status');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const running = new Map();
  let dogRequest = 0, visitorRequest = 0;

  // One artwork coordinate system keeps touch targets aligned at every aspect ratio.
  function fitStage() {
    const scale = Math.min(scene.clientWidth / 700, scene.clientHeight / 760);
    stage.style.width = `${700 * scale}px`;
    stage.style.height = `${760 * scale}px`;
    visitor.hidden = true;
    visitorRequest++;
    running.get(kun)?.cancel();
  }
  new ResizeObserver(fitStage).observe(scene);
  fitStage();

  function play(element, frames, duration, done) {
    running.get(element)?.cancel();
    const animation = element.animate(frames, { duration, fill: 'both', easing: 'ease-in-out' });
    running.set(element, animation);
    animation.finished.then(() => {
      if (running.get(element) !== animation) return;
      running.delete(element);
      done?.();
      animation.cancel();
    }).catch(() => {});
    return animation;
  }

  function announce(message) { status.textContent = message; }
  function sparkle(x, y) {
    particles.replaceChildren();
    if (reduced.matches) return;
    for (let i = 0; i < 10; i++) {
      const dot = document.createElement('i');
      const angle = i * Math.PI * 2 / 10;
      const distance = 18 + (i % 3) * 14;
      dot.style.left = `${x / 7}%`;
      dot.style.top = `${y / 7.6}%`;
      particles.append(dot);
      const animation = dot.animate([
        { transform: 'translate(-50%, -50%) scale(.3)', opacity: 0 },
        { opacity: 1, offset: .15 },
        { transform: `translate(calc(-50% + ${Math.cos(angle) * distance}px), calc(-50% + ${Math.sin(angle) * distance}px)) scale(.15)`, opacity: 0 }
      ], { duration: 850, easing: 'ease-out' });
      animation.finished.then(() => dot.remove()).catch(() => dot.remove());
    }
  }

  document.getElementById('tree-target').addEventListener('click', () => {
    play(tree, reduced.matches ? [
      { filter: 'brightness(1)' }, { filter: 'brightness(1.18)', offset: .5 }, { filter: 'brightness(1)' }
    ] : [
      { transform: 'rotate(0deg)' },
      { transform: 'rotate(-3.2deg)', offset: .15 },
      { transform: 'rotate(2.8deg)', offset: .34 },
      { transform: 'rotate(-1.8deg)', offset: .53 },
      { transform: 'rotate(1deg)', offset: .72 },
      { transform: 'rotate(-.4deg)', offset: .87 },
      { transform: 'rotate(0deg)' }
    ], reduced.matches ? 420 : 1250);
    sparkle(350, 300);
    announce('圣诞树轻轻晃了晃。');
  });

  document.getElementById('gift-target').addEventListener('click', async event => {
    const request = ++dogRequest;
    const bounds = stage.getBoundingClientRect();
    const x = event.detail ? (event.clientX - bounds.left) / bounds.width * 700 : 258;
    const y = event.detail ? (event.clientY - bounds.top) / bounds.height * 760 : 640;
    const gifts = [{ x: 256, y: 622 }, { x: 329, y: 647 }, { x: 438, y: 630 }, { x: 414, y: 666 }];
    const selected = gifts.reduce((best, g) =>
      Math.hypot(g.x - x, g.y + 20 - y) < Math.hypot(best.x - x, best.y + 20 - y) ? g : best);
    await dog.decode().catch(() => {});
    if (request !== dogRequest || !dog.naturalWidth) return;
    dogWindow.style.left = `${selected.x / 7}%`;
    dogWindow.style.bottom = `${(760 - selected.y - 8) / 7.6}%`;
    dogWindow.hidden = false;
    sparkle(selected.x, selected.y);
    const frames = reduced.matches ? [
      { opacity: 0 }, { opacity: 1, offset: .1 }, { opacity: 1, offset: .88 }, { opacity: 0 }
    ] : [
      { transform: 'translateY(108%) rotate(-8deg)', opacity: 0 },
      { transform: 'translateY(-3%) rotate(4deg)', opacity: 1, offset: .14 },
      { transform: 'translateY(0) rotate(-4deg)', opacity: 1, offset: .28 },
      { transform: 'translateY(0) rotate(4deg)', opacity: 1, offset: .43 },
      { transform: 'translateY(0) rotate(-3deg)', opacity: 1, offset: .58 },
      { transform: 'translateY(0) rotate(2deg)', opacity: 1, offset: .73 },
      { transform: 'translateY(0) rotate(0)', opacity: 1, offset: .85 },
      { transform: 'translateY(108%) rotate(5deg)', opacity: 0 }
    ];
    play(dog, frames, 4600, () => { dogWindow.hidden = true; });
    announce('小白从礼物里探出头，开心地晃了晃。');
  });

  document.getElementById('star-target').addEventListener('click', async () => {
    const request = ++visitorRequest;
    await kun.decode().catch(() => {});
    if (request !== visitorRequest || !kun.naturalWidth) return;
    const bounds = stage.getBoundingClientRect();
    const width = Math.max(96, Math.min(170, bounds.width * .28));
    const landing = Math.min(innerHeight - 25, bounds.top + bounds.height * .91);
    const left = Math.max(width / 2 + 12, Math.min(innerWidth - width / 2 - 12, bounds.left + bounds.width * .76));
    visitor.style.width = `${width}px`;
    visitor.style.left = `${left}px`;
    visitor.style.bottom = `${innerHeight - landing}px`;
    visitor.hidden = false;
    sparkle(350, 92);
    const frames = reduced.matches ? [
      { opacity: 0 }, { opacity: 1, offset: .1 }, { opacity: 1, offset: .88 }, { opacity: 0 }
    ] : [
      { transform: `translateY(-${landing + 100}px) rotate(-12deg)`, opacity: 0 },
      { opacity: 1, offset: .035 },
      { transform: 'translateY(0) rotate(3deg) scaleY(.87)', opacity: 1, offset: .23, easing: 'ease-out' },
      { transform: 'translateY(-25px) rotate(-4deg)', opacity: 1, offset: .29 },
      { transform: 'translateY(0) rotate(0)', opacity: 1, offset: .36 },
      { transform: 'translateY(0) rotate(5deg)', opacity: 1, offset: .46 },
      { transform: 'translateY(0) rotate(-5deg)', opacity: 1, offset: .57 },
      { transform: 'translateY(0) rotate(3deg)', opacity: 1, offset: .68 },
      { transform: 'translateY(0) rotate(0)', opacity: 1, offset: .82 },
      { transform: 'translateY(-24px) rotate(0) scale(.94)', opacity: 0 }
    ];
    play(kun, frames, 5400, () => { visitor.hidden = true; });
    announce('穿着背带裤的蔡徐坤卡通形象从天而降！');
  });

  // Keep repeated taps bounded and stop large movements when the preference changes.
  reduced.addEventListener('change', () => {
    dogRequest++;
    visitorRequest++;
    for (const animation of running.values()) animation.cancel();
    running.clear();
    dogWindow.hidden = true;
    visitor.hidden = true;
    particles.replaceChildren();
  });
})();
