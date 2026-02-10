# DCR Tracker - Daily Construction Reports Website

A comprehensive web application for tracking daily construction activities, generating reports, and analyzing project progress.

## Features

### 📝 Daily Entry
- Complete data capture for all construction activities
- Weather tracking
- Workforce and labor hours
- Equipment usage tracking
- Work progress monitoring
- Materials delivered
- Safety incidents and inspections
- Delays and issues
- Site visitors
- Custom fields for project-specific data

### 📊 Reports
- View all daily reports in chronological order
- Generate weekly and monthly summary reports
- Automated statistics and insights
- Date range filtering

### 📈 Analytics
- Interactive charts and graphs
- Progress tracking over time
- Resource usage visualization (labor vs equipment hours)
- Statistical summaries

## File Structure

```
dcr-tracker/
├── index.html          # Main HTML file
├── styles.css          # All CSS styles
├── app.js              # JavaScript functionality
└── README.md           # This file
```

## Quick Start

### Option 1: Local Testing
1. Download all files to a folder
2. Open `index.html` in any web browser
3. Start entering daily reports!

### Option 2: Deploy to a Web Server

#### Deploy to GitHub Pages (Free):
1. Create a new GitHub repository
2. Upload all files (index.html, styles.css, app.js)
3. Go to Settings → Pages
4. Select "main" branch as source
5. Your site will be live at `https://yourusername.github.io/repository-name`

#### Deploy to Netlify (Free):
1. Sign up at [netlify.com](https://www.netlify.com)
2. Drag and drop your folder into Netlify
3. Your site goes live instantly with a custom URL

#### Deploy to Vercel (Free):
1. Sign up at [vercel.com](https://vercel.com)
2. Import your project from GitHub or upload files
3. Deploy with one click

#### Deploy to Your Own Web Hosting:
1. Upload all three files to your web server via FTP
2. Access via your domain (e.g., www.yourdomain.com/dcr)

## Data Storage

The application uses **browser local storage** to save all your data. This means:
- ✅ Data persists between sessions
- ✅ No internet connection required after initial load
- ✅ Complete privacy - data never leaves your device
- ⚠️ Data is browser-specific (clearing browser data will delete reports)
- ⚠️ For production use, consider adding backend database integration

## Browser Compatibility

Works on all modern browsers:
- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

Works on:
- 📱 Mobile phones
- 📱 Tablets
- 💻 Desktops
- 💻 Laptops

## Customization

### Changing Colors
Edit `styles.css` and modify the CSS variables at the top:
```css
:root {
    --primary: #FF6B35;      /* Orange accent color */
    --secondary: #004E89;    /* Blue header color */
    --accent: #FFD23F;       /* Yellow highlights */
    /* ... etc */
}
```

### Adding More Form Fields
Edit `index.html` and add form fields following the existing pattern in the "Daily Entry" section.

### Modifying Charts
Edit `app.js` in the `loadAnalytics()` function to customize chart types, colors, and data.

## Future Enhancements

Consider adding:
- PDF export functionality
- Excel export
- Email reports
- Photo uploads
- Backend database (Firebase, MongoDB, etc.)
- User authentication
- Multi-project support
- Cloud sync
- Offline Progressive Web App (PWA) capabilities

## Support

For issues or questions:
1. Check that all three files are in the same folder
2. Ensure you're using a modern browser
3. Check browser console for errors (F12)

## License

Free to use and modify for your construction projects!

---

**Made for construction professionals to simplify daily reporting and project tracking.**