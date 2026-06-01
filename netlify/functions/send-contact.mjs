const TELEGRAM_API_URL = 'https://api.telegram.org';

const limits = {
  companyName: 120,
  phone: 40,
  email: 254,
  projectDescription: 3000,
};

const jsonResponse = (statusCode, body) => ({
  statusCode,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
});

const clean = (value) => (typeof value === 'string' ? value.trim() : '');

function getContact(body) {
  return {
    companyName: clean(body.companyName),
    phone: clean(body.phone),
    email: clean(body.email),
    projectDescription: clean(body.projectDescription),
  };
}

function parseBody(event) {
  const contentType = event.headers?.['content-type'] || event.headers?.['Content-Type'] || '';

  if (contentType.includes('application/x-www-form-urlencoded')) {
    return Object.fromEntries(new URLSearchParams(event.body || ''));
  }

  return JSON.parse(event.body || '{}');
}

function validateContact(contact) {
  const missingField = Object.entries(contact).find(([, value]) => !value);

  if (missingField) {
    return 'Please complete every field.';
  }

  const oversizedField = Object.entries(contact).find(
    ([key, value]) => value.length > limits[key],
  );

  if (oversizedField) {
    return 'One or more fields are too long.';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email)) {
    return 'Please enter a valid email address.';
  }

  return null;
}

function formatMessage(contact) {
  return [
    'New project inquiry',
    '',
    `Company: ${contact.companyName}`,
    `Phone: ${contact.phone}`,
    `Email: ${contact.email}`,
    '',
    'Project description:',
    contact.projectDescription,
  ].join('\n');
}

async function sendTelegramMessage(contact) {
  const { TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID } = process.env;

  if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
    throw new Error('Telegram environment variables are not configured.');
  }

  const response = await fetch(`${TELEGRAM_API_URL}/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: TELEGRAM_CHAT_ID,
      text: formatMessage(contact),
    }),
  });

  if (!response.ok) {
    throw new Error(`Telegram API returned ${response.status}.`);
  }
}

export const handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return jsonResponse(405, { error: 'Method not allowed.' });
  }

  try {
    const body = parseBody(event);

    if (clean(body.botField)) {
      return jsonResponse(200, { ok: true });
    }

    const contact = getContact(body);
    const validationError = validateContact(contact);

    if (validationError) {
      return jsonResponse(400, { error: validationError });
    }

    await sendTelegramMessage(contact);

    return jsonResponse(200, { ok: true });
  } catch (error) {
    console.error('Contact message failed:', error);
    return jsonResponse(500, { error: 'Message could not be sent. Please try again.' });
  }
};
