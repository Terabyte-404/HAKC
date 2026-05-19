# HAKC Website - Quick Start Guide

## 🚀 Get Started in 60 Seconds

### Step 1: Open the Website
1. Navigate to the HAKC folder
2. **Double-click `index.html`** to open in your browser
3. That's it! The website is ready to explore

### Step 2: Test All Features

#### Navigation
- Click menu items at the top to navigate between pages
- On mobile, click the hamburger menu (☰) for navigation

#### Forms (All Pre-Built)
1. **Contact Page** - Fill out contact form and click "Send Message"
2. **Prayer Page** - Submit a prayer request
3. **Donations Page** - Try the donation form with sample data
4. **Services Page** - View all service times and locations

#### Interactive Elements
- Click FAQ questions to expand answers
- Click "Pray" buttons on prayer requests
- Hover over cards to see animations
- Try menu on mobile (resize browser window)

---

## 📋 Checklist to Customize

Before sharing with your congregation:

- [ ] **Update Contact Info**
  - Find and replace all `(XXX) XXX-XXXX` with your phone
  - Find and replace all `info@hakc.church` with your email
  - Find and replace `123 Faith Street` with your address

- [ ] **Update Service Times**
  - Edit times in `services.html` to match your schedule
  - Update day names if needed

- [ ] **Add Church Logo**
  - Place logo image in `assets/` folder
  - Add to navbar in HTML files

- [ ] **Update Colors** (optional)
  - Edit `css/styles.css` CSS variables section
  - Test on all pages

- [ ] **Add Real Content**
  - Replace sample sermons with your actual sermons
  - Update events with real church events
  - Add actual testimonies and information

---

## 🌐 Publishing (Choose One)

### Option A: Netlify (Recommended - Free)
1. Create account at https://www.netlify.com
2. Drag & drop your HAKC folder
3. Get a free domain and HTTPS
4. Your site is live!

### Option B: GitHub Pages (Free)
1. Create GitHub account
2. Create new repository: `hakc-website`
3. Upload all HAKC files
4. Site auto-deploys to: `yourusername.github.io/hakc-website`

### Option C: Traditional Hosting
1. Buy hosting from Bluehost, GoDaddy, etc.
2. Upload files via FTP
3. Configure domain settings

---

## 🎯 Features Ready to Use

✅ **Fully Functional:**
- Multi-page website with navigation
- Responsive design (mobile/tablet/desktop)
- Contact form with validation
- Prayer request system
- Donation form
- Event calendar
- Sermon archive
- FAQ section
- Mobile navigation menu

**Just add:**
- Your church information
- Real sermon/event content
- Payment processor for donations
- Email service for forms

---

## ⚡ Quick Customization Tips

### Change Main Color
Edit line 6 of `css/styles.css`:
```css
--primary-color: #1e3a8a;  /* Change this hex code */
```

### Add Your Logo
1. Save logo.png to `assets/` folder
2. In navbar of each HTML, add:
```html
<img src="assets/logo.png" alt="Logo" style="height: 40px;">
```

### Update Church Name
Search all files for "HAKC" and replace with your church name

### Change Font
In `css/styles.css`, find:
```css
font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
```

---

## 🔧 Browser Console (Developer Tools)

To check for errors:
1. Open website
2. Press **F12** or **Right-click → Inspect**
3. Click **Console** tab
4. You'll see "HAKC Website Loaded Successfully! 🙏"

---

## 📱 Mobile Testing

### Test Responsiveness:
1. Open in browser
2. Press **F12** (Developer Tools)
3. Click device icon (top-left of DevTools)
4. Select mobile device

### Test Screen Sizes:
- Mobile: 375px wide
- Tablet: 768px wide
- Desktop: 1200px+ wide

All pages should adapt beautifully!

---

## 💾 File Structure Reminder

```
HAKC/
├── 📄 index.html           ← Home page (start here!)
├── 📄 services.html        ← Service times
├── 📄 events.html          ← Events calendar
├── 📄 sermons.html         ← Sermon archive
├── 📄 donations.html       ← Giving page
├── 📄 prayers.html         ← Prayer requests
├── 📄 contact.html         ← Contact & FAQ
├── 📁 css/
│   └── styles.css          ← All styling
├── 📁 js/
│   └── script.js           ← All interactivity
├── 📁 assets/              ← Images, logos, etc.
├── README.md               ← Full documentation
└── QUICKSTART.md           ← This file!
```

---

## 🎬 Video Tutorial (Optional)

To create tutorial content for your church:

1. **Record browser screen** showing:
   - Homepage and navigation
   - Each page's features
   - Mobile responsiveness
   - How to submit forms

2. **Share link** with congregation
3. **Embed video** on website

---

## ❓ Common Questions

**Q: Can I add a chatbot?**
A: Yes! Embed services like Drift or Intercom

**Q: Can I add live chat?**
A: Yes! Use Zendesk, LiveChat, or Intercom

**Q: Can I add analytics?**
A: Yes! Add Google Analytics code to top of each HTML

**Q: Can I add email notifications?**
A: Yes! Use Mailchimp or ConvertKit

**Q: Can I add a calendar?**
A: Yes! Embed Google Calendar via iframe

---

## 🎓 Learning Resources

- **Customize HTML:** https://www.w3schools.com/html
- **Learn CSS:** https://www.w3schools.com/css
- **JavaScript Basics:** https://www.w3schools.com/js
- **Hosting Guide:** https://www.netlify.com/docs
- **SEO Tips:** https://moz.com/beginners-guide-to-seo

---

## ✨ You're All Set!

Your HAKC website is ready! 

**Next Steps:**
1. ✅ Browse the website (open index.html)
2. ✅ Customize with your info (use README.md guide)
3. ✅ Add real content (sermons, events, etc.)
4. ✅ Set up email/payments (see README.md)
5. ✅ Deploy to hosting (Netlify recommended)
6. ✅ Share with congregation
7. ✅ Keep updated with new content

---

## 🙏 Blessing

May this website serve your church community and glorify Jesus Christ!

If you need help, refer to the full **README.md** file for detailed guides.

---

**Happy to have HAKC online! God bless your ministry!** 💜
