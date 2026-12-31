/* ============================================================================
   NEXSIA SITE CONFIG  —  the ONE file you edit to update affiliate links.
   ============================================================================

   HOW TO UPDATE AN AFFILIATE LINK (no coding needed):
   1. Find the tool in the AFFILIATE_LINKS list below.
   2. Replace the "#" (or old URL) inside the quotes with your real link.
   3. Save. That's it — the link updates everywhere that tool appears on the site.

   Example — after you get approved for OpusClip, change:
        opusclip:  "#",
   to:
        opusclip:  "https://opus.pro/?via=yourname",

   Leave a link as "#" until you're approved for that program — the button
   will still show, it just won't go anywhere yet.
   ============================================================================ */

const AFFILIATE_LINKS = {
  opusclip:    "#",   // Rewardful  → opus.pro
  vidiq:       "#",   // Impact     → vidiq.com
  tubebuddy:   "#",   // (program may be closed — verify)
  elevenlabs:  "#",   // PartnerStack → elevenlabs.io
  descript:    "#",   // descript.com
  jasper:      "#",   // jasper.ai
  pictory:     "#",   // pictory.ai
  outlierkit:  "#",   // outlierkit.com
  murf:        "#",   // PartnerStack → murf.ai
  vidyo:       "#",   // vidyo.ai
  copyai:      "#",   // copy.ai
  capcut:      "#",   // capcut.com
  canva:       "#",   // (often closed — verify)
  // --- Sales funnels & all-in-one (high-ticket recurring) ---
  clickfunnels: "#",  // clickfunnels.com — ~30% recurring
  kajabi:       "#",  // kajabi.com — ~30% recurring
  gohighlevel:  "#",  // gohighlevel.com — ~40% recurring
  teachable:    "#",  // teachable.com — verify current program
  systeme:      "#",  // systeme.io — verify current program
  skool:        "#",  // skool.com — 40% recurring
  circle:       "#",  // circle.so — verify current program
  adcreative:   "#",  // adcreative.ai — verify current program
  // --- Email marketing ---
  mailchimp:     "#",  // mailchimp.com — verify current program
  kit:           "#",  // kit.com — verify current program (formerly ConvertKit)
  activecampaign: "#", // activecampaign.com — verify current program
  getresponse:    "#", // getresponse.com — verify current program
  // --- Web hosting ---
  hostinger:   "#",  // hostinger.com — verify current program
  siteground:  "#",  // siteground.com — verify current program
  bluehost:    "#",  // bluehost.com — verify current program
  cloudways:   "#",  // cloudways.com — Slab (up to $125/sale) or Hybrid ($30 + 7% lifetime recurring), 90-day cookie
  // --- AI video generators ---
  sora:        "#",  // openai.com — access via ChatGPT Plus/Pro (no separate affiliate program)
  kling:       "#",  // klingai.com — verify current program
  veo:         "#",  // gemini.google.com / Flow — access via Google AI Pro/Ultra (no separate affiliate program)
  runway:      "#",  // runwayml.com — verify current program
  higgsfield:  "#",  // higgsfield.ai — verify current program
  openart:     "#",  // openart.ai — verify current program
  // --- VPN & Security ---
  nordvpn:     "#",  // nordvpn.com — verify current program
  expressvpn:  "#",  // expressvpn.com — verify current program
  surfshark:   "#",  // surfshark.com — verify current program
  protonvpn:   "#",  // protonvpn.com — verify current program
  cyberghost:  "#",  // cyberghost.com — verify current program
  // --- AI Customer Support & Chatbots ---
  zendesk:     "#",  // zendesk.com — verify current program
  freshdesk:   "#",  // freshworks.com — verify current program
  tidio:       "#",  // tidio.com — verify current program
  crisp:       "#",  // crisp.chat — verify current program
  gorgias:     "#",  // gorgias.com — verify current program
  manychat:    "#",  // manychat.com — verify current program
  intercom:    "#",  // intercom.com — no confirmed public affiliate program as of 2026
};

