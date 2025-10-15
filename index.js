// index.js
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors({ optionsSuccessStatus: 200 }));
app.use(express.static('public'));

// Home
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

// Hello (starter)
app.get('/api/hello', (req, res) => {
  res.json({ greeting: 'hello API' });
});

// ✅ FCC-required route: /api/:date?  (optional param)
app.get('/api/:date?', (req, res) => {
  const { date } = req.params;

  // No param -> current time
  if (!date) {
    const now = new Date();
    return res.json({ unix: now.getTime(), utc: now.toUTCString() });
  }

  let d;

  // All digits (allow negative): treat as UNIX (sec or ms)
  if (/^-?\d+$/.test(date)) {
    const num = Number(date);
    const ts = Math.abs(num).toString().length === 13 ? num : num * 1000;
    d = new Date(ts);
  } else {
    d = new Date(date); // ISO or parseable string
  }

  if (isNaN(d.getTime())) return res.json({ error: 'Invalid Date' });

  res.json({ unix: d.getTime(), utc: d.toUTCString() });
});

// Listen
const PORT = process.env.PORT || 3000;
const listener = app.listen(PORT, () => {
  console.log('Your app is listening on port ' + listener.address().port);
});
