// Mounts the vendored share bar (js/vendor/) on [data-share] hosts, and again
// when the visitor switches language, since the bar's labels follow <html lang>.
(function () {
  const host = document.querySelector("[data-share]");
  if (!host || !window.DustWaveShareBar) return;
  const canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) return;
  // Read the preview image by path, so it also loads on a local or preview build.
  const og = document.querySelector('meta[property="og:image"]');
  const { icons, title, titleEs, brand, background, ink, accent } = host.dataset;

  let mounted;
  function mount() {
    const lang = document.documentElement.lang;
    if (lang === mounted) return;
    mounted = lang;
    window.DustWaveShareBar.mount(
      host,
      { title: (lang === "es" && titleEs) || title, url: canonical.href },
      {
        icons,
        compact: true,
        destinations: ["facebook", "instagram", "x", "threads", "email"],
        image: { brand, background, ink, accent, src: og && new URL(og.content).pathname },
      }
    );
  }

  mount();
  new MutationObserver(mount).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
})();
