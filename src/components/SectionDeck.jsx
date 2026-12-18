import { Children, useLayoutEffect, useRef } from "react";

// Incoming panel positions, indexed by the boundary being crossed.
const directions = [
  [0, 1],
  [-1, 0],
  [0, 1],
  [1, 0],
];
const openingDurations = [600, 650];
const easing = "cubic-bezier(.46,.02,.36,1)";
const translate = (x, y) => "translate3d(" + x * 100 + "%," + y * 100 + "%,0)";

function connect(track) {
  const panels = Array.from(track.children);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const events = new AbortController();
  const listen = (type, handler, passive = false) =>
    window.addEventListener(type, handler, { signal: events.signal, passive });
  let active = 0,
    animation = null,
    touch = null,
    pendingHash = false;
  let wheelTime = -Infinity,
    wheelSum = 0,
    scrollingContent = false,
    consumed = false;

  let frame = 0,
    destination = 0,
    position = 0,
    lastFrame = 0;
  function stopScroll() {
    cancelAnimationFrame(frame);
    frame = 0;
  }

  function advanceScroll(now) {
    const panel = panels[active];
    const distance = destination - position;
    const elapsed = Math.max(1, now - lastFrame);
    lastFrame = now;
    // Time-based easing keeps the same feel across refresh rates.
    const amount = 1 - Math.exp(-elapsed / 65);
    if (reduced.matches || Math.abs(distance) < 1) {
      panel.scrollTop = destination;
      frame = 0;
      return;
    }
    position += distance * amount;
    panel.scrollTop = position;
    frame = requestAnimationFrame(advanceScroll);
  }

  function scrollContent(delta) {
    const panel = panels[active];
    const current = panel.scrollTop;
    // Accumulate repeated inputs, but reverse immediately on direction changes.
    if (!frame || (destination - current) * delta < 0)
      position = destination = current;
    destination = Math.max(
      0,
      Math.min(panel.scrollHeight - panel.clientHeight, destination + delta),
    );
    if (reduced.matches) {
      stopScroll();
      panel.scrollTop = destination;
    } else if (!frame) {
      lastFrame = performance.now();
      frame = requestAnimationFrame(advanceScroll);
    }
  }

  function show(index) {
    panels.forEach((panel, i) => {
      panel.toggleAttribute("data-active", i === index);
      panel.hidden = panel.inert = i !== index;
      panel.style.transform = "";
    });
    active = index;
  }

  function navigate(index, target, historyMethod, focus = false) {
    if (animation || !panels[index]) return;
    stopScroll();
    const from = panels[active],
      to = panels[index];
    const backwards = index < active;
    const sign = backwards ? -1 : 1;
    const boundary = Math.min(active, index);
    const [x, y] = directions[boundary % directions.length];
    to.hidden = false;
    if (target && target !== to.firstElementChild) {
      to.scrollTop +=
        target.getBoundingClientRect().top - to.getBoundingClientRect().top - to.clientTop;
    } else {
      to.scrollTop = backwards && !target ? to.scrollHeight : 0;
    }
    if (historyMethod) {
      const id = target?.id || to.querySelector("[id]").id;
      history[historyMethod](null, "", "#" + id);
    }
    const moveFocus = focus || from.contains(document.activeElement);
    function finish() {
      animation?.cancel();
      animation = null;
      show(index);
      if (moveFocus) (target || to).focus({ preventScroll: true });
      if (pendingHash) {
        pendingHash = false;
        syncHash();
      }
    }
    if (index === active || reduced.matches) {
      finish();
      return;
    }
    from.inert = true;
    to.style.transform = translate(sign * x, sign * y);
    // One animated parent keeps both edges on the same timeline.
    animation = track.animate(
      [
        { transform: translate(0, 0) },
        { transform: translate(-sign * x, -sign * y) },
      ],
      { duration: openingDurations[boundary] ?? 500, easing },
    );
    animation.onfinish = finish;
  }

  function follow(hash, method) {
    const target = document.getElementById(hash.slice(1) || "landing");
    const index = panels.findIndex((panel) => panel.contains(target));
    if (index < 0) return false;
    if (animation) {
      history[method || "replaceState"](null, "", hash);
      pendingHash = true;
      return true;
    }
    target.tabIndex = -1;
    navigate(index, target, method, true);
    return true;
  }
  function syncHash() {
    if (animation) {
      pendingHash = true;
      return;
    }
    follow(location.hash);
  }
  show(0);
  const initial = document.getElementById(location.hash.slice(1));
  const start = panels.findIndex((panel) => panel.contains(initial));
  if (start >= 0) {
    show(start);
    follow(location.hash);
  }
  listen("hashchange", syncHash);
  listen("click", (e) => {
    const link = e.target.closest?.('a[href^="#"]');
    if (
      !link ||
      e.defaultPrevented ||
      e.button ||
      e.ctrlKey ||
      e.metaKey ||
      e.shiftKey ||
      e.altKey ||
      !link.hash
    )
      return;
    if (follow(link.hash, "pushState")) e.preventDefault();
  });
  const edge = (dir) => {
    const p = panels[active];
    return dir < 0
      ? p.scrollTop <= 1
      : p.scrollHeight - p.clientHeight - p.scrollTop <= 1;
  };
  const step = (dir) => navigate(active + dir, null, "replaceState");
  listen("wheel", (e) => {
    if (e.ctrlKey || e.defaultPrevented) return;
    const horizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY);
    const delta =
      (horizontal ? e.deltaX : e.deltaY) *
      (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? track.clientHeight : 1);
    if (!delta) return;
    const dir = Math.sign(delta);
    if (e.timeStamp - wheelTime > 120) {
      wheelSum = 0;
      scrollingContent = false;
      consumed = false;
    }
    wheelTime = e.timeStamp;
    if (animation || consumed) {
      consumed = true;
      e.preventDefault();
      return;
    }
    if (!horizontal && !edge(dir)) {
      // A gesture that scrolls content must end before it can turn a page.
      scrollingContent = true;
      if (e.cancelable) {
        e.preventDefault();
        scrollContent(delta * (Math.abs(delta) >= 80 ? 1.35 : 1));
      }
      return;
    }
    e.preventDefault();
    if (scrollingContent) return;
    wheelSum += delta;
    if (Math.abs(wheelSum) >= 24) {
      consumed = true;
      step(dir);
    }
  });
  listen(
    "touchstart",
    (e) => {
      stopScroll();
      const point = e.touches[0];
      touch =
        !animation && e.touches.length === 1
          ? {
              x: point.clientX,
              y: point.clientY,
              top: edge(-1),
              bottom: edge(1),
            }
          : null;
    },
    true,
  );
  listen(
    "touchcancel",
    () => {
      touch = null;
    },
    true,
  );
  listen(
    "touchend",
    (e) => {
      if (!touch) return;
      const dx = touch.x - e.changedTouches[0].clientX,
        dy = touch.y - e.changedTouches[0].clientY;
      const horizontal = Math.abs(dx) > Math.abs(dy);
      const delta = horizontal ? dx : dy;
      if (
        Math.abs(delta) > 42 &&
        (horizontal || (delta > 0 ? touch.bottom : touch.top))
      )
        step(Math.sign(delta));
      touch = null;
    },
    true,
  );
  listen("keydown", (e) => {
    if (
      e.altKey ||
      e.metaKey ||
      e.ctrlKey ||
      e.defaultPrevented ||
      e.target.isContentEditable ||
      e.target.matches("input,textarea,select") ||
      (e.key === " " && e.target.matches("button"))
    )
      return;
    const dir = {
      ArrowUp: -1,
      ArrowLeft: -1,
      ArrowDown: 1,
      ArrowRight: 1,
      PageUp: -1,
      PageDown: 1,
      " ": e.shiftKey ? -1 : 1,
    }[e.key];
    if (!dir) return;
    e.preventDefault();
    if (animation) return;
    if (!["ArrowLeft", "ArrowRight"].includes(e.key) && !edge(dir)) {
      scrollContent(
        dir * (e.key.startsWith("Arrow") ? 90 : track.clientHeight * 0.85),
      );
    } else if (!e.repeat) step(dir);
  });
  return () => {
    stopScroll();
    events.abort();
    if (animation) {
      animation.onfinish = null;
      animation.cancel();
    }
  };
}

export default function SectionDeck({ children }) {
  const track = useRef(null);
  useLayoutEffect(() => connect(track.current), []);
  return (
    <main id="main" tabIndex={-1}>
      <div className="track" ref={track}>
        {Children.map(children, (child) => (
          <div className="panel" tabIndex={-1}>
            {child}
          </div>
        ))}
      </div>
    </main>
  );
}
