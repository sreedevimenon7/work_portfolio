# How to Update Your Portfolio Using Google Gemini or ChatGPT

Your entire website's text, resume bullets, metrics, and AI prototypes live in **one single file**:

`src/data/portfolioData.js`

You **never** need to edit layout, CSS, or React components to update your content.

---

## 3-Step Update Workflow (60 Seconds)

1. Open `src/data/portfolioData.js` and copy its entire contents.
2. Paste it into **Google Gemini** or **ChatGPT** along with one of the prompts below.
3. Copy the updated file back into `src/data/portfolioData.js` and save.

---

## Ready-to-Use Prompts

### Add a New AI Prototype
> Here is my `portfolioData.js` file. Add a new AI prototype to the `prototypes` array called **"[Prototype Name]"** in the category **"AI Agents & Product Ops"** (or "Generative AI & Vision" / "Spatial & 3D Commerce"). It solves [problem] by [solution]. Keep all descriptions generic and brand-free. Return **ONLY** the complete updated `portfolioData.js` file.

### Tailor Your Headline & Bio for a Specific Job (e.g., Healthcare AI)
> Here is my `portfolioData.js` file. Tailor my `profile.role`, `profile.tagline`, and `profile.availabilityBadge` for a **Director of Healthcare AI Product** role, emphasizing my Texas Medicaid and AI prototyping experience. Return **ONLY** the complete updated `portfolioData.js` file.

### Add Your LinkedIn URL or Update Contact Info
> Here is my `portfolioData.js` file. Set `profile.linkedinUrl` to `https://linkedin.com/in/your-handle`. Return **ONLY** the complete updated `portfolioData.js` file.

---

## Preview & Build Locally

```bash
npm run dev     # Preview live in your browser
npm run build   # Build production files for GitHub Pages (dist/)
```
