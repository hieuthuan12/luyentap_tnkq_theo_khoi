export default function handler(req, res) {
  // Chỉ chấp nhận phương thức POST
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, success: false, message: 'Method Not Allowed' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    const inputPassword = String(body.password || '').trim();
    const role = String(body.role || 'admin'); // 'admin' hoặc 'present'

    const adminPassword = String(process.env.ADMIN_PASSWORD || '').trim();
    const presentPassword = String(process.env.PRESENT_PASSWORD || '').trim() || adminPassword;

    if (!adminPassword && role !== 'present') {
      return res.status(500).json({
        ok: false,
        success: false,
        message: 'Chưa cấu hình biến môi trường ADMIN_PASSWORD trên Vercel.'
      });
    }

    const expectedPassword = (role === 'present') ? presentPassword : adminPassword;

    if (!expectedPassword) {
      return res.status(500).json({
        ok: false,
        success: false,
        message: 'Chưa cấu hình mật khẩu trên máy chủ Vercel.'
      });
    }

    if (inputPassword === expectedPassword) {
      return res.status(200).json({ ok: true, success: true });
    }

    return res.status(401).json({
      ok: false,
      success: false,
      message: 'Mật khẩu không chính xác!'
    });
  } catch (error) {
    return res.status(400).json({
      ok: false,
      success: false,
      message: 'Dữ liệu gửi lên không hợp lệ.'
    });
  }
}