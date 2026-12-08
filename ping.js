// Ping harian supaya proyek Supabase gratis tidak "tidur". Aman: tidak mengubah atau membaca data siapa pun.
const URL_SB = process.env.SUPABASE_URL || 'https://ovxqeoccveeqodlckjgm.supabase.co';
const KEY_SB = process.env.SUPABASE_KEY || 'sb_publishable_7zDW99qnP-MTLlYP_giXpA_Bgdq0AtO';

module.exports = async (req, res) => {
  let ok = 0;
  for (let i = 0; i < 3; i++) {
    try {
      const r = await fetch(URL_SB + '/rest/v1/rpc/device_banned', {
        method: 'POST',
        headers: { apikey: KEY_SB, 'Content-Type': 'application/json' },
        body: JSON.stringify({ p_device: 'ping-' + Date.now() + '-' + i })
      });
      if (r.ok) ok++;
    } catch (e) {}
  }
  res.status(ok ? 200 : 502).json({ ok, at: new Date().toISOString() });
};