/* ============================================================================
   GOOGLE ANALYTICS  —  paste your Measurement ID below to turn on tracking.
   ============================================================================

   HOW TO GET IT (2 minutes, free):
   1. Go to analytics.google.com and create a free account + property.
   2. Add a "Web" data stream for your site — it gives you a Measurement ID
      that looks like  G-XXXXXXXXXX
   3. Paste it between the quotes below, replacing the empty string.

   Once set, this automatically:
     • counts visits to every page
     • logs a "select_content" event every time someone clicks an affiliate
       button — tagged with the TOOL name and the PAGE it was clicked from
   Leave it as "" to keep analytics off (nothing breaks; it just won't track).
   ============================================================================ */

const GA4_MEASUREMENT_ID = "";   // e.g. "G-XXXXXXXXXX"

/* ============================================================================
   Everything below is machinery — you don't need to touch it.
   ============================================================================ */

/* Apply affiliate links: any <a data-aff="opusclip"> gets the URL above,
   opens in a new tab, and is tagged rel="sponsored nofollow noopener". */
function applyAffiliateLinks() {
  document.querySelectorAll("a[data-aff]").forEach(function (a) {
    var key = a.getAttribute("data-aff");
    var url = AFFILIATE_LINKS[key];
    if (url && url !== "#") {
      a.setAttribute("href", url);
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "sponsored nofollow noopener");
    } else {
      a.setAttribute("href", "#");           // not approved yet
      a.setAttribute("aria-disabled", "true");
    }
  });
}

/* Load Google Analytics (only if a Measurement ID is set above). */
function initAnalytics() {
  if (!GA4_MEASUREMENT_ID) return;                 // analytics off until you add an ID
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA4_MEASUREMENT_ID;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", GA4_MEASUREMENT_ID);
}

/* Log every affiliate button click to GA4, tagged with the tool + page. */
function trackAffiliateClicks() {
  document.querySelectorAll("a[data-aff]").forEach(function (a) {
    a.addEventListener("click", function () {
      if (!GA4_MEASUREMENT_ID || typeof window.gtag !== "function") return;
      window.gtag("event", "affiliate_click", {
        tool: a.getAttribute("data-aff"),          // e.g. "opusclip"
        page: document.title,                       // which page they clicked from
        path: window.location.pathname              // e.g. /opusclip-review.html
      });
    });
  });
}

/* Mobile menu: toggles the .nav-open class on the topbar nav. */
function initMobileMenu() {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".topbar nav");
  if (!toggle || !nav) return;

  // Lock the page body's scroll while the mobile menu is open, so a touch
  // gesture inside the menu can never be mistaken for scrolling the page
  // behind it -- this is the fix for "menu sometimes won't scroll".
  var scrollY = 0;
  function lockBodyScroll() {
    scrollY = window.scrollY;
    document.body.style.position = "fixed";
    document.body.style.top = "-" + scrollY + "px";
    document.body.style.left = "0";
    document.body.style.right = "0";
    document.body.style.width = "100%";
  }
  function unlockBodyScroll() {
    document.body.style.position = "";
    document.body.style.top = "";
    document.body.style.left = "";
    document.body.style.right = "";
    document.body.style.width = "";
    window.scrollTo(0, scrollY);
  }

  function closeMenu() {
    nav.classList.remove("nav-open");
    toggle.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    unlockBodyScroll();
  }

  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("nav-open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.classList.toggle("is-open", open);
    if (open) {
      lockBodyScroll();
    } else {
      unlockBodyScroll();
    }
  });
  // close the menu when a real link (not a dropdown trigger) is tapped
  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });
}

/* Mega-menu dropdowns: works as click-to-open on both desktop and mobile,
   since hover-only menus are unusable on touch devices. */
