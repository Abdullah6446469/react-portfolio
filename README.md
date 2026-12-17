# Developer Portfolio (React)

[![React Portfolio CI](https://github.com/Abdullah6446469/react-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/Abdullah6446469/react-portfolio/actions/workflows/ci.yml)

Personal React portfolio application for **Abdullah Sattorov** (ML Engineer & AI Researcher) featuring animated navigation, project showcase, about section, and contact form.

## Features

- **Home & About Routes**: Animated introduction and ML/AI engineering background.
- **Portfolio Showcase (`/portfolio`)**: Dynamic project cards loaded from `src/data/portfolio.json` linking directly to ML/AI repositories.
- **Contact Form (`/contact`)**: Supports EmailJS when `REACT_APP_EMAILJS_*` environment variables are configured, with automatic `mailto:` fallback.

## Local Development

```bash
npm install
npm start
```

## Testing & Production Build

```bash
npm test -- --watchAll=false
npm run build
```
