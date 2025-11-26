## MERN App Prepared for Azure + MongoDB Atlas

This project is a minimal MERN stack application set up in two folders:

- `backend`: Node.js/Express API with MongoDB (via Mongoose), ready for MongoDB Atlas and Azure Web App deployment.  
- `frontend`: React SPA built with Vite, designed to be built with `npm run build` and then served by the backend.

### 1. Local Setup

From the project root:

```bash
cd backend
npm install

cd ../frontend
npm install
```

Create a `.env` file in `backend` (copy from the template below) and set your local MongoDB URI (or Atlas URI if you already have it):

```bash
MONGO_URI=mongodb://127.0.0.1:27017/mern_app
PORT=5000
NODE_ENV=development
```

Run backend:

```bash
cd backend
npm run dev
```

Run frontend (in another terminal):

```bash
cd frontend
npm run dev
```

The frontend (port 3000) proxies `/api` to the backend (port 5000).

### 2. Build Frontend for Production

```bash
cd frontend
npm run build
```

Copy the built files into the backend `public` folder:

```bash
mkdir -p ../backend/public
cp -r dist/* ../backend/public/
```

Now you can run just the backend, which will serve the React app:

```bash
cd ../backend
npm start
```

### 3. MongoDB Atlas & Azure (High-Level)

1. **MongoDB Atlas**
   - Create an Atlas account and free cluster.
   - Add a database user and network IP access.
   - Copy the connection string and use it as `MONGO_URI` in production.

2. **Azure Web App**
   - Create a Resource Group and Linux Web App (Node 18+) via the Azure Portal or Azure CLI.
   - Use Local Git or GitHub as a deployment source.
   - Push the `backend` folder (with `public` containing the built frontend) as your app.
   - In **Configuration → Application settings**, set `MONGO_URI` to your Atlas URI and (optionally) `NODE_ENV=production`.

Once deployed, your app will be accessible via the Azure Web App URL.


