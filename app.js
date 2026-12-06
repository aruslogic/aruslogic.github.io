(() => {
  const html = document.documentElement;
  const languageButton = document.getElementById("lang-toggle");
  const toast = document.getElementById("toast");
  const shareButton = document.getElementById("share-site");
  const contactButton = document.getElementById("save-contact");
  let language = "en";

  try {
    language = localStorage.getItem("aruslogic-language") === "ms" ? "ms" : "en";
  } catch (_) {}

  function notify(message) {
    toast.textContent = message;
    toast.classList.add("show");
    window.setTimeout(() => toast.classList.remove("show"), 2400);
  }

  function setLanguage(next) {
    language = next;
    html.lang = next === "ms" ? "ms" : "en";
    document.querySelectorAll("[data-en][data-ms]").forEach((element) => {
      element.innerHTML = element.dataset[next];
    });
    languageButton.textContent = next === "en" ? "BM" : "EN";
    languageButton.setAttribute(
      "aria-label",
      next === "en" ? "Tukar ke Bahasa Melayu" : "Switch to English"
    );
    try {
      localStorage.setItem("aruslogic-language", next);
    } catch (_) {}
  }

  languageButton.addEventListener("click", () => setLanguage(language === "en" ? "ms" : "en"));
  document.getElementById("year").textContent = new Date().getFullYear();

  shareButton.addEventListener("click", async () => {
    const shareData = {
      title: "ARUS LOGIC",
      text: language === "en" ? "Digital products for real work." : "Produk digital untuk kerja sebenar.",
      url: "https://aruslogic.github.io/"
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareData.url);
        notify(language === "en" ? "Website link copied." : "Pautan laman disalin.");
      } else {
        window.prompt(language === "en" ? "Copy this website link:" : "Salin pautan laman ini:", shareData.url);
      }
    } catch (error) {
      if (error.name !== "AbortError") notify(language === "en" ? "Could not share the link." : "Pautan tidak dapat dikongsi.");
    }
  });

  contactButton.addEventListener("click", () => {
    const vcard = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      "N:Rosli;Zaikeri;;;",
      "FN:Zaikeri Rosli",
      "ORG:ARUS LOGIC",
      "TITLE:Founder & Developer",
      "TEL;TYPE=CELL,VOICE:+60198176876",
      "EMAIL;TYPE=INTERNET:hello.aruslogic@gmail.com",
      "URL:https://aruslogic.github.io/",
      "END:VCARD"
    ].join("\r\n");
    const file = new Blob([vcard], { type: "text/vcard;charset=utf-8" });
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Zaikeri-Rosli-ARUS-LOGIC.vcf";
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  });

  setLanguage(language);
})();

