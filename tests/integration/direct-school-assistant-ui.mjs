import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';

const origin = process.env.PUBLIC_SITE_ORIGIN || 'http://127.0.0.1:5173';
if (!['localhost', '127.0.0.1'].includes(new URL(origin).hostname) && origin !== 'https://stu.best') throw new Error('Use local preview or the client production site');
const browser = await chromium.launch({ headless: true, executablePath: process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
const routes = ['/', '/在校學生/', '/latestnews-single/?id=212034'];
try {
  for (const width of [1440, 390]) {
    const context = await browser.newContext({ viewport: { width, height: 900 } });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    const starterQuestions = {
      en: ['How can you help me?', 'Where can I explore campus services?'],
      'zh-TW': ['你可以幫我做什麼？', '有哪些校園服務？'],
    };
    await page.route('**/api/research-assistant?resource=chat-settings', route => route.fulfill({ json: {
      publicChat: false, showModel: true, showThinking: true, model: 'gpt-6.1-terra', thinking: 'medium', workflow: 'openai', starterQuestions,
    } }));
    await page.route('**/api/affairs-assistant', route => route.fulfill({
      headers: { 'x-stu-assistant-model': 'gpt-6.1-terra', 'x-stu-assistant-thinking': 'medium' },
      json: { answer: 'The registrar contact is in the school directory.', status: 'answered', citations: [], suggestedQuestions: [] },
    }));
    const account={id:"00000000-0000-4000-8000-000000000301",email:"qa@example.invalid",aud:"authenticated",role:"authenticated",app_metadata:{provider:"google"},identities:[{provider:"google"}]};
    await page.route('**/auth/v1/user',route=>route.fulfill({json:account}));
    await page.route('**/api/affairs-conversations**',route=>route.fulfill({json:{conversations:[]}}));
    await page.goto(origin+'/');
    await page.evaluate(user=>localStorage.setItem("stu-school-affairs-auth",JSON.stringify({
      access_token:"header.payload.signature",refresh_token:"browser-fixture-refresh",
      expires_at:Math.round(Date.now()/1000)+3600,token_type:"bearer",user
    })),account);
    for (const [index,route] of routes.entries()) {
      await page.goto(origin + route, { waitUntil: 'domcontentloaded' });
      assert.equal(await page.locator('[data-stu-boot], .source-mirror').count(), 0, route);
      await page.getByRole('button', { name: '開啟 AI 校園助理' }).click();
      const panel = page.locator('#stu-assistant-panel');
      await panel.waitFor({ state: 'visible' });
      const bounds = await panel.boundingBox();
      assert.ok(bounds && bounds.x >= 0 && bounds.y >= 0 && bounds.x + bounds.width <= width + 1, `${route} ${width}: chat panel fits`);
      const assistant = page.frameLocator('iframe.stu-assistant-frame');
      await assistant.getByRole('heading', { name: 'Campus assistant', exact: true }).waitFor();
      if (index === 0) {
        await assistant.getByRole('button', { name: starterQuestions.en[0], exact: true }).waitFor();
        await assistant.getByRole('button', { name: starterQuestions.en[1], exact: true }).waitFor();
        assert.equal(await assistant.getByRole('button', { name: 'What can you help me with?', exact: true }).count(), 0);
      }
      await assistant.getByPlaceholder('Ask a school question…').fill('Registrar contact?');
      await assistant.getByRole('button', { name: 'Send', exact: true }).click();
      await assistant.getByText('The registrar contact is in the school directory.').nth(index).waitFor();
      assert.equal(await assistant.getByText('The registrar contact is in the school directory.').count(),index+1,'the tab conversation survives direct-page navigation');
      await assistant.getByPlaceholder('Ask a school question…').focus();
      await page.keyboard.press('Escape');
      await panel.waitFor({ state: 'hidden' });
      await page.getByRole('button', { name: '開啟 AI 校園助理' }).click();
      await assistant.getByText('The registrar contact is in the school directory.').last().waitFor();
      await page.getByRole('button', { name: '關閉校園助理' }).click();
      await panel.waitFor({ state: 'hidden' });
    }
    // Signing in from the embedded assistant must replace the top-level page.
    // An OAuth flow inside its iframe leaves Google blocked and the button busy.
    await page.evaluate(()=>localStorage.removeItem("stu-school-affairs-auth"));
    await page.reload();
    await page.getByRole('button', { name: '開啟 AI 校園助理' }).click();
    const chatFrame=page.frameLocator('iframe.stu-assistant-frame');
    assert.equal(await chatFrame.getByRole('textbox',{name:'Your question'}).count(),0);
    await chatFrame.getByRole('link',{name:'Sign in to use the campus assistant'}).click();
    await page.waitForURL(url=>url.pathname==='/school-affairs/login');
    assert.equal(new URL(page.url()).searchParams.get('next'),'/campus-assistant');
    await page.getByRole('button', { name: 'Continue with Google' }).waitFor();
    assert.equal(await page.locator('iframe.stu-assistant-frame').count(), 0, 'sign-in must leave the assistant frame');
    if (width === 1440) {
      // Existing tabs may already have the login page trapped in the old frame.
      await page.goto(origin + '/');
      await page.getByRole('button', { name: '開啟 AI 校園助理' }).click();
      await page.frameLocator('iframe.stu-assistant-frame').getByRole('link', { name: 'Sign in to use the campus assistant' }).waitFor();
      await page.locator('iframe.stu-assistant-frame').evaluate(frame => { frame.src = '/school-affairs/login'; });
      await page.frameLocator('iframe.stu-assistant-frame').getByRole('button', { name: 'Continue with Google' }).click();
      await page.waitForURL('**/school-affairs/login');
      await page.getByRole('button', { name: 'Continue with Google' }).waitFor();
      assert.equal(await page.locator('iframe.stu-assistant-frame').count(), 0, 'old framed login must recover into the full page');
    }
    assert.deepEqual(errors, []);
    await context.close();
  }
  console.log(JSON.stringify({ status: 'ok', routes: routes.length, viewports: [1440, 390], chatAnswered: true, escapeCloses: true, signInLeavesFrame: true, framedLoginRecovers: true, pageRemainsDirect: true }));
} finally { await browser.close(); }
