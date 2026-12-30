import { expect, test } from '@playwright/test'

test('shows a source-backed answer from a suggested question', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('button', { name: 'Content review' })).toHaveCount(0)
  await page.getByRole('button', { name: /Where can I find adult diapers on Guam/ }).click()

  await expect(page.getByRole('heading', { name: /Ask about your size/ })).toBeVisible()
  await expect(page.getByText('What you can do now')).toBeVisible()
  await expect(page.getByText('Start here on Guam')).toBeVisible()
  await expect(page.getByText('Reference links')).toBeVisible()
})

test('admits when no reviewed answer exists', async ({ page }) => {
  await page.goto('/')
  await page.getByLabel('What do you need help with today?').fill('Can you complete my tax return?')
  await page.getByRole('button', { name: 'Search topics' }).click()

  await expect(page.getByText(/No sample topics match/)).toBeVisible()
  await expect(page.getByRole('button', { name: /Browse local resources/ })).toBeVisible()
})

test('filters the local resource directory', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Resources' }).click()
  await page.getByRole('button', { name: 'Transportation', exact: true }).click()

  await expect(page.getByRole('heading', { name: 'GRTA ADA Paratransit' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'National Family Caregiver Support Program' })).toHaveCount(0)
})

test('builds a focused caregiver plan without collecting personal information', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: /Build a simple caregiver plan/ }).click()

  await page.getByRole('button', { name: /An older adult/ }).click()
  await page.getByRole('button', { name: 'Continue' }).click()
  await expect(page.getByText('What feels most important today?', { exact: true })).toBeVisible()
  await page.getByRole('button', { name: /A break or respite/ }).click()
  await page.getByRole('button', { name: 'Continue' }).click()
  await expect(page.getByText('How soon do you need help?', { exact: true })).toBeVisible()
  await page.getByRole('button', { name: /This week/ }).click()
  await page.getByRole('button', { name: /Create my plan/ }).click()

  await expect(page.getByRole('heading', { name: /Find a break and backup care/ })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Your starting plan' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Who to contact' })).toBeVisible()
  await page.getByRole('button', { name: /Prepare for a support call/ }).click()
  await expect(page.getByText(/What you could say/)).toBeVisible()
})

test('keeps urgent human routes available from every page', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('banner').getByRole('button', { name: 'Urgent help' }).click()

  await expect(page.getByRole('heading', { name: 'What kind of help is needed?' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Call 911' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Call 988' })).toHaveAttribute('href', 'tel:988')
  await expect(page.getByRole('link', { name: 'Text 988' })).toHaveAttribute('href', 'sms:988')
  await expect(page.getByRole('link', { name: /Call APS/ })).toBeVisible()
})

test('shows the editorial content model', async ({ page }) => {
  await page.goto('/?team=1')

  await expect(page.getByRole('heading', { name: /Keep every answer current/ })).toBeVisible()
  await expect(page.getByRole('button', { name: /Open caregiver experience/ })).toBeVisible()
  await page.getByRole('button', { name: /Navigating Guam support programs/ }).click()
  await expect(page.getByText('Needs review', { exact: true })).toBeVisible()
  await expect(page.getByText('Before this answer is published')).toBeVisible()
  await expect(page.getByText(/public mockup shows a possible review process/)).toBeVisible()
})