function initMegaMenu() {
  var items = document.querySelectorAll(".nav-item.has-drop");
  if (!items.length) return;

  function closeAll(except) {
    items.forEach(function (item) {
      if (item !== except) {
        item.classList.remove("open");
        var trig = item.querySelector(".nav-trig");
        if (trig) trig.setAttribute("aria-expanded", "false");
        var mega = item.querySelector(".mega");
        if (mega) { mega.style.left = ""; mega.style.transform = ""; }
      }
    });
  }

  // Keeps an open mega-menu fully on-screen: measures where CSS placed it,
  // then nudges it left/right with an explicit pixel `left` so it never
  // spills past the viewport edge, regardless of where its trigger sits
  // or how wide the panel is. Only applies to the desktop/tablet layout,
  // where .mega is position:absolute — the mobile accordion is static.
  function positionMega(item) {
    var mega = item.querySelector(".mega");
    if (!mega) return;
    mega.style.left = "";
    mega.style.transform = "";
    if (getComputedStyle(mega).position !== "absolute") return;
    var margin = 12;
    var rect = mega.getBoundingClientRect();
    var overflowRight = rect.right - (window.innerWidth - margin);
    var overflowLeft = margin - rect.left;
    var shift = overflowRight > 0 ? -overflowRight : (overflowLeft > 0 ? overflowLeft : 0);
    if (shift === 0) return;
    var parentRect = item.getBoundingClientRect();
    var newLeft = (rect.left - parentRect.left) + shift;
    mega.style.transform = "none";
    mega.style.left = newLeft + "px";
  }

  items.forEach(function (item) {
    var trig = item.querySelector(".nav-trig");
    if (!trig) return;
    trig.addEventListener("click", function (e) {
      e.stopPropagation();
      var isOpen = item.classList.contains("open");
      closeAll(item);
      item.classList.toggle("open", !isOpen);
      trig.setAttribute("aria-expanded", !isOpen ? "true" : "false");
      if (!isOpen) positionMega(item);
    });
  });

  // clicking a real link inside a mega-menu should close the dropdown
  // (the outer mobile-menu handler already closes the whole nav for these)
  document.querySelectorAll(".mega a").forEach(function (link) {
    link.addEventListener("click", function () {
      closeAll(null);
    });
  });

  // click outside any dropdown closes it
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".nav-item.has-drop")) closeAll(null);
  });

  // escape key closes any open dropdown
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeAll(null);
  });
}

/* Injects the shared header and footer partials into every page, so the
   nav/footer markup lives in one place (header.html / footer.html) instead
   of being duplicated across every page. Falls back silently if a page has
   no placeholder (e.g. during local file:// testing without a server) --
   the page still works, it just won't have chrome injected. */
function injectPartials() {
  var headerSlot = document.getElementById("site-header");
  var footerSlot = document.getElementById("site-footer");
  var tasks = [];

  if (headerSlot) {
    tasks.push(
      fetch("header.html")
        .then(function (r) { return r.ok ? r.text() : ""; })
        .then(function (html) { headerSlot.outerHTML = html; })
        .catch(function () {})
    );
  }
  if (footerSlot) {
    tasks.push(
      fetch("footer.html")
        .then(function (r) { return r.ok ? r.text() : ""; })
        .then(function (html) { footerSlot.outerHTML = html; })
        .catch(function () {})
    );
  }
  return Promise.all(tasks);
}

/* Site search index: every real page's <title> (minus " | Nexsia") and
   filename, used by the header search box. Keep in sync when adding or
   renaming pages -- there's no build step to generate this automatically. */
