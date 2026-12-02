"use client";

import { useEffect, useRef, useState } from "react";

// cal.com inline booking calendar (same embed code the WordPress pages used).
declare global {
  interface Window {
    Cal?: any; // eslint-disable-line @typescript-eslint/no-explicit-any
  }
}

function loadCal() {
  /* Official cal.com embed loader, unchanged. */
  (function (C: any, A: string, L: string) { // eslint-disable-line @typescript-eslint/no-explicit-any
    const p = function (a: any, ar: any) { a.q.push(ar); }; // eslint-disable-line @typescript-eslint/no-explicit-any
    const d = C.document;
    C.Cal = C.Cal || function (...args: any[]) { // eslint-disable-line @typescript-eslint/no-explicit-any
      const cal = C.Cal; const ar = args;
      if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; d.head.appendChild(d.createElement("script")).src = A; cal.loaded = true; }
      if (ar[0] === L) {
        const api: any = function (...a: any[]) { p(api, a); }; // eslint-disable-line @typescript-eslint/no-explicit-any
        const namespace = ar[1]; api.q = api.q || [];
        if (typeof namespace === "string") { cal.ns[namespace] = cal.ns[namespace] || api; p(cal.ns[namespace], ar); p(cal, ["initNamespace", namespace]); } else p(cal, ar);
        return;
      }
      p(cal, ar);
    };
  })(window, "https://app.cal.com/embed/embed.js", "init");
}

// The site uses plain <a> links (full page loads), so this mounts once per page load.
// Don't switch the site to next/link without re-testing: cal.com's embed renders wrongly
// when it is initialised a second time in the same page session.
//
// `lazy`: wait until the calendar is about a screen away before loading cal.com (its embed pulls ~1.8 MB, ~90 requests
// and third-party cookies), for pages where the calendar sits far down, like the home page.
export default function CalEmbed({ lazy = false }: { lazy?: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(!lazy);
  useEffect(() => {
    if (near || !box.current) return;
    if (!("IntersectionObserver" in window)) { setNear(true); return; }
    const io = new IntersectionObserver((entries) => { if (entries.some((e) => e.isIntersecting)) { setNear(true); io.disconnect(); } }, { rootMargin: "1000px 0px" });
    io.observe(box.current);
    return () => io.disconnect();
  }, [near]);
  useEffect(() => {
    if (!near) return;
    loadCal();
    const Cal = window.Cal;
    Cal("init", "enquiry", { origin: "https://cal.com" });
    Cal.ns.enquiry("inline", {
      elementOrSelector: "#my-cal-inline",
      config: { layout: "month_view" },
      calLink: "ealsuite/enquiry",
    });
    Cal.ns.enquiry("ui", { hideEventTypeDetails: false, layout: "month_view" });
    // After a successful booking, take the visitor to our own confirmation page.
    // (cal.com fires the newer "bookingSuccessfulV2" and the older "bookingSuccessful"; handle both once.)
    let sent = false;
    // Arabic pages go to the Arabic confirmation page.
    const confirmation = location.pathname === "/ar" || location.pathname.startsWith("/ar/") ? "/ar/confirmation/" : "/confirmation/";
    const toConfirmation = () => { if (sent) return; sent = true; window.location.assign(confirmation); };
    Cal.ns.enquiry("on", { action: "bookingSuccessfulV2", callback: toConfirmation });
    Cal.ns.enquiry("on", { action: "bookingSuccessful", callback: toConfirmation });
  }, [near]);
  // cal.com sizes its iframe to the calendar's content, so the box grows with it: no inner scroll area.
  return <div ref={box} style={{ width: "100%" }} id="my-cal-inline"></div>;
}