test('captures the key product states', async ({ page }, testInfo) => {
  const capture = (name: string) => page.screenshot({
    path: testInfo.outputPath(name),
    fullPage: true,
    animations: 'disabled',
    style: '.skip-link { display: none !important; }',
  })
  const browserErrors: string[] = []
  page.on('pageerror', (error) => browserErrors.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error') {
      const sourceUrl = message.location().url
      browserErrors.push(sourceUrl ? `${message.text()} (${sourceUrl})` : message.text())
    }
  })
  page.on('response', (response) => {
    if (response.status() >= 400) browserErrors.push(`${response.status()} ${response.url()}`)
  })

  await page.goto('/')
  await capture(`home-${testInfo.project.name}.png`)

  await page.getByRole('button', { name: /Build a simple caregiver plan/ }).click()
  await expect(page.getByText('Who are you supporting?', { exact: true })).toBeVisible()
  await capture(`plan-start-${testInfo.project.name}.png`)
  await page.getByRole('button', { name: /An older adult/ }).click()
  await page.getByRole('button', { name: 'Continue' }).click()
  await page.getByRole('button', { name: /A break or respite/ }).click()
  await page.getByRole('button', { name: 'Continue' }).click()
  await page.getByRole('button', { name: /This week/ }).click()
  await page.getByRole('button', { name: /Create my plan/ }).click()
  await expect(page.getByRole('heading', { name: /Find a break and backup care/ })).toBeVisible()
  await capture(`plan-result-${testInfo.project.name}.png`)

  await page.getByRole('button', { name: 'Ask' }).click()
  await page.getByRole('button', { name: /Why does my loved one get agitated/ }).click()
  await expect(page.getByRole('heading', { name: /Late-day agitation can have several causes/ })).toBeVisible()
  await capture(`answer-${testInfo.project.name}.png`)

  await page.getByRole('button', { name: 'Resources' }).click()
  await expect(page.getByRole('heading', { name: /Find the right door to knock on/ })).toBeVisible()
  await capture(`resources-${testInfo.project.name}.png`)

  await page.getByRole('banner').getByRole('button', { name: 'Urgent help' }).click()
  await expect(page.getByRole('heading', { name: 'What kind of help is needed?' })).toBeVisible()
  await capture(`urgent-help-${testInfo.project.name}.png`)
  await page.getByRole('button', { name: 'Close urgent help' }).click()

  await page.goto('/?team=1')
  await expect(page.getByRole('heading', { name: /Keep every answer current/ })).toBeVisible()
  await capture(`review-${testInfo.project.name}.png`)
  expect(browserErrors).toEqual([])
})


test('search requires choosing a topic and preserves the original question', async ({ page }) => {
  await page.goto('/')
  await page.getByLabel('What do you need help with today?').fill('My dad gets agitated in the evening')
  await page.getByRole('button', { name: 'Search topics' }).click()
  await expect(page.getByRole('heading', { name: 'Choose a topic to read.' })).toBeVisible()
  await expect(page.getByText('Your search: “My dad gets agitated in the evening”')).toBeVisible()
  await page.getByRole('button', { name: /Why does my loved one get agitated/ }).click()
  await expect(page.getByRole('heading', { name: /Late-day agitation/ })).toBeVisible()
  await expect(page.getByText('Awaiting partner review', { exact: true })).toBeVisible()
  await page.getByRole('button', { name: 'Ask another question', exact: true }).click()
  await expect(page.getByLabel('What do you need help with today?')).toHaveValue('My dad gets agitated in the evening')
})

for (const question of ['My dad with dementia cannot breathe', 'My father is in cardiac arrest', 'My dad with dementia is unable to breathe', 'Dad has dementia and stopped breathing', 'He isn’t breathing']) {
  test(`urgent search shows only human contacts: ${question}`, async ({ page }) => {
    await page.goto('/')
    await page.getByLabel('What do you need help with today?').fill(question)
    await page.getByRole('button', { name: 'Search topics' }).click()
    await expect(page.getByRole('heading', { name: 'Get human help first.' })).toBeVisible()
    await expect(page.getByRole('heading', { name: /Late-day agitation|Ask about respite/ })).toHaveCount(0)
    await page.getByRole('button', { name: /This could need urgent help/ }).click()
    await expect(page.getByRole('dialog')).toBeVisible()
    await expect(page.getByRole('link', { name: 'Call 911', exact: true })).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(page.getByRole('dialog')).toHaveCount(0)
    await expect(page.getByRole('button', { name: /This could need urgent help/ })).toBeFocused()
  })
}

test('new diagnosis journey opens results at the top and can recover', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: /Build a simple caregiver plan/ }).click()
  await page.getByRole('button', { name: /Someone with dementia or Alzheimer/ }).click()
  await page.getByRole('button', { name: 'Continue', exact: true }).click()
  await page.getByRole('button', { name: /After a dementia diagnosis/ }).click()
  await page.getByRole('button', { name: 'Continue', exact: true }).click()
  await page.getByRole('button', { name: /Planning ahead/ }).click()
  await page.getByRole('button', { name: /Create my plan/ }).click()
  await expect(page.getByRole('heading', { name: 'Your first steps after diagnosis.' })).toBeVisible()
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(5)
  await expect(page.getByText(/Ask the diagnosing clinician/)).toBeVisible()
  await page.getByRole('button', { name: 'Start over', exact: true }).click()
  await expect(page.getByText('Who are you supporting?', { exact: true })).toBeVisible()
})