var SITE_PAGES = [
  {t:"About Nexsia — Why We Compare Software Honestly",u:"about.html"},
  {t:"ActiveCampaign Review 2026: Pricing, Features, Pros & Cons",u:"activecampaign-review.html"},
  {t:"AdCreative.ai Review 2026: Worth It for Ad Creatives?",u:"adcreative-review.html"},
  {t:"Affiliate Disclosure",u:"affiliate-disclosure.html"},
  {t:"Background Remover — Free, Private, No Upload",u:"background-remover.html"},
  {t:"Best AI Copywriting & Ad Tools 2026: Jasper vs Copy.ai vs AdCreative.ai",u:"best-ai-copywriting-tools.html"},
  {t:"Best AI Customer Support Chatbots 2026: Zendesk vs Intercom vs Gorgias",u:"best-ai-customer-support-chatbots.html"},
  {t:"Best AI Tools for YouTubers in 2026 (Tested & Compared)",u:"best-ai-tools-for-youtubers.html"},
  {t:"Best AI Video Generators 2026: Veo 3 vs Kling vs Runway vs Sora",u:"best-ai-video-generators.html"},
  {t:"Best Email Marketing Software 2026: Mailchimp vs Kit vs ActiveCampaign",u:"best-email-marketing-software.html"},
  {t:"Best Sales Funnel Software 2026: ClickFunnels vs Kajabi vs GoHighLevel",u:"best-sales-funnel-software.html"},
  {t:"Best VPN Services 2026: NordVPN vs Surfshark vs ExpressVPN",u:"best-vpn-services.html"},
  {t:"Best Web Hosting 2026: Hostinger vs SiteGround vs Bluehost",u:"best-web-hosting.html"},
  {t:"Bluehost Review 2026: Pricing, Features, Pros & Cons",u:"bluehost-review.html"},
  {t:"Bluehost vs SiteGround 2026: Which Web Host Wins?",u:"bluehost-vs-siteground.html"},
  {t:"ClickFunnels Review 2026: Pricing, Features, Pros & Cons",u:"clickfunnels-review.html"},
  {t:"ClickFunnels vs GoHighLevel 2026: Funnels vs All-in-One",u:"clickfunnels-vs-gohighlevel.html"},
  {t:"ClickFunnels vs Kajabi 2026: Which One Fits Your Business?",u:"clickfunnels-vs-kajabi.html"},
  {t:"ClickFunnels vs Systeme.io 2026: Which Funnel Builder Wins?",u:"clickfunnels-vs-systeme.html"},
  {t:"Cloudways Review 2026: Pricing, Features, Pros & Cons",u:"cloudways-review.html"},
  {t:"Cloudways vs Bluehost 2026: Which Web Host Wins?",u:"cloudways-vs-bluehost.html"},
  {t:"Cloudways vs Hostinger 2026: Which Web Host Wins?",u:"cloudways-vs-hostinger.html"},
  {t:"Cloudways vs SiteGround 2026: Which Web Host Wins?",u:"cloudways-vs-siteground.html"},
  {t:"Contact Us",u:"contact.html"},
  {t:"Copy.ai Review 2026: GTM Platform or Overpriced Writer?",u:"copyai-review.html"},
  {t:"Crisp Review 2026: Pricing, Hugo AI & Verdict",u:"crisp-review.html"},
  {t:"Crisp vs Intercom 2026: Workspace Pricing vs Premium Messaging",u:"crisp-vs-intercom.html"},
  {t:"CyberGhost Review 2026: Huge Server Count, Pricing & Verdict",u:"cyberghost-review.html"},
  {t:"Descript Review 2026: Best AI Video Editor for Creators?",u:"descript-review.html"},
  {t:"Descript vs CapCut 2026: Best Editor for YouTubers?",u:"descript-vs-capcut.html"},
  {t:"ElevenLabs Review 2026: Best AI Voice for Creators?",u:"elevenlabs-review.html"},
  {t:"ElevenLabs vs Murf 2026: Best AI Voice for YouTubers?",u:"elevenlabs-vs-murf.html"},
  {t:"ExpressVPN Review 2026: Lightway Speed, Pricing & Verdict",u:"expressvpn-review.html"},
  {t:"ExpressVPN vs CyberGhost 2026: Premium Polish vs Budget",u:"expressvpn-vs-cyberghost.html"},
  {t:"ExpressVPN vs ProtonVPN 2026: Polish vs Free & Audited",u:"expressvpn-vs-protonvpn.html"},
  {t:"ExpressVPN vs Surfshark 2026: Polish vs Unlimited Devices",u:"expressvpn-vs-surfshark.html"},
  {t:"Favicon Generator — Every Size, Free & Private",u:"favicon-generator.html"},
  {t:"Freshdesk Review 2026: Pricing, Freddy AI & Verdict",u:"freshdesk-review.html"},
  {t:"Freshdesk vs Gorgias 2026: General Helpdesk vs Ecommerce",u:"freshdesk-vs-gorgias.html"},
  {t:"Freshdesk vs Intercom 2026: Value vs Live Chat Polish",u:"freshdesk-vs-intercom.html"},
  {t:"GetResponse Review 2026: Pricing, Features, Pros & Cons",u:"getresponse-review.html"},
  {t:"GetResponse vs ActiveCampaign 2026: Which Email Platform Wins?",u:"getresponse-vs-activecampaign.html"},
  {t:"GetResponse vs Mailchimp 2026: Which Email Platform Wins?",u:"getresponse-vs-mailchimp.html"},
  {t:"GoHighLevel Review 2026: Pricing, Features, Pros & Cons",u:"gohighlevel-review.html"},
  {t:"Gorgias Review 2026: Pricing, AI Agent & Verdict",u:"gorgias-review.html"},
  {t:"Higgsfield AI Review 2026: Pricing, Soul ID & Verdict",u:"higgsfield-review.html"},
  {t:"Hostinger Review 2026: Pricing, Features, Pros & Cons",u:"hostinger-review.html"},
  {t:"Hostinger vs Bluehost 2026: Which Web Host Wins?",u:"hostinger-vs-bluehost.html"},
  {t:"Hostinger vs SiteGround 2026: Which Web Host Wins?",u:"hostinger-vs-siteground.html"},
  {t:"Image Compressor — Free, Private, No Upload",u:"image-compressor.html"},
  {t:"Image Converter — JPG, PNG & WebP, Free & Private",u:"image-converter.html"},
  {t:"Image Resizer — Free, Private, No Upload",u:"image-resizer.html"},
  {t:"Intercom Review 2026: Pricing, Fin AI & Verdict",u:"intercom-review.html"},
  {t:"Intercom vs Gorgias 2026: SaaS Messaging vs Ecommerce",u:"intercom-vs-gorgias.html"},
  {t:"Nexsia — Honest App Comparisons for Online Businesses",u:"index.html"},
  {t:"Jasper Review 2026: Is the AI Writer Worth It for Creators?",u:"jasper-review.html"},
  {t:"Jasper vs Copy.ai 2026: Best AI Writer for Creators?",u:"jasper-vs-copyai.html"},
  {t:"JPG to PDF — Free, Private Converter (No Upload)",u:"jpg-to-pdf.html"},
  {t:"Kajabi Review 2026: Pricing, Features, Pros & Cons",u:"kajabi-review.html"},
  {t:"Kajabi vs Teachable 2026: Which Course Platform Wins?",u:"kajabi-vs-teachable.html"},
  {t:"Kit (ConvertKit) Review 2026: Pricing, Features, Pros & Cons",u:"kit-review.html"},
  {t:"Kit vs ActiveCampaign 2026: Which Email Platform Wins?",u:"kit-vs-activecampaign.html"},
  {t:"Kling AI Review 2026: Pricing, Features, Is It Worth It?",u:"kling-review.html"},
  {t:"Kling AI vs Higgsfield 2026: Direct Model vs Character Platform",u:"kling-vs-higgsfield.html"},
  {t:"Kling AI vs Runway 2026: Value vs Editing Platform",u:"kling-vs-runway.html"},
  {t:"Kling AI vs Veo 3 2026: Value vs Native Audio",u:"kling-vs-veo.html"},
  {t:"Mailchimp Review 2026: Pricing, Features, Pros & Cons",u:"mailchimp-review.html"},
  {t:"Mailchimp vs ActiveCampaign 2026: Which Email Platform Wins?",u:"mailchimp-vs-activecampaign.html"},
  {t:"Mailchimp vs Kit 2026: Which Email Platform Wins?",u:"mailchimp-vs-kit.html"},
  {t:"ManyChat Review 2026: Pricing, Instagram DMs & Verdict",u:"manychat-review.html"},
  {t:"ManyChat vs Intercom 2026: Social Automation vs In-App Messaging",u:"manychat-vs-intercom.html"},
  {t:"ManyChat vs Tidio 2026: Social DM Automation vs Live Chat",u:"manychat-vs-tidio.html"},
  {t:"Merge PDF — Combine PDFs Free, No Upload",u:"merge-pdf.html"},
  {t:"NordVPN Review 2026: Fastest VPN? Pricing, Speed & Verdict",u:"nordvpn-review.html"},
  {t:"NordVPN vs CyberGhost 2026: Speed Leader vs Budget Servers",u:"nordvpn-vs-cyberghost.html"},
  {t:"NordVPN vs ExpressVPN 2026: Speed & Scale vs Polish",u:"nordvpn-vs-expressvpn.html"},
  {t:"NordVPN vs ProtonVPN 2026: Speed vs Free & Audited Privacy",u:"nordvpn-vs-protonvpn.html"},
  {t:"NordVPN vs Surfshark 2026: Speed vs Unlimited Devices",u:"nordvpn-vs-surfshark.html"},
  {t:"OpenArt Review 2026: The All-in-One AI Creative Platform, Tested",u:"openart-review.html"},
  {t:"OpenArt vs Higgsfield 2026: The Closest Real Rivalry, Compared",u:"openart-vs-higgsfield.html"},
  {t:"OpenArt vs Kling AI 2026: All-in-One Platform vs Value Video Model",u:"openart-vs-kling.html"},
  {t:"OpenArt vs Runway 2026: All-in-One Platform vs Editing Platform",u:"openart-vs-runway.html"},
  {t:"OpenArt vs Sora 2026: All-in-One Platform vs a Product in Decline",u:"openart-vs-sora.html"},
  {t:"OpenArt vs Veo 3 2026: All-in-One Platform vs Single Model",u:"openart-vs-veo.html"},
  {t:"OpusClip Review 2026: Features, Pricing, Pros & Cons",u:"opusclip-review.html"},
  {t:"OpusClip vs Vidyo.ai 2026: Best AI Clipping Tool?",u:"opusclip-vs-vidyo.html"},
  {t:"OutlierKit Review 2026: YouTube Outlier Research Tool",u:"outlierkit-review.html"},
  {t:"PDF to JPG — Convert PDF Pages to Images Free",u:"pdf-to-jpg.html"},
  {t:"Pictory Review 2026: Turn Scripts & Blogs into Video",u:"pictory-review.html"},
  {t:"Privacy Policy",u:"privacy.html"},
  {t:"ProtonVPN Review 2026: Free Plan, Audited Privacy & Verdict",u:"protonvpn-review.html"},
  {t:"ProtonVPN vs CyberGhost 2026: Free & Audited vs Server Count",u:"protonvpn-vs-cyberghost.html"},
  {t:"QR Code Generator — Free, Private, No Upload",u:"qr-code-generator.html"},
  {t:"Remove PDF Pages — Delete & Reorder, Free & Private",u:"remove-pdf-pages.html"},
  {t:"Review Methodology — How We Test AI Tools",u:"review-methodology.html"},
  {t:"Rotate PDF — Free, Private, No Upload",u:"rotate-pdf.html"},
  {t:"Runway Review 2026: Gen-4.5, Pricing & Is It Worth It?",u:"runway-review.html"},
  {t:"Runway vs Higgsfield 2026: Editing Platform vs AI Characters",u:"runway-vs-higgsfield.html"},
  {t:"SiteGround Review 2026: Pricing, Features, Pros & Cons",u:"siteground-review.html"},
  {t:"Skool Review 2026: Pricing, Features, Pros & Cons",u:"skool-review.html"},
  {t:"Skool vs Circle 2026: Which Community Platform Wins?",u:"skool-vs-circle.html"},
  {t:"Skool vs Kajabi 2026: Which Platform Wins?",u:"skool-vs-kajabi.html"},
  {t:"Sora Review 2026: Is It Still Available? (Status Explained)",u:"sora-review.html"},
  {t:"Sora vs Higgsfield 2026: Single Model vs Multi-Model Platform",u:"sora-vs-higgsfield.html"},
  {t:"Sora vs Kling AI 2026: Photorealism vs Value",u:"sora-vs-kling.html"},
  {t:"Sora vs Runway 2026: Raw Model vs Editing Platform",u:"sora-vs-runway.html"},
  {t:"Sora vs Veo 3 2026: Which AI Video Model Should You Use?",u:"sora-vs-veo.html"},
  {t:"Split PDF — Extract Pages Free, No Upload",u:"split-pdf.html"},
  {t:"Surfshark Review 2026: Unlimited Devices, Pricing & Verdict",u:"surfshark-review.html"},
  {t:"Surfshark vs CyberGhost 2026: Unlimited Devices vs Server Count",u:"surfshark-vs-cyberghost.html"},
  {t:"Surfshark vs ProtonVPN 2026: Unlimited Devices vs Free & Audited",u:"surfshark-vs-protonvpn.html"},
  {t:"Terms of Service",u:"terms.html"},
  {t:"Tidio Review 2026: Pricing, Lyro AI & Verdict",u:"tidio-review.html"},
  {t:"Tidio vs Crisp 2026: Conversation Pricing vs Workspace Pricing",u:"tidio-vs-crisp.html"},
  {t:"Tidio vs Freshdesk 2026: Simple Widget vs Full Helpdesk",u:"tidio-vs-freshdesk.html"},
  {t:"Tidio vs Intercom 2026: Budget Widget vs Premium Messaging",u:"tidio-vs-intercom.html"},
  {t:"TubeBuddy Review 2026: Pricing, Features, Pros & Cons",u:"tubebuddy-review.html"},
  {t:"Veo 3 Review 2026: Google's AI Video Model, Tested",u:"veo-review.html"},
  {t:"Veo 3 vs Higgsfield 2026: Native Audio vs AI Characters",u:"veo-vs-higgsfield.html"},
  {t:"Veo 3 vs Runway 2026: Native Audio vs Editing Platform",u:"veo-vs-runway.html"},
  {t:"vidIQ Review 2026: Pricing, Features, Pros & Cons",u:"vidiq-review.html"},
  {t:"vidIQ vs TubeBuddy 2026: Which YouTube Tool Wins?",u:"vidiq-vs-tubebuddy.html"},
  {t:"Watermark PDF — Add Text & Page Numbers Free",u:"watermark-pdf.html"},
  {t:"Word & Character Counter — Free, Instant, No Upload",u:"word-counter.html"},
  {t:"Zendesk Review 2026: Pricing, AI Agents & Verdict",u:"zendesk-review.html"},
  {t:"Zendesk vs Freshdesk 2026: Enterprise Depth vs Value",u:"zendesk-vs-freshdesk.html"},
  {t:"Zendesk vs Gorgias 2026: Enterprise Generalist vs Ecommerce",u:"zendesk-vs-gorgias.html"},
  {t:"Zendesk vs Intercom 2026: Enterprise Scale vs Live Chat",u:"zendesk-vs-intercom.html"}
];

