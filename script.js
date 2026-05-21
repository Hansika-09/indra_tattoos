document.getElementById('copyBtn')?.addEventListener('click', async () => {
  const num = document.querySelector('.phone')?.textContent?.trim();
  if (!num) return;
  try {
    await navigator.clipboard.writeText(num);
    const btn = document.getElementById('copyBtn');
    const prev = btn.textContent;
    btn.textContent = 'Copied';
    setTimeout(()=> btn.textContent = prev,1500);
  } catch (e) {
    alert('Copy this number: ' + num);
  }
});
