# API Health Monitor

An automated API testing project. Every 6 hours, GitHub runs a Postman test suite against 6 public APIs and saves the results. A live dashboard shows which APIs are up, how fast they respond, and their uptime history.

**Live dashboard:** https://sowndaryacrgowda-wq.github.io/api-health-monitor/

![Dashboard screenshot](screenshots/dashboard.png)

## How it works

1. **Postman collection** (`postman/api-health-collection.json`) holds 7 requests with automated tests.
2. **GitHub Actions** (`.github/workflows/monitor.yml`) runs the collection with **Newman** (Postman's command-line runner) every 6 hours, on every push, and on demand.
3. **A Node.js script** (`scripts/build-report.js`) turns each run into a record in `data/history.json`, keeping the last 300 runs.
4. **The dashboard** (`index.html`) reads that file and shows the latest status, response times, and uptime. It is hosted on GitHub Pages.

## APIs monitored

| API | Check |
|---|---|
| PokeAPI | Get a Pokémon, and confirm an invalid name returns 404 |
| ISS Location API | Valid latitude and longitude |
| Open-Meteo | Current temperature is returned |
| Dog CEO | Random image returned with status success |
| JSONPlaceholder | Correct post returned |
| Cat Fact | Non-empty fact returned |

## Tests on every request

- Status code is the expected value
- Response time is under the limit
- Response body has the expected fields and values
- A deliberate negative test: PokeAPI must return 404 for a name that does not exist

## Run it yourself

```
npm install -g newman
newman run postman/api-health-collection.json
```

You can also import the collection file into Postman with **Import**.

## Tech used

Postman, Newman, GitHub Actions, Node.js, JavaScript, HTML/CSS, GitHub Pages

## What I learned

- Writing automated API tests with Postman scripts
- Running tests from the command line with Newman
- Scheduling and automating tests with GitHub Actions (CI)
- Handling failures: a down API shows as failing instead of crashing the dashboard
- Publishing results with GitHub Pages
