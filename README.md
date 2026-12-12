# CovidAnalysis

[![CI](https://github.com/maldins46/CovidAnalysis/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/maldins46/CovidAnalysis/actions/workflows/ci.yml)
[![License](https://img.shields.io/github/license/maldins46/CovidAnalysis)](LICENSE)
![Top language](https://img.shields.io/github/languages/top/maldins46/CovidAnalysis)
[![Website](https://img.shields.io/website?url=https%3A%2F%2Fmaldins46.github.io%2FCovidAnalysis%2F)](https://maldins46.github.io/CovidAnalysis/)

> **Archived project.** It is frozen at its original stack (Python 3.8, pandas 1.1.3, geopandas 0.9.0, Angular 11) and dependencies are intentionally not updated. Data is no longer refreshed: the website charts were last generated on 17 December 2022 (COVID) and 19 May 2022 (vaccinations). The data extractors are pinned to the matching commits of the source repositories, so the charts can be regenerated.

A COVID-19 dashboard for Italy, with a focus on the Marche region. A Python module extracts relevant information from Italian open data and generates charts and summary tables, and an Angular client shows the results.

**[Visit the website](https://maldins46.github.io/CovidAnalysis/)**

## Data sources

- [Open data from the Italian Protezione Civile](https://github.com/pcm-dpc/COVID-19)
- [Open data about the Italian vaccination plan](https://github.com/italia/covid19-opendata-vaccini)
- [geojson-italy](https://github.com/guglielmo/geojson-italy), used to generate the geographical charts

## Technologies

- **Chart generation:** Python 3.8, pandas, NumPy, Matplotlib, GeoPandas
- **Client:** Angular 11, Angular Material, Bootstrap 4, service worker (PWA)
- **Automation and hosting:** GitHub Actions, GitHub Pages

## How it worked

Scheduled GitHub Actions workflows ran the Python module every day and published the generated assets to the `gh-pages` branch, which also hosts the built Angular client. Each push to `main` redeployed the client and regenerated the charts. Those workflows have been removed; only the CI workflow (lint and tests) remains.

The client could also send push notifications when new data was published, through a separate backend, [CovidAnalysisServer](https://github.com/maldins46/CovidAnalysisServer). That backend is no longer deployed, so the notification button on the website now only explains what it used to do.

## Running the Python module

The code lives in `/chart-generation` and needs Python 3.8. From the project root, create a virtual environment and install the dependencies:

```bash
python3.8 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

Generate the charts (PNG) and summary tables (JSON), saved in `/charts`:

```bash
python ./chart-generation/generate_covid_charts.py
python ./chart-generation/generate_vaccine_charts.py
```

Run the tests:

```bash
python -m pytest ./chart-generation
```

Both the scripts and the tests download the pinned data snapshots from the sources above, so they need a network connection.

## Running the Angular client

The client lives in `/client`. It was built for the Node versions supported by Angular 11 (such as Node 14):

```bash
cd client
npm ci
npx ng serve
```

On Node 17 or later you will probably need `NODE_OPTIONS=--openssl-legacy-provider`; this setup has not been tested. The client reads its data from the published website, so it shows the same frozen figures.

## License

[MIT](LICENSE)
