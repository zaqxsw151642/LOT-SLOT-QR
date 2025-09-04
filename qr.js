document.getElementById('promptpay-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const id = document.getElementById('id').value.trim();
  const amount = document.getElementById('amount').value.trim();
  if (!id) return;

  document.getElementById('error').innerText = '';
  document.getElementById('qrcode').innerHTML = '';

  // สร้าง QR ผ่าน API
  const amt = amount ? amount : '0';
  const imgUrl = `https://www.pp-qr.com/api/image/${encodeURIComponent(id)}/${encodeURIComponent(amt)}`;

  const img = document.createElement('img');
  img.src = imgUrl;
  img.alt = 'QR Code PromptPay';
  img.width = 240;
  img.onload = () => document.getElementById('qrcode').appendChild(img);
  img.onerror = () => {
    document.getElementById('error').innerText = 'ไม่สามารถสร้าง QR ได้ กรุณาลองใหม่';
  };
});
