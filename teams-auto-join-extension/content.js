const wait = (ms) => new Promise(res => setTimeout(res, ms));

async function clickByText(textMatch) {
  const elements = document.querySelectorAll('a, button, span');

  for (let el of elements) {
    const text = el.innerText?.toLowerCase();
    if (text && text.includes(textMatch)) {
      el.click();
      console.log("Clicked:", textMatch);
      return true;
    }
  }
  return false;
}

(async function autoJoin() {

  console.log("Teams Auto Join running...");

  // STEP 1 — Continue in browser
  for (let i = 0; i < 20; i++) {
    if (await clickByText("continue")) break;
    await wait(1000);
  }

  await wait(5000);

  // ✅ STEP 2 — ENTER NAME (FIXED STRONG)
  for (let i = 0; i < 20; i++) {

    let input =
      document.querySelector('input[data-tid="prejoin-display-name-input"]') ||
      document.querySelector('input[placeholder*="name"]') ||
      document.querySelector('input');

    if (input && input.offsetParent !== null) {
      input.focus();
      input.value = "Sajeela Noor";
      input.dispatchEvent(new Event('input', { bubbles: true }));
      console.log("Name entered");
      break;
    }

    await wait(1000);
  }

  await wait(3000);

  // STEP 3 — Turn off mic & camera
  for (let i = 0; i < 10; i++) {
    const buttons = document.querySelectorAll('button');

    for (let btn of buttons) {
      const label = btn.getAttribute('aria-label')?.toLowerCase();

      if (label?.includes("microphone") && !label.includes("off")) {
        btn.click();
      }

      if (label?.includes("camera") && !label.includes("off")) {
        btn.click();
      }
    }

    await wait(1000);
  }

  // ✅ STEP 4 — JOIN (STRONG FIX)
  for (let i = 0; i < 20; i++) {

    let clicked =
      await clickByText("join now") ||
      await clickByText("join");

    if (!clicked) {
      let btn =
        document.querySelector('button[data-tid="prejoin-join-button"]') ||
        document.querySelector('button[type="submit"]');

      if (btn) {
        btn.click();
        console.log("Join clicked");
        break;
      }
    }

    if (clicked) break;

    await wait(1000);
  }

})();