/* Ranks a page URL into a rough "kind" so results can be sorted with the
   most direct answer first (a tool's own review) ahead of the pages that
   merely mention it (comparisons, roundups). Shared by the header search
   box and search.html so both rank results identically. */
var SITE_SEARCH_KIND_RANK = { review: 0, best: 1, vs: 2, other: 3 };
function siteSearchKind(u) {
  if (u.indexOf("best-") === 0) return "best";
  if (u.indexOf("-vs-") !== -1) return "vs";
  if (u.indexOf("-review.html") !== -1) return "review";
  return "other";
}

/* Filters SITE_PAGES by title substring. No backend -- pure client-side
   match against page titles, which is enough for ~75 pages. Results are
   sorted so titles starting with the query beat titles that merely
   contain it, and within a tier, a tool's own review page beats roundups
   and "X vs Y" comparisons that just happen to mention it. */
function filterSitePages(query) {
  var q = query.trim().toLowerCase();
  if (!q) return [];
  var wordRe = new RegExp("\\b" + q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));

  return SITE_PAGES
    .filter(function (p) { return p.t.toLowerCase().indexOf(q) !== -1; })
    .map(function (p) {
      var titleLower = p.t.toLowerCase();
      var tier = titleLower.indexOf(q) === 0 ? 0 : (wordRe.test(titleLower) ? 1 : 2);
      return { p: p, tier: tier, kind: SITE_SEARCH_KIND_RANK[siteSearchKind(p.u)] };
    })
    .sort(function (a, b) { return a.tier - b.tier || a.kind - b.kind; })
    .map(function (x) { return x.p; });
}

