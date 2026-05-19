# HAKC - House of Apostolic Kingdom Church Website

Welcome to the HAKC church website! This is a fully functional, professional church website built with HTML, CSS, and JavaScript.

## 🎯 Features Included

### ✅ Complete Pages
- **Home Page** - Welcome section with quick info cards
- **Services** - Service times, locations, and contact information
- **Events** - Church calendar with upcoming events
- **Sermons** - Sermon archive with video/audio options
- **Giving/Donations** - Multiple donation methods and fund tracking
- **Prayer Requests** - Submit and view prayer requests
- **Contact** - Contact form with FAQ section

### ✨ Key Features
- **Responsive Design** - Works perfectly on desktop, tablet, and mobile devices
- **Mobile Menu** - Hamburger navigation for mobile users
- **Interactive Forms** - Contact, prayer requests, and donation forms
- **Event Calendar** - Beautiful event cards with dates and descriptions
- **Sermon Archive** - Organized sermon library with metadata
- **Prayer Community** - Public prayer wall with support indicators
- **Multiple Giving Options** - Online, mobile, in-person, and bank transfer
- **FAQ Section** - Expandable FAQ items for common questions
- **Modern Styling** - Beautiful gradients, animations, and hover effects
- **Form Validation** - Basic client-side form validation

## 📁 Project Structure

```
HAKC/
├── index.html              # Home page
├── services.html           # Service times & locations
├── events.html             # Events calendar
├── sermons.html            # Sermon archive
├── donations.html          # Giving & donations
├── prayers.html            # Prayer requests
├── contact.html            # Contact & FAQ
├── css/
│   └── styles.css          # Main styling (fully responsive)
├── js/
│   └── script.js           # Interactive JavaScript
└── assets/                 # For future images, logos, etc.
```

## 🚀 Getting Started

### Option 1: View Locally
1. Open any HTML file in your web browser (e.g., `index.html`)
2. Navigate through the website using the menu
3. All features work without internet (except actual form submissions)

### Option 2: Run a Local Server (Recommended)
```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (with http-server)
npx http-server

# Using PHP
php -S localhost:8000
```
Then visit: `http://localhost:8000`

## 🎨 Customization Guide

### 1. Update Church Information
Edit the following files to replace placeholder information:

**In all HTML files:**
- Replace "123 Faith Street" with your church address
- Replace "Your City, ST 12345" with your location
- Replace "(XXX) XXX-XXXX" with your phone number
- Replace "info@hakc.church" with your email
- Update service times and locations

### 2. Change Colors/Branding
Edit `css/styles.css` - Update CSS variables at the top:
```css
:root {
    --primary-color: #1e3a8a;      /* Main blue */
    --secondary-color: #dc2626;    /* Red accent */
    --accent-color: #f59e0b;       /* Gold accent */
    --text-color: #1f2937;         /* Text color */
}
```

### 3. Add Your Logo
- Place your church logo in the `assets/` folder
- Update HTML to include: `<img src="assets/logo.png" alt="HAKC Logo">`
- Add CSS for logo styling

### 4. Update Content
- Edit sermon titles and descriptions in `sermons.html`
- Update event information in `events.html`
- Modify service details in `services.html`
- Add your church history to `index.html`

## 💳 Payment Integration (Donations)

To enable real donations, integrate a payment processor:

### Option 1: Stripe
```html
<script src="https://js.stripe.com/v3/"></script>
```
Then modify the donation form to use Stripe Elements.

### Option 2: PayPal
Add PayPal buttons to donation options:
```html
<form action="https://www.paypal.com/cgi-bin/webscr" method="post">
    <!-- PayPal form fields -->
</form>
```

### Option 3: Giving Box / Donorbox
Embed Donorbox widget:
```html
<iframe src="https://donorbox.org/embed/hakc" ...></iframe>
```

**Recommended:** Use Donorbox or Give.org - they're free and church-friendly!

## 🎥 Adding Media

### Videos/Audio
1. Upload sermon videos to YouTube or Vimeo
2. Replace video placeholders with embed codes:
```html
<iframe width="560" height="315" 
    src="https://www.youtube.com/embed/VIDEO_ID" 
    frameborder="0" allowfullscreen></iframe>
```

