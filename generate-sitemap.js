const fs = require("fs");
const path = require("path");

// List all blog slugs with their categories
const blogPosts = [
    { category: "afroprenuership", slug: "the-secret-to-a-bestselling-book" },
    { category: "afroprenuership", slug: "how-executives-can-enhance-investor-relations-through-effective-communication" },
    { category: "afroprenuership", slug: "the-role-of-ghostwriting-in-scaling-thought-leadership" },
    { category: "afroprenuership", slug: "three-success-stories-of-entrepreneurs-who-partnered-with-ghostwriters" },
    { category: "afroprenuership", slug: "from-idea-to-publishing-what-to-expect-when-you-work-with-a-ghostwriter" },
    { category: "afroprenuership", slug: "ten-signs-youre-prepared-to-hire-a-ghostwriter" },
    { category: "afroprenuership", slug: "the-power-of-short-form-video-content-in-building-your-personal-brand" },
    { category: "afroprenuership", slug: "how-empathy-Can-help-build-you-a-stronger-brand" },
    { category: "afroprenuership", slug: "social-media-for-executives" },
    { category: "afroprenuership", slug: "human-centered-marketing" },
    { category: "afroprenuership", slug: "the-future-of-content-marketing-in-leadership-branding" },
    { category: "afroprenuership", slug: "seo-for-thought-leaders" },
    { category: "afroprenuership", slug: "why-top-executives-choose-ghostwriters" },
    { category: "afroprenuership", slug: "how-smart-executives-expand-their-influence-without-burnout" },
    { category: "afroprenuership", slug: "creating-new-business-opportunities-through-personal-branding" },
    { category: "afroprenuership", slug: "the-power-of-data-driven-communication-in-executive-decision-making" },
    { category: "afroprenuership", slug: "how-to-build-a-profitable-personal-brand-from-nothing" },
    { category: "afroprenuership", slug: "how-the-best-leaders-own-their-digital-space-using-effective-communication" },
    { category: "afroprenuership", slug: "the-executives-guide-to-high-converting-email-campaigns" },
    { category: "afroprenuership", slug: "turn-your-expertise-into-a-profitable-online-course" },
    { category: "afroprenuership", slug: "common-mistakes-leaders-make-when-building-a-personal-brand" },
    { category: "afroprenuership", slug: "why-your-personal-brand-isn’t-working-despite-your-best-efforts" },
    { category: "afroprenuership", slug: "from-story-to-impact-how-transformational-storytelling-builds-authentic-thought-leadership" },
    { category: "afroprenuership", slug: "how-to-build-a-powerful-personal-brand-without-burning-out-systems-over-stress" },
    { category: "afroprenuership", slug: "why-being-a-good-communicator-is-not-enough-for-leadership-success" },
    { category: "afroprenuership", slug: "how-to-find-your-ideal-audience-and-boost-your-brands-success" },
    { category: "afroprenuership", slug: "why-your-ads-aren’t-converting-and-how-to-fix-it-with-better-ctas" },
    { category: "afroprenuership", slug: "10-personal-branding-strategies-that-actually-work-in-2025" },
    { category: "afroprenuership", slug: "the-one-skill-that-separates-great-leaders-mastering-context-in-communication" },
    { category: "afroprenuership", slug: "from-passive-to-proactive-how-smart-brands-are-redefining-customer-engagement-in-2025" },
     { category: "afroprenuership", slug: "why-every-ceo-needs-a-personal-brand-in-2025" },
     { category: "afroprenuership", slug: "how-we-built-a-self-sustaining-content-ecosystem-for-a-US-founder" },
];


// Define static pages
const pages = [
    "/",
    "/ktn",
    "/career",
    "/contact-us",
    ...blogPosts.map(({ category, slug }) => `/ktn/${category}/${slug}`)
];

// Generate the sitemap
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    ${pages
        .map((page) => {
            return `
                <url>
                    <loc>https://kickandcosynergy.com${page}</loc>
                    <lastmod>${new Date().toISOString()}</lastmod>
                    <changefreq>weekly</changefreq>
                    <priority>0.8</priority>
                </url>
            `;
        })
        .join("")}
</urlset>`;

// Save the sitemap to the public folder
fs.writeFileSync(path.join(__dirname, "public", "sitemap.xml"), sitemap);

console.log("✅ Sitemap generated successfully!");
