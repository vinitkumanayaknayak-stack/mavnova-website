# MAVNOVA — Next.js website

A multi-page, responsive website starter for MAVNOVA with the supplied official logo, persistent dark/light theme, motion effects and separate routes.

## Run in VS Code (Windows)

1. Install Node.js LTS from https://nodejs.org/ if it is not already installed.
2. Extract this ZIP.
3. In VS Code choose **File → Open Folder** and open the `MAVNOVA-NextJS` folder.
4. Open **Terminal → New Terminal**.
5. Run these commands one at a time:

```bash
npm install
npm run dev
```

6. Open http://localhost:3000 in your browser.

Stop the local server with `Ctrl + C`.

## Pages

- `/` Home
- `/about` About MAVNOVA
- `/innovation` Innovation
- `/experiences` Experiences
- `/collaborations` Collaborations
- `/community` Community
- `/leadership` Founder / leadership
- `/contact` Contact

## Brand details included

Founder: Vinit Kumar Nayak  
LinkedIn: https://www.linkedin.com/in/vinit-kumar-nayak-638a3b363/  
Email: vinitkumanayaknayak@gmail.com  
Phone: +91 70114 08918

These are public-facing details in the Leadership and Contact pages. Change them in `lib/site.ts` if you want to use a dedicated company email/phone instead.

## Before public launch

- Confirm the phone number and personal email should be public.
- Replace any generic/aspirational copy with verified programmes, achievements and partner names.
- Add real event photos and team profiles.
- Connect a real form backend (the current contact form uses `mailto:` and does not store submissions).
- Add your domain in Vercel after deployment.

## Deploy to Vercel

Push this folder to a GitHub repository, then in Vercel choose **Add New → Project**, import the repository and deploy. Vercel detects Next.js automatically. No custom build command is needed.
