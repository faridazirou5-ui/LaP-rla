// إرسال رسالة لتيليغرام مع إعادة المحاولة.
// الشبكة بين Vercel وتيليغرام تقطع أحياناً (ECONNRESET): نعاودو حتى 3 مرات قبل ما نستسلمو.
async function sendTelegram(token, chatId, text, { attempts = 3, timeoutMs = 4000 } = {}) {
  let lastError = '';
  for (let i = 1; i <= attempts; i++) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeoutMs);
    try {
      const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: chatId, text, parse_mode: 'HTML', disable_web_page_preview: true }),
        signal: ctrl.signal
      });
      if (r.ok) return { ok: true, attempts: i };
      lastError = `HTTP ${r.status} ${(await r.text()).slice(0, 200)}`;
      // 4xx (غير 429) = غلطة في التوكن ولا الشات ولا الرسالة: المعاودة ما تفيدش
      if (r.status >= 400 && r.status < 500 && r.status !== 429) break;
    } catch (e) {
      lastError = (e && e.cause && e.cause.code) || (e && e.name) || 'error';
    } finally {
      clearTimeout(timer);
    }
    if (i < attempts) await new Promise((resolve) => setTimeout(resolve, 600 * i));
  }
  return { ok: false, error: lastError };
}

module.exports = { sendTelegram };
