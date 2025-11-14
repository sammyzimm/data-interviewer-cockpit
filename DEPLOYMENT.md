# Dashboard Deployment Guide

## Files Ready for Deployment

Your dashboard consists of these files (all in the `site/` directory):

```
site/
├── index.html       (12 KB) - Main HTML structure
├── styles.css       (17 KB) - All styling
├── app.js          (33 KB) - Dashboard logic
└── data.js         (161 KB) - Interview data
```

**Total Size:** ~223 KB (very lightweight!)

---

## Quick Deployment Options

### Option 1: GitHub Pages (Recommended - Free & Easy)

**Steps:**
1. Create a GitHub repository
2. Push the `site/` folder contents to the repo
3. Go to repo Settings → Pages
4. Set source to "main" branch and "/" (root) directory
5. Your site will be live at: `https://yourusername.github.io/repo-name/`

**Command to push:**
```bash
cd site/
git init
git add .
git commit -m "Deploy interviewing dashboard"
git remote add origin https://github.com/yourusername/repo-name.git
git push -u origin main
```

---

### Option 2: Netlify Drop (Fastest - Drag & Drop)

**Steps:**
1. Go to [https://app.netlify.com/drop](https://app.netlify.com/drop)
2. Drag the entire `site/` folder onto the page
3. Done! Your site is live instantly
4. You'll get a URL like: `https://random-name-123.netlify.app`

**To update:** Just drag the folder again to the same site

---

### Option 3: Vercel (Free, Fast Deploy)

**Steps:**
1. Install Vercel CLI: `npm install -g vercel`
2. Navigate to site folder: `cd site/`
3. Run: `vercel`
4. Follow prompts (login, confirm settings)
5. Done! Live at: `https://your-project.vercel.app`

**To update:**
```bash
cd site/
vercel --prod
```

---

### Option 4: Cloudflare Pages (Free, Fast Global CDN)

**Steps:**
1. Go to [https://pages.cloudflare.com/](https://pages.cloudflare.com/)
2. Sign up/login
3. Create a new project
4. Connect to your GitHub repo OR upload directly
5. Set build settings to deploy from `site/` directory
6. Done! Live at: `https://your-project.pages.dev`

---

### Option 5: Simple Python Server (Local Testing)

**For local testing or internal network:**

```bash
cd site/
python3 -m http.server 8000
```

Then open: `http://localhost:8000`

---

## File Structure for Hosting

All files must be in the **root directory** of your hosting:

```
/
├── index.html
├── styles.css
├── app.js
└── data.js
```

**Important:** 
- Don't nest them in subdirectories (unless you update paths in HTML)
- All files reference each other with relative paths
- No build step required - pure HTML/CSS/JS

---

## Updating Data

To update with fresh data:

1. Run the analysis: `python3 run_interviewing_analysis.py`
2. New `data.js` will be generated in `site/`
3. Re-deploy (depends on hosting option):
   - **GitHub Pages:** Push the updated `data.js`
   - **Netlify Drop:** Drag the folder again
   - **Vercel:** Run `vercel --prod`
   - **Cloudflare:** Push to connected repo or re-upload

---

## Security Notes

✅ **Safe to deploy publicly:**
- No API keys or secrets
- Data is already public (from Ashby reports)
- All processing happens client-side
- No backend or database required

⚠️ **Contains employee names:**
- Consider if you want this public or internal-only
- For internal: Use GitHub private repo + GitHub Pages
- For public: Consider anonymizing names in data processing

---

## Customization

**To customize branding:**
1. Edit `index.html` - Change title, header
2. Edit `styles.css` - Update colors (search for `#4285f4` to change primary color)
3. Edit `data.js` - This is auto-generated, don't edit manually

**To add authentication:**
- GitHub Pages: Use Cloudflare Access or similar
- Netlify: Enable password protection in site settings
- Vercel: Use Vercel Password Protection

---

## Troubleshooting

**Issue: Blank page**
- Check browser console for errors (F12)
- Verify all 4 files are in the same directory
- Check file permissions (should be readable)

**Issue: Old data showing**
- Clear browser cache (Ctrl+Shift+R or Cmd+Shift+R)
- Verify `data.js` was updated (check file modification time)

**Issue: Styling broken**
- Verify `styles.css` loaded (check Network tab in browser)
- Check file paths in `index.html` are correct

---

## Recommended Choice

For Shopify internal use: **GitHub Pages** (free, version controlled, easy updates)

For quick demo: **Netlify Drop** (instant, no setup)

---

Need help? The site is a static HTML page - any web hosting will work!

