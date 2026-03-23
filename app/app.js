const express = require('express');
const client = require('prom-client');

const app = express();
const register = new client.Registry();

// Collect default system metrics
client.collectDefaultMetrics({ register });

// Custom metric
const httpRequestsTotal = new client.Counter({
  name: 'http_requests_total',
  help: 'Total number of HTTP requests',
});
register.registerMetric(httpRequestsTotal);

// App route
app.get('/', (req, res) => {
  httpRequestsTotal.inc();
  res.send('Monitoring App Running 🚀');
});

// Metrics endpoint
app.get('/metrics', async (req, res) => {
  res.set('Content-Type', register.contentType);
  res.end(await register.metrics());
});

app.listen(3000, () => {
  console.log('App running on http://localhost:3000');
});