/* Header search box: always visible (no click to reveal), shows a live
   preview of the top matches as you type, and sends you to search.html
   for the full result list -- via Enter or the "See all N results" link
   once there are more matches than fit here. */
function initSiteSearch() {
  var input = document.querySelector(".search-input");
  var results = document.querySelector(".search-results");
  if (!input || !results) return;

  var MAX_PREVIEW = 6;

  function renderPreview(query) {
    results.innerHTML = "";
    var q = query.trim();
    if (!q) { results.classList.remove("show"); return; }

    var matches = filterSitePages(query);
    if (!matches.length) {
      var empty = document.createElement("div");
      empty.className = "search-empty";
      empty.textContent = "No matches for “" + q + "”";
      results.appendChild(empty);
      results.classList.add("show");
      return;
    }

    matches.slice(0, MAX_PREVIEW).forEach(function (p) {
      var a = document.createElement("a");
      a.href = p.u;
      a.textContent = p.t;
      results.appendChild(a);
    });
    if (matches.length > MAX_PREVIEW) {
      var more = document.createElement("a");
      more.className = "search-view-all";
      more.href = "search.html?q=" + encodeURIComponent(q);
      more.textContent = "See all " + matches.length + " results →";
      results.appendChild(more);
    }
    results.classList.add("show");
  }

  function goToSearchPage() {
    var q = input.value.trim();
    window.location.href = "search.html" + (q ? "?q=" + encodeURIComponent(q) : "");
  }

  input.addEventListener("input", function () { renderPreview(input.value); });
  input.addEventListener("focus", function () { renderPreview(input.value); });
  input.addEventListener("keydown", function (e) {
    if (e.key === "Enter") { e.preventDefault(); goToSearchPage(); }
    if (e.key === "Escape") { results.classList.remove("show"); input.blur(); }
  });

  document.addEventListener("click", function (e) {
    if (!e.target.closest(".nav-search")) results.classList.remove("show");
  });
}

