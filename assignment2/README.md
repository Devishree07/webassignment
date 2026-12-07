# Programming Assignment 2 — Online Application & Registration Form

A web application built with **HTML5**, **CSS3**, **JavaScript**, **jQuery**, and **PHP** that collects applicant details, validates input on both client and server, and renders a formatted, printable registration confirmation slip upon submission.

## Project Structure

```text
assignment2/
├── index.html      # Online application / registration form
├── submit.php      # PHP form processor & formatted confirmation slip
├── css/
│   └── styles.css  # Form, confirmation table, and print styles
├── js/
│   └── app.js      # jQuery client-side validation & character counter
├── Dockerfile      # Apache + PHP 8.2 container for cloud deployment
└── README.md       # Local run & cloud hosting instructions
```

## Run Locally (If PHP is Installed)

```powershell
cd c:\assignment\assignment2
php -S localhost:8000
```
Then open `http://localhost:8000` in your browser.

## Host on a Cloud Platform (Free Options)

Because this application uses **PHP**, choose a host that supports PHP (note: GitHub Pages only hosts static HTML/CSS/JS, not PHP).

### Option 1: Render (Docker — Recommended)
1. Push `assignment2` to a GitHub repository.
2. Go to [https://render.com](https://render.com) -> **New +** -> **Web Service**.
3. Connect your GitHub repository. Render will automatically detect the included `Dockerfile`.
4. Select the **Free** instance type and click **Create Web Service**.
5. Render will build and give you a live `https://<your-app>.onrender.com` URL.

### Option 2: InfinityFree (Classic Free PHP Hosting)
1. Sign up at [https://www.infinityfree.com](https://www.infinityfree.com) and create a free hosting account.
2. Open the **File Manager** (`htdocs/` folder).
3. Upload `index.html`, `submit.php`, `css/`, and `js/` into `htdocs/`.
4. Open your assigned subdomain URL to test the live PHP form.
