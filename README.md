# DevStudio – MERN landing page

React (Vite) + Express + MongoDB. One Node service serves both the site and the API.

## Run on your computer
1. Create a free database at https://www.mongodb.com/atlas, copy the connection string.
2. `cp .env.example .env` and paste your connection string into `MONGO_URI`.
3. Install: `npm install` then `npm install --prefix client`
4. Two terminals: `npm run dev:server` and `npm run dev:client`
5. Open http://localhost:5173

## Make it yours
- Projects shown on the site: `client/src/data.js`
- Colors: top of `client/src/index.css`
- Company name: `Navbar.jsx`, `index.html`, `App.jsx`

## Deploy (Render.com, free)
1. Push this folder to GitHub.
2. Atlas: Network Access → allow 0.0.0.0/0.
3. Render → New → Web Service → pick your repo.
   - Build Command: `npm install && npm run build`
   - Start Command: `npm start`
   - Environment variable: `MONGO_URI` = your Atlas string
4. Deploy. Your site and API live on one URL.

Contact messages are saved in the `contacts` collection (view them in Atlas → Browse Collections).
