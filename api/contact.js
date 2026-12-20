const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed.' });
  const { name, email, subject, message, website } = req.body || {};
  if (website) return res.status(400).json({ error: 'Spam detected.' });
  if (![name, email, subject, message].every(v => typeof v === 'string' && v.trim())) return res.status(400).json({ error: 'All fields are required.' });
  if (name.length > 80 || email.length > 254 || subject.length > 140 || message.length > 5000) return res.status(400).json({ error: 'One or more fields exceed the allowed length.' });
  if (!emailPattern.test(email.trim())) return res.status(400).json({ error: 'Enter a valid email address.' });
  if (!process.env.RESEND_API_KEY || !process.env.CONTACT_TO_EMAIL) return res.status(500).json({ error: 'Email delivery is not configured.' });
  try {
    const response = await fetch('https://api.resend.com/emails', { method:'POST', headers:{ Authorization:`Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type':'application/json' }, body:JSON.stringify({ from:'Portfolio <onboarding@resend.dev>', to:[process.env.CONTACT_TO_EMAIL], reply_to:email.trim(), subject:`[Portfolio Query] ${subject.trim()}`, text:`Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}` }) });
    if (!response.ok) return res.status(502).json({ error:'Email provider rejected the message.' });
    return res.status(200).json({ ok:true });
  } catch { return res.status(502).json({ error:'Unable to reach the email provider.' }); }
};
