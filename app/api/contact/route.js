// Sends the contact form through Resend. It never reports success unless the provider accepts the message.
const reply = (message, status) => Response.json({ message }, { status });

export async function POST(request) {
  let data;
  try {
    data = await request.json();
  } catch {
    return reply('Invalid request.', 400);
  }
  const field = (key, max) => (typeof data?.[key] === 'string' ? data[key].trim().slice(0, max) : '');
  const name = field('name', 100).replace(/[\r\n]+/g, ' ');
  const email = field('email', 200);
  const message = field('message', 4000);
  if (field('company', 100)) return reply('Your message was not sent.', 400);
  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return reply('Enter your name, a valid email and a message.', 400);
  }

  const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO || !CONTACT_FROM) {
    return reply('The contact form is not set up yet. Your message was not sent.', 503);
  }
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: CONTACT_FROM,
        to: CONTACT_TO,
        reply_to: email,
        subject: `Website message from ${name}`,
        text: `${message}\n\nFrom: ${name} <${email}>`,
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) throw new Error(`Email provider returned ${response.status}`);
  } catch (error) {
    console.error(error.message);
    return reply('Your message was not sent. Please try again later.', 502);
  }
  return reply('Thank you. Your message was sent.', 200);
}
