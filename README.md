# Sigma Core India website

React frontend, PHP API, SQLite database. To publish, see DEPLOY-HOSTINGER.md.

## Change things
- Products, downloads, Technology page, contact details: the admin panel.
- Other wording: frontend/src/data/content.js, then `npm run build` and upload frontend/dist.
- Colours: frontend/src/styles/site/base.css

## Run on your computer (needs Node.js 20.19+ and PHP 8.1+)
    npm run setup
    npm run api     # first terminal
    npm run dev     # second terminal, then open http://localhost:5173
