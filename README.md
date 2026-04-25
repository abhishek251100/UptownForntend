# UpTown Lead CRM

How to run it on your computer after you unzip.

You need **Node.js** installed (get it from nodejs.org — the LTS version is fine). That also gives you `npm`.

You need a **database connection string** someone gives you, or your own from Neon (neon.tech) — it looks like a long `postgresql://...` URL. That goes in `backend/.env` as `DATABASE_URL`.

---

## Windows

1. Unzip the project.

2. Open **VS Code** → **File → Open Folder** → choose the folder **`lead-crm`** (the one that has this README and a file named `package.json`).

3. Open the terminal: **Terminal → New Terminal** (or press Ctrl + ` ).

4. If the prompt is not already inside `lead-crm`, move there, for example:
   ```bat
   cd C:\Users\YourName\Downloads\lead-crm
   ```
   (Use your real path.)

5. Create the env files from the examples:
   ```bat
   copy backend\\.env.example backend\\.env
   copy frontend\\.env.example frontend\\.env
   ```

6. Open **`backend\\.env`** in VS Code. Paste your real database URL next to `DATABASE_URL=`. Save.

7. **`frontend\\.env`** should already point at the local API. If it’s empty, make sure it has:
   ```
   VITE_API_URL=http://localhost:4000/api
   ```

8. Install and start:
   ```bat
   npm install
   npm run dev
   ```

9. When it’s running, open a browser:
   - **Site:** http://localhost:5173  
   - **CRM:** http://localhost:5173/app  

10. To stop: click the terminal and press **Ctrl+C**.

---

## Mac

1. Unzip the project.

2. Open **VS Code** → **File → Open Folder** → choose **`lead-crm`**.

3. Open the terminal: **Terminal → New Terminal** (or Ctrl + ` ).

4. If you’re not already in `lead-crm`:
   ```bash
   cd ~/Downloads/lead-crm
   ```
   (Change the path if you put the folder somewhere else.)

5. Create the env files:
   ```bash
   cp backend/.env.example backend/.env
   cp frontend/.env.example frontend/.env
   ```

6. Edit **`backend/.env`** and put your real `DATABASE_URL` in. Save.

7. Check **`frontend/.env`** has:
   ```
   VITE_API_URL=http://localhost:4000/api
   ```

8. Install and start:
   ```bash
   npm install
   npm run dev
   ```

9. In the browser:
   - **Site:** http://localhost:5173  
   - **CRM:** http://localhost:5173/app  

10. Stop with **Ctrl+C** in the terminal.

---

## Optional: fill the CRM with sample leads

With the app **not** running (or use a second terminal), from `lead-crm`:

```bash
npm run db:seed
```

Refresh the CRM page. Run it again anytime; it clears the old sample leads that use the demo email pattern and inserts fresh ones.

---

## If it breaks

- **“Cannot find package.json”** — you’re in the wrong folder. `cd` into `lead-crm`.

- **Errors about `DATABASE_URL` or database** — the URL in `backend/.env` is missing, wrong, or the machine can’t reach the internet database.

- **“Port in use”** — something else is using port 4000 or 5173. Close that program or restart the computer and try again.

- **Windows: Prisma / `EPERM` when generating** — stop `npm run dev`, then run:
  ```bash
  npm run prisma:generate -w lead-crm-server
  ```
  Then `npm run dev` again.

