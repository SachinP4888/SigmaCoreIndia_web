# Sigma Core India website

`frontend/` is the React website and admin panel. `backend/` is the Next.js API with MongoDB.

## Run on your computer (Node.js 20.19+)
    npm run setup
    cp backend/.env.example backend/.env.local   # then fill it in
    npm run api     # first terminal (port 8000)
    npm run dev     # second terminal, then open http://localhost:5173

## Change things
- Products, downloads, Technology page, contact details: the admin panel.
- Other wording: frontend/src/data/content.js
- Colours: frontend/src/styles/site/base.css
