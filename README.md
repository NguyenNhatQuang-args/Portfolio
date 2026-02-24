# Portfolio Website

A modern, animated portfolio website built with React Vite and GSAP.

## Features

- ✨ Smooth scroll-based animations using GSAP
- 🎨 Modern gradient design
- 📱 Fully responsive layout
- 🎯 Sections include:
  - About Me with animated profile card
  - Technical Skills showcase
  - Projects gallery
  - Contact form with social links

## Tech Stack

- **Frontend**: React 18 with Vite
- **Animations**: GSAP (GreenSock Animation Platform)
- **Icons**: React Icons
- **Styling**: CSS3 with modern features

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Customization

### Update Your Information

1. **About Me Section** ([src/components/AboutMe.jsx](src/components/AboutMe.jsx)):
   - Replace the profile image URL
   - Update the text content
   - Modify the stats

2. **Technical Skills** ([src/components/TechnicalSkills.jsx](src/components/TechnicalSkills.jsx)):
   - Edit the `skills` object to add/remove technologies

3. **Projects** ([src/components/Projects.jsx](src/components/Projects.jsx)):
   - Update the `projects` array with your actual projects
   - Replace placeholder images and links

4. **Contact** ([src/components/Contact.jsx](src/components/Contact.jsx)):
   - Update social media links
   - Change contact information
   - Customize the contact form

## Project Structure

```
Portfolio/
├── public/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Header.css
│   │   ├── AboutMe.jsx
│   │   ├── AboutMe.css
│   │   ├── TechnicalSkills.jsx
│   │   ├── TechnicalSkills.css
│   │   ├── Projects.jsx
│   │   ├── Projects.css
│   │   ├── Contact.jsx
│   │   └── Contact.css
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── vite.config.js
```

## License

MIT License - feel free to use this template for your own portfolio!

## Credits

Built with ❤️ using React, Vite, and GSAP
