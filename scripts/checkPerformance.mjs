import puppeteer from 'puppeteer';
import lighthouse from 'lighthouse';
import { URL } from 'url';

async function runLighthouse(url) {
    const browser = await puppeteer.launch({ headless: true });
    const { lhr } = await lighthouse(url, {
        port: (new URL(browser.wsEndpoint())).port,
        output: 'json',
        logLevel: 'info',
    });
    console.log(`Performance score: ${lhr.categories.performance.score * 100}`);
    console.log(`Accessibility score: ${lhr.categories.accessibility.score * 100}`);
    console.log(`SEO score: ${lhr.categories.seo.score * 100}`);
    await browser.close();
}

// Replace this URL with your React app’s local development URL
runLighthouse('http://localhost:3000');
