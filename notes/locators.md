# Locators – Short Notes

A **locator** = how Playwright finds an element on the page.
Every action has 2 parts:  **find it** (locator)  +  **do it** (action)

```js
await page.getByPlaceholder('Username').fill('standard_user');
//         └──── 1. find ─────────┘ └──── 2. do ───────┘
```

---

## Which locator to use? (try top to bottom)

| # | Locator | Use when HTML has... | Example |
|---|---------|----------------------|---------|
| 1 | `getByRole` ⭐ best | a button, link, heading, checkbox... | `page.getByRole('button', { name: 'Login' })` |
| 2 | `getByLabel` | `<label>Email</label>` for an input | `page.getByLabel('Email')` |
| 3 | `getByPlaceholder` | `placeholder="Username"` | `page.getByPlaceholder('Username')` |
| 4 | `getByText` | visible text | `page.getByText('Products')` |
| 5 | `getByAltText` | image `alt="..."` | `page.getByAltText('Sauce Labs Backpack')` |
| 6 | `getByTestId` | `data-testid="..."` (or `data-test` after config change) | `page.getByTestId('username')` |
| 7 | `locator()` CSS / XPath ⚠️ last choice | id, class, structure | `page.locator('#user-name')` |

---

## HTML → Role cheat sheet

| HTML | Role |
|------|------|
| `<button>`, `<input type="submit">` | `button` |
| `<a href>` | `link` |
| `<input type="text">`, `<textarea>` | `textbox` |
| `<input type="checkbox">` | `checkbox` |
| `<input type="radio">` | `radio` |
| `<select>` | `combobox` |
| `<h1>`–`<h6>` | `heading` |
| `<img>` | `img` |

---

## 4 ways to find a locator

1. **Inspect** – right-click element in Chrome → Inspect → read the HTML
2. **Codegen** – `npx playwright codegen https://www.saucedemo.com` → click around, code is written for you
3. **VS Code** – Testing 🧪 → Playwright → **Pick locator** → click an element
4. **Debug** – `npx playwright test --debug` → type a locator in the Locator box → see it highlighted

> Use codegen to **find** locators, then copy only the locator into your own clean code.

---

## SauceDemo login page – my findings

| Element | HTML | Locator |
|---------|------|---------|
| Username box | `<input placeholder="Username" data-test="username" id="user-name">` | `page.getByPlaceholder('Username')` |
| Password box | `<input placeholder="Password" data-test="password" id="password">` | `page.getByPlaceholder('Password')` |
| Login button | `<input type="submit" value="Login" data-test="login-button">` | `page.getByRole('button', { name: 'Login' })` |
| Error message | `<h3 data-test="error">Epic sadface: ...</h3>` | `page.locator('[data-test="error"]')` |

---

## Remember

- ✅ Prefer what the **user sees** (role, label, text) – does not break when CSS changes
- ⚠️ Avoid long CSS / XPath like `div > div:nth-child(2) > input` – breaks easily
- 🔒 **Strict mode**: if a locator matches **more than 1** element, `click()` throws an error → make it more specific
- 🔁 A locator is searched again **every time** you use it, so it works after the page changes

---

## Interview Q&A

**Q: Which locator do you prefer?**
A: `getByRole` first – finds elements like a user sees them, stable when CSS/HTML changes. `getByTestId` is also very stable. CSS/XPath only as last choice.

**Q: How do you find locators quickly?**
A: Chrome DevTools (Inspect), Playwright codegen, Pick locator in VS Code / Inspector.

**Q: What if a locator matches many elements?**
A: Playwright strict mode throws an error. Make it more specific, e.g. `.filter({ hasText: '...' })` or search inside a parent element.