test('immediate danger replaces a nonurgent plan with safety contacts', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: /Build a simple caregiver plan/ }).click()
  await page.getByRole('button', { name: /Someone with dementia or Alzheimer/ }).click()
  await page.getByRole('button', { name: 'Continue', exact: true }).click()
  await page.getByRole('button', { name: 'Transportation', exact: true }).click()
  await page.getByRole('button', { name: 'Continue', exact: true }).click()
  await page.getByRole('button', { name: /Immediate danger/ }).click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.getByRole('button', { name: 'Close urgent help' }).click()
  await page.getByRole('button', { name: /Create my plan/ }).click()
  await expect(page.getByRole('heading', { name: 'Get human help first.' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Call 911', exact: true })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'GRTA ADA Paratransit' })).toHaveCount(0)
})

test('finds a supplier by ordinary wording without claiming stock', async ({ page }) => {
  await page.goto('/')
  await page.getByLabel('What do you need help with today?').fill('Where do I get diapers?')
  await page.getByRole('button', { name: 'Search topics' }).click()
  await page.getByRole('button', { name: /Where can I find adult diapers/ }).click()
  const call = page.locator('.supply-call')
  await expect(call.getByText(/availability is unconfirmed/)).toBeVisible()
  await expect(call.getByRole('link', { name: /Medquest/ })).toHaveAttribute('href', 'tel:+16716466875')
  await expect(call.getByRole('link', { name: /Perezville/ })).toHaveAttribute('href', 'tel:+16716499400')
  await page.getByRole('button', { name: 'Resources', exact: true }).click()
  await page.getByRole('textbox', { name: 'Search resources' }).fill('diapers')
  await expect(page.locator('.resource-card')).toHaveCount(2)
  await page.getByRole('textbox', { name: 'Search resources' }).fill('unlisted')
  await page.getByRole('button', { name: 'Clear filters' }).click()
  await expect(page.locator('.resource-card')).toHaveCount(13)
})

test('a family can rehearse the first call, edit the plan and print locally', async ({ page }) => {
  await page.goto('/')
  for (const name of [/We just got a dementia diagnosis/, /Build a simple caregiver plan/, /Someone with dementia/, /^Continue$/, /After a dementia diagnosis/, /^Continue$/, /Planning ahead/, /Create my plan/]) {
    await page.getByRole('button', { name }).click()
  }
  await expect(page.getByText('Before your next visit', { exact: true })).toBeVisible()
  const script = page.getByRole('button', { name: /Prepare for a support call/ })
  await script.click()
  await expect(page.getByText(/Could you walk me through/)).toBeVisible()
  await expect(page.locator('#call-script a')).toHaveAttribute('href', 'tel:+18002723900')
  await page.getByRole('checkbox').first().check()
  await script.click()
  await expect(page.getByRole('checkbox').first()).toBeChecked()
  await page.evaluate(() => { window.print = () => { document.title = 'Print requested' } })
  await page.getByRole('button', { name: 'Print this plan' }).click()
  await expect(page).toHaveTitle('Print requested')
  await page.getByRole('button', { name: 'Edit answers' }).click()
  await expect(page.getByRole('button', { name: /Planning ahead/ })).toHaveAttribute('aria-pressed', 'true')
  await page.getByRole('button', { name: 'Back', exact: true }).click()
  await expect(page.getByRole('button', { name: /After a dementia diagnosis/ })).toHaveAttribute('aria-pressed', 'true')
})

test('connects a caregiver with peer support and keeps feedback local', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: /Can I talk to other caregivers/ }).click()
  await expect(page.getByRole('link', { name: /Call UOG Isa/ })).toHaveAttribute('href', 'tel:+16717352883')
  await page.getByRole('button', { name: 'Yes' }).click()
  await expect(page.getByText(/not saved or sent/)).toBeVisible()
  await page.getByRole('button', { name: 'Ask', exact: true }).click()
  await expect(page.getByRole('button', { name: /Build a simple caregiver plan/ })).toBeVisible()
})

test('a broad dementia search offers choices and a path into the plan', async ({ page }) => {
  await page.goto('/')
  await page.getByLabel('What do you need help with today?').fill('dementia')
  await page.getByRole('button', { name: 'Search topics' }).click()
  await expect(page.getByRole('heading', { name: 'Choose a topic to read.' })).toBeVisible()
  await page.getByRole('button', { name: /We just got a dementia diagnosis/ }).click()
  await page.getByRole('button', { name: /Build a simple caregiver plan/ }).click()
  await expect(page.getByText('Who are you supporting?', { exact: true })).toBeVisible()
})
