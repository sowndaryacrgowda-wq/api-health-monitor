// Reads Newman's results and adds one entry to data/history.json
const fs = require("fs");
const FILE = "data/history.json";
const run = JSON.parse(fs.readFileSync("results/newman.json", "utf8")).run;

const checks = run.executions.map((e) => {
  const tests = e.assertions || [];
  const failed = tests.filter((t) => t.error);
  const noReply = !e.response;
  return {
    name: e.item.name,
    code: noReply ? null : e.response.code,
    ms: noReply ? null : e.response.responseTime,
    passed: tests.length - failed.length,
    total: tests.length,
    failures: failed.map((t) => t.assertion),
    up: !noReply && tests.length > 0 && failed.length === 0,
  };
});

let history = [];
try { history = JSON.parse(fs.readFileSync(FILE, "utf8")); } catch (e) {}
history.push({ time: new Date().toISOString(), checks });
history = history.slice(-300); // keep the last 300 runs
fs.mkdirSync("data", { recursive: true });
fs.writeFileSync(FILE, JSON.stringify(history));
console.log("Saved run: " + checks.filter((c) => c.up).length + "/" + checks.length + " APIs healthy");