/* Sticky "Try X" bar on phones. Built from the page's own main buttons (the review
   scorecard button, or the two quick-pick buttons on a comparison page), so it always
   points at the same affiliate slots. It appears once those buttons have scrolled out
   of view and hides again near the footer. */
function initStickyCta() {
  if (!window.matchMedia || !window.matchMedia("(max-width:680px)").matches) return;
  if (!("IntersectionObserver" in window) || document.querySelector(".sticky-cta")) return;
  var single = document.querySelector(".scorecard a.cta-btn[data-aff]");
  var pair = single ? [] : Array.prototype.slice.call(document.querySelectorAll(".quickpick a[data-aff]"), 0, 2);
  var sources = single ? [single] : pair;
  if (!sources.length || (!single && sources.length < 2)) return;
  var bar = document.createElement("div");
  bar.className = "sticky-cta" + (single ? " one" : "");
  if (single) {
    var score = document.querySelector(".scorecard .sc-num");
    var lab = document.createElement("div");
    lab.className = "sc-lab";
    lab.innerHTML = "<b></b>Nexsia score";
    lab.querySelector("b").textContent = score ? score.textContent.replace(/\s+/g, "") : "";
    bar.appendChild(lab);
  }
  sources.forEach(function (src, i) {
    var a = document.createElement("a");
    ["href", "data-aff", "target", "rel", "aria-disabled"].forEach(function (k) {
      if (src.hasAttribute(k)) a.setAttribute(k, src.getAttribute(k));
    });
    a.textContent = src.textContent.replace(/\s*(\u2192|free)\s*$/i, "").replace(/\s*\u2192\s*$/, "").trim();
    if (i === 1) a.className = "alt";
    bar.appendChild(a);
  });
  document.body.appendChild(bar);
  var past = false, nearEnd = false;
  function sync() { bar.classList.toggle("on", past && !nearEnd); }
  var anchor = single ? single : document.querySelector(".quickpick");
  new IntersectionObserver(function (es) {
    var e = es[0];
    past = !e.isIntersecting && e.boundingClientRect.top < 0;
    sync();
  }).observe(anchor);
  var foot = document.querySelector("footer");
  if (foot) new IntersectionObserver(function (es) { nearEnd = es[0].isIntersecting; sync(); }).observe(foot);
}

/* Affiliate disclosure: on any page with affiliate buttons, show a short
   plain-English note directly under the header, before the first button. */
function showAffiliateNote() {
  var bar = document.querySelector(".topbar");
  if (!bar || !document.querySelector("a[data-aff]") || document.querySelector(".aff-note")) return;
  var note = document.createElement("div");
  note.className = "aff-note";
  note.innerHTML = '<div class="wrap">Nexsia is reader-supported. We may earn a commission if you buy through links on this page, at no extra cost to you. <a href="affiliate-disclosure.html">How this works</a></div>';
  bar.insertAdjacentElement("afterend", note);
}

document.addEventListener("DOMContentLoaded", function () {
  initAnalytics();
  injectPartials().then(function () {
    showAffiliateNote();
    applyAffiliateLinks();
    initStickyCta();
    trackAffiliateClicks();
    initMobileMenu();
    initMegaMenu();
    initSiteSearch();
    // let any per-page inline scripts (e.g. the jump-nav scroll-spy) know
    // the header/footer are now in the DOM and safe to measure.
    document.dispatchEvent(new CustomEvent("nexsia:chrome-ready"));
  });
});
