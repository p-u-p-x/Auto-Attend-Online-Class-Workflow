const puppeteer = require('puppeteer');

(async () => {
  const link = process.argv[2];

  const browser = await puppeteer.launch({
    headless: false,

    // ✅ USE YOUR REAL CHROME
    executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",

    // ✅ USE YOUR LOGGED-IN PROFILE
    userDataDir: "/Users/irfankhan/Library/Application Support/Google/Chrome",
    args: [
      "--profile-directory=Profile 1",
      "--use-fake-ui-for-media-stream"
    ],

    defaultViewport: null
  });

  const page = await browser.newPage();

  await page.goto(link, { waitUntil: 'networkidle2' });

  const wait = (ms) => new Promise(res => setTimeout(res, ms));

  // 🔥 STEP 1 — Continue in browser
  for (let i = 0; i < 20; i++) {
    const buttons = await page.$$('a, button');

    for (let btn of buttons) {
      const text = await page.evaluate(el => el.innerText, btn);

      if (text && text.toLowerCase().includes('continue')) {
        await btn.click();
        console.log("Clicked Continue");
        break;
      }
    }

    await wait(1000);
  }

  await wait(6000);

  // 🔥 STEP 2 — ENTER NAME (FIXED)
  for (let i = 0; i < 15; i++) {

    const input = await page.$('input');

    if (input) {
      await input.click({ clickCount: 3 });
      await input.type("Sajeela Noor");
      console.log("Name entered");
      break;
    }

    await wait(1000);
  }

  await wait(4000);

  // 🔇 STEP 3 — TURN OFF MIC + CAMERA
  try {
    const buttons = await page.$$('button');

    for (let btn of buttons) {
      const label = await page.evaluate(el => el.getAttribute('aria-label'), btn);

      if (label) {
        if (label.toLowerCase().includes('microphone') && !label.toLowerCase().includes('off')) {
          await btn.click();
          console.log("Mic OFF");
        }
        if (label.toLowerCase().includes('camera') && !label.toLowerCase().includes('off')) {
          await btn.click();
          console.log("Camera OFF");
        }
      }
    }
  } catch {}

  await wait(3000);

  // 🔥 STEP 4 — CLICK JOIN (STRONG)
  for (let i = 0; i < 20; i++) {

    const buttons = await page.$$('button');

    for (let btn of buttons) {
      const text = await page.evaluate(el => el.innerText, btn);

      if (text && text.toLowerCase().includes('join')) {
        await btn.click();
        console.log("Joined meeting");
        return;
      }
    }

    await wait(1000);
  }

})();