### Images
1. Create folder: `assets/images/`
2. Add high-quality images
3. Reference in HTML: `<img src="assets/images/photo.jpg">`

## 📧 Email Forms

Currently, forms log to console. For real email:

### Option 1: FormSubmit.co (Free)
```html
<form action="https://formsubmit.co/your-email@hakc.church" method="POST">
```

### Option 2: EmailJS
```javascript
emailjs.init("YOUR_PUBLIC_KEY");
emailjs.send("service_id", "template_id", templateParams);
```

### Option 3: Backend Service
Create a simple backend (PHP, Node.js, Python) to handle emails.

**Recommended:** FormSubmit.co for simplicity

## 🌐 Hosting Options

### Free Hosting:
- **Netlify** - Free tier, easy deployment, HTTPS included
- **Vercel** - Optimized for static sites
- **GitHub Pages** - Free with GitHub repository
- **Cloudflare Pages** - Fast and reliable

### Affordable Hosting:
- **Bluehost** - $2.95/month (church friendly)
- **GoDaddy** - $3.99/month
- **Namecheap** - Affordable and reliable

### How to Deploy on Netlify (Free):
1. Create GitHub repository
2. Push your HAKC folder to GitHub
3. Connect GitHub to Netlify
4. Deploy with one click!

## 📱 SEO Optimization

Add meta tags to `<head>` in each HTML:
```html
<meta name="description" content="Welcome to HAKC - House of Apostolic Kingdom Church">
<meta name="keywords" content="church, worship, prayer, community">
<meta name="author" content="HAKC">
<meta property="og:title" content="HAKC - House of Apostolic Kingdom Church">
<meta property="og:description" content="Join us for worship, prayer, and community">
<meta property="og:image" content="assets/og-image.png">
```

## 🔒 Security Tips

1. **Never store sensitive data client-side**
2. **Use HTTPS** for production
3. **Validate all form inputs** (already done for basic validation)
4. **Sanitize user data** before processing
5. **Use environment variables** for API keys

## ✨ Enhancement Ideas

- [ ] Add church calendar (Google Calendar integration)
- [ ] Live stream integration (YouTube Live)
- [ ] Member directory/login area
- [ ] Volunteer sign-up forms
- [ ] Event RSVP system
- [ ] Automated email confirmations
- [ ] Social media feeds
- [ ] Testimonial carousel
- [ ] Photo gallery
- [ ] Blog/News section
- [ ] Push notifications
- [ ] Mobile app version

## 🐛 Troubleshooting

### Forms not working?
- Check browser console (F12) for errors
- Ensure JavaScript is enabled
- For email forms, set up a backend or use FormSubmit.co

### Styling issues on mobile?
- Clear browser cache
- Check viewport meta tag is present
- Test in multiple browsers

### Images not loading?
- Verify image paths are correct
- Check file exists in assets folder
- Ensure proper file permissions

## 📞 Support & Resources

### Useful Tools:
- **Color Picker:** https://colorpicker.com
- **Google Fonts:** https://fonts.google.com
- **Icon Library:** https://fontawesome.com
- **Responsive Tester:** https://responsivedesignchecker.com

### Learning Resources:
- MDN Web Docs: https://developer.mozilla.org
- W3Schools: https://www.w3schools.com
- CSS Tricks: https://css-tricks.com

## 📄 License

This church website template is free to use and modify for HAKC. Customize it as needed!

## 🙏 Next Steps

1. **Update Information** - Replace all placeholder text with real HAKC data
2. **Add Media** - Upload your logo, church photos, and sermon videos
3. **Test Forms** - Set up email integration for contact forms
4. **Choose Hosting** - Select a hosting provider (Netlify recommended)
5. **Set Up Giving** - Integrate payment processor for donations
6. **Launch** - Deploy to production and share with your congregation!

## 💡 Tips for Success

- Keep content updated regularly
- Post sermons/events immediately after they happen
- Encourage prayer requests to build community
- Feature testimonies and success stories
- Use high-quality images and video
- Mobile-first approach (mobile users are majority)
- Regular backups of website content

---

**Thank you for choosing HAKC! May this website serve your church community well. God bless!** 🙏

Built with ❤️ for churches
