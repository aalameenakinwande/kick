const puppeteer = require('puppeteer');

async function checkReactApp(url) {
    const browser = await puppeteer.launch({ headless: true });
    const page = await browser.newPage();
    
    // Listen for JavaScript console errors
    page.on('console', msg => {
        if (msg.type() === 'error') {
            console.error(`JS Error: ${msg.text()} on ${url}`);
        }
    });

    // Go to the React page and check for console errors or broken components
    const response = await page.goto(url, { waitUntil: 'networkidle2' });
    if (!response.ok()) {
        console.error(`Page load error: ${response.status()} on ${url}`);
    }

    // Check for broken links in React app
    const links = await page.$$eval('a', anchors => anchors.map(a => a.href));
    for (let link of links) {
        try {
            const res = await page.goto(link);
            if (!res.ok()) {
                console.error(`Broken link found: ${link}`);
            }
        } catch (err) {
            console.error(`Error with link: ${link}`);
        }
    }

    await browser.close();
}

// Replace this URL with your React app’s local development URL
checkReactApp('http://localhost:3000');
