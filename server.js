require('dotenv').config();
const express = require('express');
const twilio = require('twilio');
const app = express();
app.use(express.urlencoded({ extended: false }));

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

// ── Paste the brain from the chatbot here ──
// (detectLang, detectIntent, processMsg, MENU, RESPONSES, etc.)
// All that logic from the HTML file goes here as-is

const sessions = {};

app.post('/webhook', async (req, res) => {
  const from = req.body.From;
  const body = req.body.Body || '';

  if (!sessions[from]) sessions[from] = { state:'idle', items:[], address:'', phone:'' };

  const lang  = detectLang(body);
  const reply = processMsg(body, sessions[from], lang);

  await client.messages.create({
    from: 'whatsapp:' + process.env.TWILIO_WHATSAPP_NUMBER,
    to:   from,
    body: reply
  });

  res.sendStatus(200);
});

app.listen(process.env.PORT, () =>
  console.log('Bot running on port ' + process.env.PORT)
);