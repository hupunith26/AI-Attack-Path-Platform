# AI Attack Path Platform

An AI-assisted security analysis platform that combines a Python backend, risk scoring logic, attack path modeling, and a React dashboard for visualizing findings. The project is aimed at analyzing assets and vulnerabilities, predicting attack paths, and surfacing recommendations through an interactive UI.

## Features

- Analyze assets and vulnerabilities
- Generate attack path insights
- Risk scoring and defensive recommendations
- Dashboard with charts, tables, and graph views
- Structured dataset inputs for assets and vulnerabilities

## Tech Stack

- Backend: Python
- Frontend: React, TypeScript, Chart.js, Recharts
- Data: CSV datasets for assets and vulnerabilities

## Project Structure

- `backend_api`: analysis, risk engine, routing, and attack graph logic
- `dashboard-ui`: React dashboard for visualization
- `data`: sample asset and vulnerability datasets
- `docs`: architecture notes

## Run Locally

Frontend:

```bash
cd dashboard-ui
npm install
npm start
```

Backend:

```bash
cd backend_api
python main.py
```

## Notes

- Generated screenshots and cache files are excluded from the repo.
- Add backend setup instructions and screenshots later to make the repo stronger on GitHub.
