# Venuka Kalhara | Developer Portfolio

Personal portfolio website for **Venuka Kalhara**, showcasing projects, technical skills, education, and certificates. Built with React, Tailwind CSS, and Framer Motion.

## Links

- **Portfolio URL:** [venukakalhara.github.io](https://venukakalhara.github.io)
- **GitHub:** [venukakalhara](https://github.com/venukakalhara)
- **Email:** [venukakalharaofficial@gmail.com](mailto:venukakalharaofficial@gmail.com)

## Features

- Responsive layout for mobile, tablet, and desktop screens.
- Light and dark themes with a persistent theme preference.
- Animated sections and interactive background effects.
- Sections for biography, education, skills, projects, and certificates.
- Contact details and downloadable resume.

## Technology Stack

- React 18
- Tailwind CSS 3
- Framer Motion 11
- Create React App
- GitHub Pages deployment using `gh-pages`

## Getting Started

Install Node.js and npm, then clone the repository:

```bash
git clone https://github.com/venukakalhara/portfolio-venuka-kalhara.git
cd portfolio-venuka-kalhara
npm install
```

Start the development server:

```bash
npm start
```

Open [localhost:3000](http://localhost:3000) to view the website.

## Contact Form Email Setup

The contact form uses Web3Forms to forward enquiries to the email address associated with its access key.

The public form access key for **venukakalharaofficial@gmail.com** is configured in `src/data/contactConfig.js`, so deployments do not depend on an untracked local environment file. Web3Forms access keys are public identifiers, not email account passwords.

To use a different recipient, create a key at [Web3Forms](https://web3forms.com) for that email address and update the configuration. Optionally override it with `REACT_APP_WEB3FORMS_ACCESS_KEY` in `.env.local` or the hosting build environment.

Restart `npm start` after environment changes. For a deployed site, rebuild and deploy again. Submit a test enquiry and confirm it arrives in Gmail, checking Spam if necessary.

Messages include the sender's name, email, subject, mobile number, and message. Replying to the notification uses the client's email address. A successful form response confirms API acceptance; check the inbox to verify delivery.

## Production Build

```bash
npm run build
```

The production files are generated in the `build/` directory.

## Deployment

Before deploying, ensure the `homepage` value in `package.json` matches the intended GitHub Pages URL and configure GitHub Pages for the repository.

```bash
npm run deploy
```

This command builds the project and publishes the generated files using `gh-pages`.

## Project Structure

```text
public/                  Static assets, HTML template, and resume
src/
  components/            Portfolio sections and shared UI
  data/
    resumeData.js        Contact details, education, skills, and certificates
    projectsData.js      Project showcase data
  hooks/                 Custom React hooks
  images/                Image assets
  App.js                 Main application layout
  index.js               Application entry point
  index.css              Global styles and Tailwind directives
package.json             Dependencies and scripts
tailwind.config.js       Tailwind configuration
```

## Customization

- Update contact details, education, skills, and certificates in `src/data/resumeData.js`.
- Manage portfolio projects in `src/data/projectsData.js`.
- Update section content in `src/components/`.
- Replace `public/resume.pdf` with your resume.
- Update metadata in `public/index.html` and domain references in `public/sitemap.xml` and `public/robots.txt` before publishing.

See [CUSTOMIZATION_GUIDE.md](CUSTOMIZATION_GUIDE.md) for additional template customization instructions.

## Portfolio Owner

**Venuka Kalhara**  
Malabe, Sri Lanka  
[venukakalharaofficial@gmail.com](mailto:venukakalharaofficial@gmail.com)

## License

This project is licensed under the [MIT License](LICENSE). See the license file for copyright and attribution details.
