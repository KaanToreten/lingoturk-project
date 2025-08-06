const express = require('express');
const bcrypt = require('bcryptjs'); // Şifre hash'lemek için
const router = express.Router();

// @route   POST /api/auth/register
// @desc    Register a new user
// @access  Public
router.post('/register', async (req, res) => {
  // 1. Gelen istekten email ve şifreyi al
  const { email, password } = req.body;

  // Basit bir kontrol
  if (!email || !password) {
    return res.status(400).json({ msg: 'Lütfen tüm alanları doldurun.' });
  }

  try {
    // 2. Şifreyi hash'le (güvenli hale getir)
    const salt = await bcrypt.genSalt(10); // Hash'leme için bir "tuz" oluştur
    const hashedPassword = await bcrypt.hash(password, salt); // Şifreyi tuzla birlikte hash'le

    // 3. Yeni kullanıcıyı veritabanına kaydet (ŞİMDİLİK SADECE KONSOLA YAZDIRACAĞIZ)
    const newUser = {
      email: email,
      password: hashedPassword,
    };

    console.log('Yeni Kullanıcı Oluşturuldu:', newUser);

    // 4. Başarılı bir cevap gönder
    res.status(201).json({ msg: 'Kullanıcı başarıyla oluşturuldu!', user: { email: newUser.email } });

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Sunucu Hatası');
  }
});

module.exports = router; // Bu router'ı dışa aktar ki server.js'de kullanabilelim