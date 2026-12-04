(() => {
  const RELEASES_REPO = 'ismlahmt/teleremo-web';
  const FALLBACK_REPO = 'ismlahmt/teleremo';
  const RELEASES_PAGE_URL = `https://github.com/${RELEASES_REPO}/releases`;

  // =========================================================
  // 1. i18n (TR / EN)
  // =========================================================
  const translations = {
    tr: {
      'nav.features': 'Özellikler',
      'nav.how': 'Nasıl Çalışır?',
      'nav.releases': 'Sürümler',
      'nav.faq': 'SSS',
      'nav.source': 'Kaynak Kod',
      'nav.download': 'İndir',
      'hero.eyebrow': 'Windows 10 / 11 • Yerel Wi-Fi • Açık Kaynak',
      'hero.title': 'Bilgisayarınızı <span class="text-gradient">Telefonunuzdan</span> Kontrol Edin',
      'hero.subtitle':
        'Teleremo PC Sunucusu, arka planda sessizce çalışan hafif bir Windows masaüstü uygulamasıdır. Bulut yok, reklam yok, gecikme yok — yalnızca yerel ağınızda 15 saniyelik dinamik PIN güvenliğiyle anlık kontrol.',
      'hero.downloadBtn': 'Windows İçin İndir (.exe)',
      'hero.guideBtn': 'Kurulum Rehberi',
      'hero.metaPlatform': 'NSIS Kurulum Sihirbazı (64-bit)',
      'hero.metaPort': 'Port 3000 / HTTP',
      'demo.tray': 'Sistem Tepsisi',
      'demo.pinTitle': 'Bağlantı Şifresi (PIN)',
      'demo.pinHint': '15 saniyede bir otomatik yenilenir',
      'demo.waitingPair': 'Eşleşme bekleniyor',
      'demo.paired': 'Bağlı (Token aktif)',
      'demo.enterPin': 'Ekrandaki PIN kodunu girip test edin:',
      'demo.pairBtn': 'Bağlan',
      'demo.autoFill': "Mevcut PIN'i otomatik doldur",
      'demo.wrongPin': 'Hatalı PIN! Soldaki 4 haneli kodu girin.',
      'demo.btnBack': 'Geri',
      'demo.btnFwd': 'İleri',
      'demo.btnVolDown': 'Ses -',
      'demo.btnVolUp': 'Ses +',
      'demo.resetDemo': 'Eşleşmeyi sıfırla',
      'features.tag': 'Özellikler',
      'features.title': 'PC Sunucusu Neler Sunuyor?',
      'features.subtitle': 'Yalnızca ihtiyacınız olan kontroller; gereksiz arka plan servisleri ve karmaşık ayarlar olmadan.',
      'feat.pinTitle': '15 Saniyelik Dinamik PIN',
      'feat.pinDesc':
        "Her 15 saniyede yenilenen 4 haneli güvenlik koduyla yalnızca sizin onayladığınız cihazlar eşleşebilir. Doğrulama sonrası kalıcı oturum token'ı oluşturulur.",
      'feat.discTitle': 'Otomatik Ağ Keşfi',
      'feat.discDesc':
        'IP adresi yazmanıza gerek yok. Mobil uygulama aynı Wi-Fi alt ağını tarayarak bilgisayar adını ve IP adresini saniyeler içinde bulur.',
      'feat.mediaTitle': 'Medya & YouTube Kontrolü',
      'feat.mediaDesc':
        'Oynat/duraklat, basılı tutunca seri ileri/geri sarma, Shift+N / Shift+P ile sonraki veya önceki video geçişi ve uygulama içi ses yönetimi.',
      'feat.altTabTitle': 'Smart Alt+Tab',
      'feat.altTabDesc':
        'İlk dokunuşta Alt tuşunu basılı tutar, her dokunuşta Tab ile açık pencereler arasında gezer ve 1.5 saniye sonra otomatik olarak bırakır.',
      'feat.trayTitle': 'Sistem Tepsisinde Sessiz',
      'feat.trayDesc':
        'Pencereyi kapatsanız bile sunucu kapanmaz; sağ alt görev çubuğundan minimum kaynak tüketimiyle çalışmaya devam eder.',
      'feat.updateTitle': 'Otomatik Güncelleme',
      'feat.updateDesc':
        'Yerleşik electron-updater altyapısı ile yeni sürümleri doğrudan uygulama tepsisinden kontrol edin ve tek tıkla güncel kalın.',
      'eco.tag': 'Teleremo Ekosistemi',
      'eco.title': 'Tek Mobil Uygulama, Hem PC Hem Samsung Smart TV',
      'eco.desc':
        "Teleremo mobil istemcisi yalnızca bilgisayar sunucunuzla değil, aynı ağdaki Samsung Smart TV'nizle de doğrudan haberleşebilir. Film izlerken PC'den TV'ye tek dokunuşla geçin.",
      'how.tag': 'Kurulum',
      'how.title': '4 Adımda Bağlanın',
      'how.subtitle': 'Karmaşık port yönlendirmeleri veya hesap oluşturma adımları olmadan bir dakikada hazır.',
      'how.s1Title': 'Sunucuyu İndirin',
      'how.s1Desc': 'Sürümler bölümünden <code>Teleremo Setup</code> (.exe) kurulum dosyasını indirin ve Windows bilgisayarınıza kurun.',
      'how.s2Title': 'Tepside Başlatın',
      'how.s2Desc': 'Kurulum sonrası uygulama otomatik açılır ve görev çubuğu tepsisine yerleşir. Ekranda 15 saniyelik PIN belirir.',
      'how.s3Title': "Aynı Wi-Fi'da Tarayın",
      'how.s3Desc':
        'Telefonunuzu ve PC\'nizi aynı Wi-Fi ağına bağlayın. Teleremo mobil uygulamasında "PC\'ye Bağlan → Cihaz Bul"a dokunun.',
      'how.s4Title': 'PIN Girin ve Yönetin',
      'how.s4Desc':
        'PC penceresindeki 4 haneli PIN kodunu girin. "Beni Hatırla" açıkken sonraki bağlantılar otomatik gerçekleşir.',
      'spec.engine': 'Altyapı',
      'spec.input': 'Girdi Motoru',
      'spec.port': 'Varsayılan Port',
      'spec.os': 'İşletim Sistemi',
      'rel.tag': 'İndirmeler & Sürümler',
      'rel.title': 'En Güncel Sürümü İndirin',
      'rel.subtitle': 'Tüm resmi kurulum dosyaları GitHub Releases üzerinden doğrudan sunulmaktadır.',
      'rel.loading': 'GitHub Releases bilgileri kontrol ediliyor...',
      'rel.winBtn': 'Windows Kurulum (.exe)',
      'rel.allBtn': 'Tüm Sürümler',
      'rel.historyTitle': 'Sürüm Geçmişi',
      'rel.noneTitle': 'Henüz Yayınlanmış Sürüm Yok',
      'rel.noneDesc':
        'İlk sürüm paketlendiğinde indirme bağlantıları otomatik olarak burada görünecektir. Releases sayfasından kontrol edebilirsiniz.',
      'rel.noneHistory': 'Henüz sürüm kaydı bulunmuyor.',
      'rel.badgePending': 'Releases Hazırlanıyor',
      'faq.tag': 'Sıkça Sorulan Sorular',
      'faq.title': 'Merak Edilenler',
      'faq.q1': 'İnternet bağlantısı veya hesap açmak gerekiyor mu?',
      'faq.a1':
        'Hayır. Teleremo tamamen yerel Wi-Fi ağınız üzerinde (HTTP üzerinden 3000 portundan) çalışır. Hiçbir komut internete veya harici bir sunucuya gitmez.',
      'faq.q2': 'Windows SmartScreen "Kişisel bilgisayarınız korundu" uyarısı verirse ne yapmalıyım?',
      'faq.a2':
        'Teleremo açık kaynaklı ve bağımsız geliştirilen bir uygulamadır; ticari EV kod imzalama sertifikası bulunmadığı için Windows ilk çalıştırmada uyarı gösterebilir. "Ek bilgi"ye tıklayıp "Yine de çalıştır" diyerek kuruluma devam edebilirsiniz. Tüm kaynak kodlar GitHub\'da açıktır.',
      'faq.q3': 'Telefonum bilgisayarımı ağda bulamazsa ne kontrol etmeliyim?',
      'faq.a3':
        'Telefon ve bilgisayarın aynı Wi-Fi ağına bağlı olduğundan emin olun (misafir ağı veya AP Isolation kapalı olmalıdır). Ayrıca Windows Güvenlik Duvarı\'nın Teleremo veya 3000 TCP portuna özel ağda izin verdiğini kontrol edin; gerekirse PC penceresinde görünen yerel IP adresini manuel girebilirsiniz.',
      'faq.q4': 'Pencereyi çarpıdan kapatınca sunucu kapanıyor mu?',
      'faq.a4':
        'Hayır. Pencere kapatıldığında uygulama sağ alt görev çubuğundaki sistem tepsisine gizlenir ve komutları dinlemeye devam eder. Tamamen sonlandırmak için tepsi simgesine sağ tıklayıp "Kapat"ı seçebilirsiniz.',
      'footer.desc': 'Açık Kaynak PC & Smart TV Uzaktan Kumanda Projesi',
      'footer.codeRepo': 'Kaynak Kodu (teleremo)',
      'footer.releases': 'Sürümler (Releases)',
      'footer.issues': 'Hata Bildir'
    },
    en: {
      'nav.features': 'Features',
      'nav.how': 'How It Works',
      'nav.releases': 'Releases',
      'nav.faq': 'FAQ',
      'nav.source': 'Source Code',
      'nav.download': 'Download',
      'hero.eyebrow': 'Windows 10 / 11 • Local Wi-Fi • Open Source',
      'hero.title': 'Control Your PC Directly From <span class="text-gradient">Your Phone</span>',
      'hero.subtitle':
        'Teleremo PC Server is a lightweight Windows desktop service that runs quietly in your system tray. No cloud, no ads, zero lag — instant control over your local Wi-Fi secured by a 15-second rotating PIN.',
      'hero.downloadBtn': 'Download for Windows (.exe)',
      'hero.guideBtn': 'Setup Guide',
      'hero.metaPlatform': 'NSIS Installer (64-bit)',
      'hero.metaPort': 'Port 3000 / HTTP',
      'demo.tray': 'System Tray',
      'demo.pinTitle': 'Pairing PIN Code',
      'demo.pinHint': 'Rotates automatically every 15 seconds',
      'demo.waitingPair': 'Waiting for pairing',
      'demo.paired': 'Connected (Token active)',
      'demo.enterPin': 'Enter the live PIN on the left to test:',
      'demo.pairBtn': 'Pair',
      'demo.autoFill': 'Auto-fill current PIN',
      'demo.wrongPin': 'Invalid PIN! Enter the 4-digit code shown on the left.',
      'demo.btnBack': 'Back',
      'demo.btnFwd': 'Forward',
      'demo.btnVolDown': 'Vol -',
      'demo.btnVolUp': 'Vol +',
      'demo.resetDemo': 'Reset pairing demo',
      'features.tag': 'Features',
      'features.title': 'Built for Effortless PC Control',
      'features.subtitle': 'Every essential control you need from the couch — without bloated background services.',
      'feat.pinTitle': '15-Second Dynamic PIN',
      'feat.pinDesc':
        'A 4-digit security code rotates every 15 seconds so only devices you approve can pair. Once verified, a persistent session token is issued.',
      'feat.discTitle': 'Auto Network Discovery',
      'feat.discDesc':
        'No need to memorize IP addresses. The mobile app scans your local Wi-Fi subnet and discovers your PC hostname automatically.',
      'feat.mediaTitle': 'Media & YouTube Controls',
      'feat.mediaDesc':
        'Play/Pause, hold-to-seek forward/backward, Shift+N / Shift+P for next and previous videos, plus in-app volume controls.',
      'feat.altTabTitle': 'Smart Alt+Tab',
      'feat.altTabDesc':
        'Holds Alt on the first tap, cycles open windows with Tab on each tap, and releases automatically after 1.5 seconds of inactivity.',
      'feat.trayTitle': 'Quiet System Tray App',
      'feat.trayDesc':
        'Closing the window keeps the server running in the Windows taskbar tray with minimal memory footprint.',
      'feat.updateTitle': 'Auto Updates',
      'feat.updateDesc':
        'Built-in electron-updater support lets you check for and install new releases straight from the tray menu.',
      'eco.tag': 'Teleremo Ecosystem',
      'eco.title': 'One Mobile App for Both Your PC and Samsung Smart TV',
      'eco.desc':
        'The Teleremo mobile client connects not only to your PC server, but also directly to Samsung Smart TVs on the same network.',
      'how.tag': 'Setup',
      'how.title': 'Connected in 4 Simple Steps',
      'how.subtitle': 'Ready in under a minute — no accounts, no port forwarding.',
      'how.s1Title': 'Download the Server',
      'how.s1Desc': 'Grab the <code>Teleremo Setup</code> (.exe) installer from Releases and run it on your Windows PC.',
      'how.s2Title': 'Launch in Tray',
      'how.s2Desc': 'After setup, Teleremo opens automatically and docks to your system tray, displaying a 15-second PIN.',
      'how.s3Title': 'Scan on Same Wi-Fi',
      'how.s3Desc': 'Connect your phone and PC to the same Wi-Fi. In the app, tap "Connect to PC → Find Device".',
      'how.s4Title': 'Enter PIN & Control',
      'how.s4Desc': 'Type the 4-digit PIN shown on your PC. With "Remember Me" enabled, future connections are instant.',
      'spec.engine': 'Runtime',
      'spec.input': 'Input Engine',
      'spec.port': 'Default Port',
      'spec.os': 'Operating System',
      'rel.tag': 'Downloads & Releases',
      'rel.title': 'Download the Latest Release',
      'rel.subtitle': 'All official installers are distributed directly via GitHub Releases.',
      'rel.loading': 'Checking GitHub Releases...',
      'rel.winBtn': 'Windows Installer (.exe)',
      'rel.allBtn': 'All Releases',
      'rel.historyTitle': 'Release History',
      'rel.noneTitle': 'No Published Release Yet',
      'rel.noneDesc':
        'Download links will populate here automatically as soon as the first release is published on GitHub.',
      'rel.noneHistory': 'No releases published yet.',
      'rel.badgePending': 'Release Pending',
      'faq.tag': 'FAQ',
      'faq.title': 'Frequently Asked Questions',
      'faq.q1': 'Does Teleremo require an internet connection or account?',
      'faq.a1':
        'No. Teleremo runs strictly over your local Wi-Fi network on TCP port 3000. No commands leave your local network.',
      'faq.q2': 'What if Windows SmartScreen shows a warning on the installer?',
      'faq.a2':
        'Because Teleremo is an independent open-source project without a commercial EV code-signing certificate, Windows may show SmartScreen on first run. Click "More info" → "Run anyway" to proceed. All source code is public on GitHub.',
      'faq.q3': 'What should I check if my phone cannot discover my PC?',
      'faq.a3':
        'Make sure both devices are on the same Wi-Fi subnet (guest network / AP isolation disabled) and allow Teleremo or port 3000 TCP on private networks in Windows Firewall.',
      'faq.q4': 'Does closing the window stop the server?',
      'faq.a4':
        'No. Closing the window minimizes Teleremo to the system tray so it continues listening. Right-click the tray icon and choose Quit to exit completely.',
      'footer.desc': 'Open Source PC & Smart TV Remote Control Project',
      'footer.codeRepo': 'Source Code (teleremo)',
      'footer.releases': 'Releases',
      'footer.issues': 'Report an Issue'
    }
  };

  let currentLang = localStorage.getItem('teleremo_lang') === 'en' ? 'en' : 'tr';
  let cachedReleases = null;

  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('teleremo_lang', lang);
    document.documentElement.lang = lang;

    const langToggle = document.getElementById('langToggle');
    if (langToggle) {
      langToggle.textContent = lang === 'tr' ? 'EN' : 'TR';
    }

    const dict = translations[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.innerHTML = dict[key];
      }
    });

    if (cachedReleases !== null) {
      renderReleases(cachedReleases);
    }
    updateClientStatusLabel();
  }

  // =========================================================
  // 2. Mobile Nav Toggle
  // =========================================================
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => navLinks.classList.remove('open'));
    });
  }

  const langToggleBtn = document.getElementById('langToggle');
  if (langToggleBtn) {
    langToggleBtn.addEventListener('click', () => {
      applyLanguage(currentLang === 'tr' ? 'en' : 'tr');
    });
  }

  // =========================================================
  // 3. Interactive 15s PIN & Remote Simulator
  // =========================================================
  const TOTAL_DURATION = 15000;
  const CIRCLE_LENGTH = 2 * Math.PI * 110; // ~691.15
  const progressCircle = document.getElementById('demoProgressCircle');
  const pinText = document.getElementById('demoPinText');
  const pinInput = document.getElementById('demoPinInput');
  const pairBtn = document.getElementById('demoPairBtn');
  const autoPairBtn = document.getElementById('demoAutoPairBtn');
  const pairError = document.getElementById('demoPairError');
  const pairBox = document.getElementById('demoPairBox');
  const remoteControls = document.getElementById('demoRemoteControls');
  const apiLog = document.getElementById('demoApiLog');
  const clientStatus = document.getElementById('demoClientStatus');
  const disconnectBtn = document.getElementById('demoDisconnectBtn');

  let currentPin = generatePin();
  let previousPin = '';
  let pinExpiresAt = Date.now() + TOTAL_DURATION;
  let isPaired = false;

  function generatePin() {
    return Math.floor(1000 + Math.random() * 9000).toString();
  }

  function updateClientStatusLabel() {
    if (!clientStatus) return;
    const dot = clientStatus.querySelector('.status-dot');
    const textSpan = clientStatus.querySelector('[data-i18n]');
    if (!dot || !textSpan) return;

    if (isPaired) {
      dot.classList.remove('offline');
      dot.classList.add('online');
      textSpan.setAttribute('data-i18n', 'demo.paired');
      textSpan.textContent = translations[currentLang]['demo.paired'];
    } else {
      dot.classList.remove('online');
      dot.classList.add('offline');
      textSpan.setAttribute('data-i18n', 'demo.waitingPair');
      textSpan.textContent = translations[currentLang]['demo.waitingPair'];
    }
  }

  function tickPinTimer() {
    const now = Date.now();
    if (now >= pinExpiresAt) {
      previousPin = currentPin;
      currentPin = generatePin();
      pinExpiresAt = now + TOTAL_DURATION;
    }

    const remaining = Math.max(0, pinExpiresAt - now);
    const ratio = remaining / TOTAL_DURATION;

    if (pinText) {
      pinText.textContent = currentPin;
    }

    if (progressCircle) {
      progressCircle.style.strokeDasharray = `${CIRCLE_LENGTH}`;
      progressCircle.style.strokeDashoffset = `${CIRCLE_LENGTH - ratio * CIRCLE_LENGTH}`;

      const isCritical = remaining <= 3500;
      const activeColor = isCritical ? '#ef4444' : '#10b981';
      progressCircle.style.stroke = activeColor;
      if (pinText) {
        pinText.style.color = activeColor;
        pinText.style.textShadow = isCritical
          ? '0 4px 14px rgba(239, 68, 68, 0.4)'
          : '0 4px 14px rgba(16, 185, 129, 0.35)';
      }
    }
  }

  function attemptPairing() {
    if (!pinInput) return;
    const val = pinInput.value.trim();
    if (val === currentPin || (previousPin && val === previousPin)) {
      isPaired = true;
      if (pairError) pairError.textContent = '';
      if (pairBox) pairBox.classList.add('hidden');
      if (remoteControls) remoteControls.classList.remove('hidden');
      if (apiLog) {
        apiLog.innerHTML = `<code>POST /api/verify_pin → 200 OK (Token OK)</code>`;
      }
      updateClientStatusLabel();
    } else if (pairError) {
      pairError.textContent = translations[currentLang]['demo.wrongPin'];
    }
  }

  if (pairBtn) {
    pairBtn.addEventListener('click', attemptPairing);
  }

  if (pinInput) {
    pinInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') attemptPairing();
    });
  }

  if (autoPairBtn) {
    autoPairBtn.addEventListener('click', () => {
      if (pinInput) {
        pinInput.value = currentPin;
        attemptPairing();
      }
    });
  }

  if (disconnectBtn) {
    disconnectBtn.addEventListener('click', () => {
      isPaired = false;
      if (pinInput) pinInput.value = '';
      if (pairError) pairError.textContent = '';
      if (remoteControls) remoteControls.classList.add('hidden');
      if (pairBox) pairBox.classList.remove('hidden');
      updateClientStatusLabel();
    });
  }

  document.querySelectorAll('.remote-btn[data-cmd]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cmd = btn.getAttribute('data-cmd');
      const desc = btn.getAttribute('data-desc');
      if (apiLog) {
        apiLog.innerHTML = `<code>POST /api/${cmd} → ${desc}</code>`;
      }
    });
  });

  setInterval(tickPinTimer, 100);
  tickPinTimer();

  // =========================================================
  // 4. GitHub Releases Fetcher
  // =========================================================
  function formatBytes(bytes) {
    if (!bytes || Number.isNaN(bytes)) return '';
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  function formatDate(iso) {
    if (!iso) return '—';
    const locale = currentLang === 'tr' ? 'tr-TR' : 'en-US';
    return new Date(iso).toLocaleDateString(locale, {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }

  function renderReleases(releases) {
    const versionBadge = document.getElementById('releaseVersionBadge');
    const heroDownloadBtn = document.getElementById('heroDownloadBtn');
    const latestTagPill = document.getElementById('latestTagPill');
    const latestTitle = document.getElementById('latestReleaseTitle');
    const latestDate = document.getElementById('latestReleaseDate');
    const latestNotes = document.getElementById('latestReleaseNotes');
    const winDownloadBtn = document.getElementById('winDownloadBtn');
    const winDownloadLabel = document.getElementById('winDownloadLabel');
    const apkDownloadBtn = document.getElementById('apkDownloadBtn');
    const apkDownloadLabel = document.getElementById('apkDownloadLabel');
    const assetMetaRow = document.getElementById('assetMetaRow');
    const historyList = document.getElementById('releaseHistoryList');

    if (!releases || releases.length === 0) {
      if (versionBadge) versionBadge.textContent = translations[currentLang]['rel.badgePending'];
      if (latestTagPill) latestTagPill.textContent = 'GitHub Releases';
      if (latestTitle) latestTitle.textContent = translations[currentLang]['rel.noneTitle'];
      if (latestDate) latestDate.textContent = '—';
      if (latestNotes) latestNotes.textContent = translations[currentLang]['rel.noneDesc'];
      if (winDownloadBtn) winDownloadBtn.href = RELEASES_PAGE_URL;
      if (heroDownloadBtn) heroDownloadBtn.href = RELEASES_PAGE_URL;
      if (assetMetaRow) assetMetaRow.innerHTML = '';
      if (historyList) {
        historyList.innerHTML = `<div class="release-item"><span class="release-item-date">${translations[currentLang]['rel.noneHistory']}</span></div>`;
      }
      return;
    }

    const latest = releases[0];
    const assets = Array.isArray(latest.assets) ? latest.assets : [];
    const exeAsset = assets.find((a) => /\.exe$/i.test(a.name));
    const apkAsset = assets.find((a) => /\.apk$/i.test(a.name));

    const winUrl = exeAsset ? exeAsset.browser_download_url : latest.html_url || RELEASES_PAGE_URL;
    const tag = latest.tag_name || 'v1.0.0';

    if (versionBadge) {
      versionBadge.textContent = exeAsset ? `${tag} • ${formatBytes(exeAsset.size)}` : tag;
    }
    if (heroDownloadBtn) heroDownloadBtn.href = winUrl;
    if (latestTagPill) latestTagPill.textContent = tag;
    if (latestTitle) latestTitle.textContent = latest.name || `Teleremo ${tag}`;
    if (latestDate) latestDate.textContent = formatDate(latest.published_at);

    if (latestNotes) {
      const rawBody = (latest.body || '').trim();
      latestNotes.textContent = rawBody
        ? rawBody.slice(0, 360) + (rawBody.length > 360 ? '…' : '')
        : translations[currentLang]['hero.subtitle'];
    }

    if (winDownloadBtn) winDownloadBtn.href = winUrl;
    if (winDownloadLabel) {
      winDownloadLabel.textContent = exeAsset
        ? `${translations[currentLang]['rel.winBtn']} (${formatBytes(exeAsset.size)})`
        : translations[currentLang]['rel.winBtn'];
    }

    if (apkDownloadBtn && apkDownloadLabel) {
      if (apkAsset) {
        apkDownloadBtn.href = apkAsset.browser_download_url;
        apkDownloadLabel.textContent = `Android APK (${formatBytes(apkAsset.size)})`;
        apkDownloadBtn.classList.remove('hidden');
      } else {
        apkDownloadBtn.classList.add('hidden');
      }
    }

    if (assetMetaRow) {
      assetMetaRow.innerHTML = assets
        .slice(0, 4)
        .map((a) => `<span class="asset-chip">${a.name} • ${formatBytes(a.size)}</span>`)
        .join('');
    }

    if (historyList) {
      historyList.innerHTML = releases
        .slice(0, 5)
        .map(
          (rel) => `
          <a class="release-item" href="${rel.html_url}" target="_blank" rel="noopener noreferrer">
            <div>
              <div class="release-item-tag">${rel.tag_name || rel.name}</div>
              <div class="release-item-date">${rel.name || 'Teleremo Release'}</div>
            </div>
            <span class="release-item-date">${formatDate(rel.published_at)}</span>
          </a>
        `
        )
        .join('');
    }
  }

  async function fetchRepoReleases(repo) {
    const res = await fetch(`https://api.github.com/repos/${repo}/releases`, {
      headers: { Accept: 'application/vnd.github+json' }
    });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data.filter((r) => !r.draft) : [];
  }

  async function loadReleases() {
    try {
      let releases = await fetchRepoReleases(RELEASES_REPO);
      if (releases.length === 0) {
        releases = await fetchRepoReleases(FALLBACK_REPO);
      }
      cachedReleases = releases;
      renderReleases(releases);
    } catch {
      cachedReleases = [];
      renderReleases([]);
    }
  }

  applyLanguage(currentLang);
  loadReleases();
})();
