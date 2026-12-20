// Only language-neutral entry points load this script.
(() => {
    const { hash, search } = location;
    const preferred = navigator.languages?.[0] || navigator.language || "en";
    const legacy = hash === "#italiano" || hash === "#english";
    const italian = legacy ? hash === "#italiano" : /^it(?:-|$)/i.test(preferred);
    const target = new URL(document.querySelector(italian
        ? 'link[hreflang="it"]' : 'link[hreflang="en"]').href);
    target.search = search;
    if (!legacy) target.hash = hash;
    location.replace(target.href);
})();
