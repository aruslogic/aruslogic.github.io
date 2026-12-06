(() => {
  const html = document.documentElement;
  const languageButton = document.getElementById('lang-toggle');
  const toast = document.getElementById('toast');
  let activeLanguage = localStorage.getItem('aruslogic-language') || 'en';

  function setLanguage(language) {
    activeLanguage = language;
    html.lang = language === 'ms' ? 'ms' : 'en';
    document.querySelectorAll('[data-en][data-ms]').forEach((element) => {
      const value = element.dataset[language];
      if (value !== undefined) element.innerHTML = value;
    });
    languageButton.textContent = language === 'en' ? 'BM' : 'EN';
    languageButton.setAttribute('aria-label', language === 'en' ? 'Tukar ke Bahasa Melayu' : 'Switch to English');
    localStorage.setItem('aruslogic-language', language);
  }

  function notify(message) {
    toast.textContent = message;
    toast.classList.add('show');
    window.setTimeout(() => toast.classList.remove('show'), 2400);
  }

  languageButton.addEventListener('click', () => setLanguage(activeLanguage === 'en' ? 'ms' : 'en'));
  document.getElementById('year').textContent = new Date().getFullYear();
  document.getElementById('share-site').addEventListener('click', async () => {
    const shareData = { title: 'ARUS LOGIC', text: 'Smart Solutions. Real Impact.', url: 'https://aruslogic.github.io/' };
    try {
      if (navigator.share) await navigator.share(shareData);
      else if (navigator.clipboard) { await navigator.clipboard.writeText(shareData.url); notify(activeLanguage === 'en' ? 'Website link copied.' : 'Pautan laman disalin.'); }
      else window.prompt(activeLanguage === 'en' ? 'Copy this website link:' : 'Salin pautan laman ini:', shareData.url);
    } catch (error) { if (error.name !== 'AbortError') notify(activeLanguage === 'en' ? 'Could not share the link.' : 'Pautan tidak dapat dikongsi.'); }
  });
  document.getElementById('save-contact').addEventListener('click', () => {
    const vcard = [
      'BEGIN:VCARD', 'VERSION:3.0', 'N:Rosli;Zaikeri;;;', 'FN:Zaikeri Rosli',
      'ORG:ARUS LOGIC', 'TITLE:Founder & Developer', 'TEL;TYPE=CELL,VOICE:+60198176876',
      'EMAIL;TYPE=INTERNET:hello.aruslogic@gmail.com', 'URL:https://aruslogic.github.io/',
      'NOTE:Smart Solutions. Real Impact.', 'END:VCARD'
    ].join('\r\n');
    const file = new Blob([vcard], { type: 'text/vcard;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(file);
    link.download = 'Zaikeri-Rosli-ARUS-LOGIC.vcf';
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  });
  setLanguage(activeLanguage);
})();

