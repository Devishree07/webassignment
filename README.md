# Programming Assignment 1 — Multi-Page Resume & Bio-Data Website

A responsive, multi-page personal website containing a **Home** page, **Resume**, **Bio-Data**, and **Contact** page built with semantic **HTML5**, **CSS3**, **jQuery**, and **JavaScript**.

## Project Structure

```text
assignment1/
├── index.html      # Home & overview page
├── resume.html     # Academic qualifications, filterable skills, experience, projects
├── biodata.html    # Personal particulars table, definition lists, declaration
├── contact.html    # Client-side validated contact form
├── css/
│   └── styles.css  # Responsive layout, light/dark themes, print styles
├── js/
│   └── main.js     # jQuery & JS interactivity (theme toggle, skill filter, form validation)
└── README.md       # Cloud hosting instructions
```

## Hosting on a Cloud Platform (Free Options)

Because this is a static website (HTML/CSS/JS), you can host it in under 2 minutes on any of these cloud platforms:

### Option 1: Netlify Drop (Fastest — No CLI Required)
1. Go to [https://app.netlify.com/drop](https://app.netlify.com/drop) and sign in (free).
2. Drag and drop the entire `assignment1` folder onto the upload zone.
3. Netlify will immediately publish your site and give you a live `https://<site-name>.netlify.app` URL.

### Option 2: GitHub Pages
1. Create a new repository on GitHub (e.g., `resume-biodata-site`).
2. Push the contents of `assignment1` to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Add Assignment 1 Resume and Bio-data website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/resume-biodata-site.git
   git push -u origin main
   ```
3. Open **Settings -> Pages**, set **Source** to `Deploy from a branch`, choose `main` and `/ (root)`, and click **Save**.
4. Your site will be live at `https://<your-username>.github.io/resume-biodata-site/`.

### Option 3: Vercel CLI
1. Install Vercel CLI (`npm i -g vercel`) and run `vercel` inside the `assignment1` folder.
2. Follow the prompts to deploy and receive a live `.vercel.app` URL.
