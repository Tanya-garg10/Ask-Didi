import { useEffect, useRef, useState } from 'react';

// Returns the current hash route (without the leading "#").
// Components can render different views based on it.
// Usage: const route = useHashRoute(); // "" | "/diary" | "/chat/decision"
export default function useHashRoute() {
    const [route, setRoute] = useState(() => parseHash(window.location.hash));
    const prevRouteRef = useRef(route);

    useEffect(() => {
        // On first mount, restore any saved position for this route.
        restoreScroll(prevRouteRef.current);

        const handler = () => {
            // Remember where we were on the page we're leaving.
            saveScroll(prevRouteRef.current);
            const next = parseHash(window.location.hash);
            prevRouteRef.current = next;
            setRoute(next);
            // Then jump to whatever position the new route had (or top).
            restoreScroll(next);
        };
        window.addEventListener('hashchange', handler);
        return () => window.removeEventListener('hashchange', handler);
    }, []);

    return route;
}

function parseHash(hash) {
    if (!hash) return '';
    // Skip anchor scrolls like "#home", only treat "#/foo" style as routes.
    if (!hash.startsWith('#/')) return '';
    return hash.slice(1); // -> "/foo" or "/foo/bar"
}

export function navigate(path) {
    if (!path.startsWith('/')) path = '/' + path;
    if (window.location.hash === '#' + path) {
        // Same hash — hashchange won't fire. Force scroll to top manually.
        window.scrollTo({ top: 0, behavior: 'instant' });
        return;
    }
    window.location.hash = path;
}

export function backToHome() {
    if (!window.location.hash || window.location.hash === '#') return;
    window.location.hash = '';
}

// ── Per-route scroll memory ─────────────────────────────────
// Keeps users at the same spot on the landing page when they come back
// from a feature page (e.g. clicked a Hub card → came back to Hub).

const SCROLL_KEY = 'askdidi:scroll';

function getScrollMap() {
    try { return JSON.parse(sessionStorage.getItem(SCROLL_KEY) || '{}'); }
    catch { return {}; }
}

function setScrollMap(map) {
    try { sessionStorage.setItem(SCROLL_KEY, JSON.stringify(map)); } catch { /* noop */ }
}

function saveScroll(routeKey) {
    const map = getScrollMap();
    map[routeKey || '/'] = window.scrollY;
    setScrollMap(map);
}

function restoreScroll(routeKey) {
    const map = getScrollMap();
    const y = map[routeKey || '/'];
    // Wait one frame so the new route has actually rendered before scrolling.
    requestAnimationFrame(() => {
        if (typeof y === 'number') {
            window.scrollTo({ top: y, behavior: 'instant' });
        } else {
            // First-time visit to a feature page → start at top.
            if (routeKey) window.scrollTo({ top: 0, behavior: 'instant' });
        }
    });
}
