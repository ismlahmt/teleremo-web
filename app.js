(() => {
  const RELEASES_REPO = 'ismlahmt/teleremo-web';
  const SUPPORTED_LANGS = ['tr', 'en', 'zh', 'nl', 'es', 'fr'];

  // =========================================================
  // 1. i18n (TR / EN / ZH / NL / ES / FR)
  // =========================================================
  const translations = {
    tr: {
      'nav.features': 'Özellikler',
      'nav.how': 'Nasıl Kurulur?',
      'nav.download': 'İndir',
      'nav.faq': 'SSS',
      'nav.privacy': 'Gizlilik Politikası',
      'nav.terms': 'Kullanım Koşulları',
      'nav.coffee': 'Kahve Ismarla ☕',
      'hero.eyebrow': 'Windows 10 & 11 • Ev Wi-Fi Ağı • Ücretsiz',
      'hero.title': 'Bilgisayarınızı <span class="text-gradient">Telefonunuzdan</span> Kontrol Edin',
      'hero.subtitle':
        'Teleremo PC Sunucusu, arka planda sessizce çalışan pratik bir Windows programıdır. Koltuğunuzdan kalkmadan filmleri durdurun, sesi ayarlayın ve açık pencereler arasında rahatça geçiş yapın.',
      'hero.downloadBtn': 'Windows İçin İndir',
      'hero.guideBtn': 'Kurulum Rehberi',
      'hero.metaPlatform': 'Windows 10 & 11 Uyumlu',
      'hero.metaSetup': 'Kolay Kurulum',
      'hero.latestBadge': 'Güncel Sürüm',
      'hero.supportText': 'Ücretsiz, reklamsız ve tek başına yapıldı. İşine yaradıysa bir kahve bırakabilirsin.',
      'demo.windowTitle': 'Teleremo Sunucusu',
      'demo.tray': 'Çalışıyor',
      'demo.pinTitle': 'Bağlantı Şifresi (PIN)',
      'demo.pinHint': '30 saniyede bir otomatik yenilenir',
      'demo.waitingPair': 'Eşleşme bekleniyor',
      'demo.paired': 'Telefon Bağlı',
      'demo.deviceName': 'Ev Bilgisayarı',
      'demo.enterPin': 'Soldaki 4 haneli şifreyi girip deneyin:',
      'demo.pairBtn': 'Bağlan',
      'demo.autoFill': 'Mevcut şifreyi otomatik doldur',
      'demo.wrongPin': 'Hatalı şifre! Soldaki 4 haneli kodu girin.',
      'demo.btnBack': 'Geri',
      'demo.btnPlay': 'Oynat',
      'demo.btnFwd': 'İleri',
      'demo.btnVolDown': 'Ses -',
      'demo.btnSwitch': 'Pencere',
      'demo.btnVolUp': 'Ses +',
      'demo.readyMsg': 'Bağlantı kuruldu! Butonları deneyebilirsiniz.',
      'demo.actBackward': 'Video biraz geri sarıldı',
      'demo.actPlay': 'Oynat / Duraklat komutu gönderildi',
      'demo.actForward': 'Video biraz ileri sarıldı',
      'demo.actVolDown': 'Bilgisayar sesi azaltıldı',
      'demo.actSwitch': 'Açık pencereler arasında geçiş yapıldı',
      'demo.actVolUp': 'Bilgisayar sesi artırıldı',
      'demo.resetDemo': 'Bağlantıyı sıfırla',
      'features.tag': 'Özellikler',
      'features.title': 'Teleremo ile Neler Yapabilirsiniz?',
      'features.subtitle': 'Bilgisayarınızın başından kalkmadan günlük tüm kontroller parmağınızın ucunda.',
      'feat.pinTitle': 'Güvenli Tek Seferlik Şifre',
      'feat.pinDesc':
        'Her 30 saniyede bir değişen 4 haneli şifre sayesinde bilgisayarınıza yalnızca sizin onayladığınız telefon bağlanır. İlk bağlantıdan sonra sizi hatırlar.',
      'feat.discTitle': 'Tek Dokunuşla Cihaz Bulma',
      'feat.discDesc':
        'Karmaşık ayarlar ya da adresler yazmanıza gerek yok. Aynı Wi-Fi ağındayken telefonunuz bilgisayarınızı saniyeler içinde kendiliğinden bulur.',
      'feat.mediaTitle': 'Film & Video Kontrolü',
      'feat.mediaDesc':
        'Videoyu başlatıp durdurun, ileri veya geri sarın, sesi kısın ya da tamamen kapatın. İzlediğiniz uygulamaya dokunmadan kontrol sizde olsun.',
      'feat.altTabTitle': 'Kolay Uygulama Değiştirme',
      'feat.altTabDesc':
        'Uygulama Değiştir butonu ile bilgisayarınızda açık olan programlar ve pencereler arasında telefonunuzdan rahatça geçiş yapın.',
      'feat.trayTitle': 'Sessizce Arka Planda Çalışır',
      'feat.trayDesc':
        'Pencereyi kapatsanız bile program sağ altta sessizce hazır bekler; bilgisayarınızı yavaşlatmaz ve istediğiniz an yeniden bağlanır.',
      'feat.updateTitle': 'Kendiliğinden Güncel Kalır',
      'feat.updateDesc':
        'Yeni özellikler ve iyileştirmeler yayınlandığında program bunu kendisi kontrol eder ve sizi zahmetsizce en güncel sürümde tutar.',
      'eco.tag': 'Tek Uygulama, Tam Kontrol',
      'eco.title': "Hem Bilgisayarınız Hem Tüm Smart TV'ler İçin",
      'eco.desc':
        "Teleremo mobil uygulaması yalnızca bilgisayarınızı değil, evinizdeki tüm Smart TV'leri de kolayca kontrol etmeniz için geliştirildi. Tek bir uygulama üzerinden ister bilgisayarınızı ister televizyonunuzu yönetin.",
      'eco.badgePc': 'Windows Bilgisayar',
      'eco.badgeTv': "Tüm Smart TV'ler",
      'eco.badgeApp': 'Tek Mobil Uygulama',
      'how.tag': 'Kolay Kurulum',
      'how.title': '4 Basit Adımda Kullanmaya Başlayın',
      'how.subtitle': 'Hiçbir teknik bilgi gerektirmez. Kurulumu bir dakikada tamamlayın.',
      'how.s1Title': 'Programı İndirin ve Kurun',
      'how.s1Desc':
        'Sayfadaki İndir butonuna tıklayın. İnen kurulum dosyasına çift tıklayıp "İleri" diyerek bilgisayarınıza yükleyin.',
      'how.s2Title': 'Ekrandaki Şifreyi Görün',
      'how.s2Desc':
        'Kurulum bitince program kendiliğinden açılır ve ekranda 4 haneli bir şifre görünür. Pencereyi kapatsanız bile sağ altta çalışmaya devam eder.',
      'how.s3Title': "Aynı Wi-Fi'a Bağlanın",
      'how.s3Desc':
        'Telefonunuzu ve bilgisayarınızı aynı ev Wi-Fi ağına bağlayın. Mobil uygulamada "PC\'ye Bağlan → Cihaz Bul"a dokunun.',
      'how.s4Title': 'Şifreyi Yazın ve Yönetin',
      'how.s4Desc':
        'Bilgisayar ekranındaki 4 haneli sayıyı telefonunuza girin. Artık bilgisayarınızı koltuğunuzdan rahatça kontrol edebilirsiniz!',
      'spec.osLabel': 'Uyumlu Sistemler',
      'spec.osVal': 'Windows 10 ve Windows 11',
      'spec.storageLabel': 'Önerilen Alan',
      'spec.storageVal': 'Yaklaşık 150 MB boş alan',
      'spec.networkLabel': 'Gerekli Bağlantı',
      'spec.networkVal': 'Ortak ev Wi-Fi ağı',
      'spec.accountLabel': 'Üyelik Durumu',
      'spec.accountVal': 'Ücretsiz • Hesap gerekmez',
      'dl.tag': 'İndirme Merkezi',
      'dl.title': 'Teleremo PC Sunucusunu İndirin',
      'dl.subtitle': 'Tek tıkla bilgisayarınıza indirin ve saniyeler içinde kullanmaya başlayın.',
      'dl.cardTitle': 'Teleremo PC Sunucusu',
      'dl.cardDesc':
        'Windows 10 ve Windows 11 bilgisayarlar için hazırlanmış kolay kurulum paketi. İndirdikten sonra çift tıklayarak birkaç saniyede kurabilirsiniz.',
      'dl.chip1': 'Hızlı Kurulum',
      'dl.chip2': 'Tamamen Ücretsiz',
      'dl.chip3': 'Otomatik Güncelleme',
      'dl.winBtn': 'Windows Kurulumunu İndir',
      'dl.pendingNote': 'Kurulum dosyası hazırlanıyor. Çok yakında doğrudan buradan indirilebilecektir.',
      'faq.tag': 'Sıkça Sorulan Sorular',
      'faq.title': 'Merak Edilenler',
      'faq.q1': 'İnternet bağlantısı veya hesap açmak gerekiyor mu?',
      'faq.a1':
        'Hayır. Üyelik açmanıza veya şifre belirlemenize gerek yok. Telefonunuz ve bilgisayarınız evinizdeki aynı Wi-Fi ağına bağlıysa internete bile ihtiyaç duymadan anında çalışır.',
      'faq.q2': 'Kurulum sırasında Windows uyarı penceresi çıkarsa ne yapmalıyım?',
      'faq.a2':
        'Windows, yeni yüklenen bazı masaüstü programlarında güvenlik amaçlı bir uyarı penceresi gösterebilir. Bu pencerede sol taraftaki "Ek bilgi" yazısına tıklayıp altta açılan "Yine de çalıştır" butonuna basarak kurulumu güvenle tamamlayabilirsiniz.',
      'faq.q3': 'Telefonum bilgisayarımı bulamazsa ne yapmalıyım?',
      'faq.a3':
        'İlk olarak telefonunuzun ve bilgisayarınızın aynı ev Wi-Fi ağına bağlı olduğundan emin olun (misafir ağı veya telefonunuzda mobil veri açık olmamalıdır). Bilgisayarınızda ekranın sağ altındaki saat yanında Teleremo simgesinin açık olduğunu kontrol edin.',
      'faq.q4': 'Pencereyi çarpıdan kapatınca program kapanıyor mu?',
      'faq.a4':
        'Hayır. Pencereyi kapattığınızda program kapanmaz, yalnızca ekranınızdan çekilip sağ alttaki görev çubuğunda sessizce çalışmaya devam eder. Tamamen kapatmak isterseniz sağ alttaki simgeye sağ tıklayıp "Kapat"ı seçebilirsiniz.',
      'footer.desc': 'PC / TV Remote'
    },
    en: {
      'nav.features': 'Features',
      'nav.how': 'How to Set Up',
      'nav.download': 'Download',
      'nav.faq': 'FAQ',
      'nav.privacy': 'Privacy Policy',
      'nav.terms': 'Terms of Service',
      'nav.coffee': 'Buy Me a Coffee ☕',
      'hero.eyebrow': 'Windows 10 & 11 • Home Wi-Fi • Free',
      'hero.title': 'Control Your PC Directly From <span class="text-gradient">Your Phone</span>',
      'hero.subtitle':
        'Teleremo PC Server is a handy Windows app that runs quietly in the background. Pause movies, adjust volume, and switch between open windows without leaving your couch.',
      'hero.downloadBtn': 'Download for Windows',
      'hero.guideBtn': 'Setup Guide',
      'hero.metaPlatform': 'Windows 10 & 11 Ready',
      'hero.metaSetup': 'Easy Setup',
      'hero.latestBadge': 'Latest Version',
      'hero.supportText': 'Free, zero website ads, solo-built. If it helped you out, a coffee goes a long way.',
      'demo.windowTitle': 'Teleremo Server',
      'demo.tray': 'Running',
      'demo.pinTitle': 'Pairing Code (PIN)',
      'demo.pinHint': 'Automatically refreshes every 30 seconds',
      'demo.waitingPair': 'Waiting to connect',
      'demo.paired': 'Phone Connected',
      'demo.deviceName': 'Home PC',
      'demo.enterPin': 'Enter the 4-digit code on the left to try:',
      'demo.pairBtn': 'Connect',
      'demo.autoFill': 'Auto-fill current code',
      'demo.wrongPin': 'Wrong code! Please enter the 4-digit code shown on the left.',
      'demo.btnBack': 'Back',
      'demo.btnPlay': 'Play',
      'demo.btnFwd': 'Forward',
      'demo.btnVolDown': 'Vol -',
      'demo.btnSwitch': 'Windows',
      'demo.btnVolUp': 'Vol +',
      'demo.readyMsg': 'Connected! Try pressing the remote buttons above.',
      'demo.actBackward': 'Rewound video slightly',
      'demo.actPlay': 'Play / Pause toggled',
      'demo.actForward': 'Skipped video forward',
      'demo.actVolDown': 'Computer volume decreased',
      'demo.actSwitch': 'Switched between open windows',
      'demo.actVolUp': 'Computer volume increased',
      'demo.resetDemo': 'Reset demo',
      'features.tag': 'Features',
      'features.title': 'What Can You Do With Teleremo?',
      'features.subtitle': 'Everyday controls right at your fingertips without getting up from your seat.',
      'feat.pinTitle': 'Safe One-Time Code',
      'feat.pinDesc':
        'A 4-digit code refreshes every 30 seconds so only phones you approve can connect. After the first time, it remembers your phone.',
      'feat.discTitle': 'One-Tap Device Discovery',
      'feat.discDesc':
        'No complicated addresses to type. While on the same home Wi-Fi, your phone automatically finds your computer in seconds.',
      'feat.mediaTitle': 'Movie & Video Control',
      'feat.mediaDesc':
        'Play or pause videos, jump forward or backward, adjust volume, or mute instantly without touching your keyboard or mouse.',
      'feat.altTabTitle': 'Easy App Switching',
      'feat.altTabDesc':
        'Use the Switch App button to move smoothly between open programs and windows on your computer screen.',
      'feat.trayTitle': 'Quiet Background Mode',
      'feat.trayDesc':
        'Even if you close the window, Teleremo stays ready in the bottom-right corner without slowing down your PC.',
      'feat.updateTitle': 'Stays Up to Date',
      'feat.updateDesc':
        'Whenever new features or improvements arrive, the app checks automatically so you always stay on the newest version.',
      'eco.tag': 'One App, Total Control',
      'eco.title': 'Built for Both Your Computer and All Smart TVs',
      'eco.desc':
        'The Teleremo mobile app works not only with your Windows computer, but also with Smart TVs in your home. Manage your PC or your TV from one clean app.',
      'eco.badgePc': 'Windows Computer',
      'eco.badgeTv': 'All Smart TVs',
      'eco.badgeApp': 'One Mobile App',
      'how.tag': 'Easy Setup',
      'how.title': 'Ready in 4 Simple Steps',
      'how.subtitle': 'No technical knowledge required. Set everything up in under a minute.',
      'how.s1Title': 'Download & Install',
      'how.s1Desc': 'Click Download on this page. Double-click the downloaded file and follow the simple prompts to install.',
      'how.s2Title': 'See Your Code',
      'how.s2Desc':
        'Once installed, Teleremo opens automatically and shows a 4-digit code. Even if closed, it keeps running in the bottom-right corner.',
      'how.s3Title': 'Join the Same Wi-Fi',
      'how.s3Desc':
        'Connect your phone and computer to the same home Wi-Fi. Open the mobile app and tap "Connect to PC → Find Device".',
      'how.s4Title': 'Type the Code & Enjoy',
      'how.s4Desc': 'Enter the 4-digit number shown on your PC screen. That is it — control your computer comfortably from your couch!',
      'spec.osLabel': 'Supported Systems',
      'spec.osVal': 'Windows 10 & Windows 11',
      'spec.storageLabel': 'Suggested Space',
      'spec.storageVal': 'About 150 MB free space',
      'spec.networkLabel': 'Connection Needed',
      'spec.networkVal': 'Shared home Wi-Fi network',
      'spec.accountLabel': 'Account',
      'spec.accountVal': 'Free • No sign-up needed',
      'dl.tag': 'Download Center',
      'dl.title': 'Download Teleremo PC Server',
      'dl.subtitle': 'Download in one click and start controlling your computer in seconds.',
      'dl.cardTitle': 'Teleremo PC Server',
      'dl.cardDesc':
        'Easy installer package made for Windows 10 and Windows 11 computers. Just double-click after downloading to install in seconds.',
      'dl.chip1': 'Quick Install',
      'dl.chip2': '100% Free',
      'dl.chip3': 'Auto Updates',
      'dl.winBtn': 'Download Windows Installer',
      'dl.pendingNote': 'The installer package is being prepared and will be downloadable here shortly.',
      'faq.tag': 'FAQ',
      'faq.title': 'Frequently Asked Questions',
      'faq.q1': 'Do I need an internet connection or an account?',
      'faq.a1':
        'No. You do not need to create an account or remember passwords. As long as your phone and PC share the same home Wi-Fi, it works immediately.',
      'faq.q2': 'What should I do if Windows shows a security popup during setup?',
      'faq.a2':
        'Windows can show a standard safety prompt for newly downloaded desktop apps. Click "More info" on that window and press "Run anyway" to complete setup safely.',
      'faq.q3': 'What if my phone cannot find my computer?',
      'faq.a3':
        'Make sure both your phone and computer are on the exact same home Wi-Fi (not a guest network or mobile data), and check that the Teleremo icon is active near your Windows clock.',
      'faq.q4': 'Does closing the window turn off the program?',
      'faq.a4':
        'No. Closing the window simply hides it to the bottom-right corner near your clock so it keeps working. To exit completely, right-click that icon and choose Quit.',
      'footer.desc': 'PC / TV Remote'
    },
    zh: {
      'nav.features': '功能特点',
      'nav.how': '安装教程',
      'nav.download': '下载',
      'nav.faq': '常见问题',
      'nav.privacy': '隐私政策',
      'nav.terms': '使用条款',
      'nav.coffee': '请我喝杯咖啡 ☕',
      'hero.eyebrow': 'Windows 10 & 11 • 家庭 Wi-Fi • 免费使用',
      'hero.title': '用您的<span class="text-gradient">手机</span>轻松控制电脑',
      'hero.subtitle':
        'Teleremo 电脑端是一款在后台安静运行的实用 Windows 程序。无需起身，就能直接暂停视频、调节音量并在打开的窗口之间轻松切换。',
      'hero.downloadBtn': '下载 Windows 版',
      'hero.guideBtn': '安装指南',
      'hero.metaPlatform': '支持 Windows 10 & 11',
      'hero.metaSetup': '安装简单',
      'hero.latestBadge': '最新版本',
      'hero.supportText': '免费、无网页广告、独立开发。如果帮到了你，欢迎请杯咖啡。',
      'demo.windowTitle': 'Teleremo 服务端',
      'demo.tray': '运行中',
      'demo.pinTitle': '连接密码 (PIN)',
      'demo.pinHint': '每 30 秒自动更新一次',
      'demo.waitingPair': '等待连接',
      'demo.paired': '手机已连接',
      'demo.deviceName': '我的电脑',
      'demo.enterPin': '输入左侧显示的 4 位数字进行体验：',
      'demo.pairBtn': '连接',
      'demo.autoFill': '自动填入当前密码',
      'demo.wrongPin': '密码有误，请输入左侧显示的 4 位数字。',
      'demo.btnBack': '快退',
      'demo.btnPlay': '播放',
      'demo.btnFwd': '快进',
      'demo.btnVolDown': '音量 -',
      'demo.btnSwitch': '切换窗口',
      'demo.btnVolUp': '音量 +',
      'demo.readyMsg': '已连接！您可以点击上方按钮体验效果。',
      'demo.actBackward': '视频已快退',
      'demo.actPlay': '已切换播放 / 暂停',
      'demo.actForward': '视频已快进',
      'demo.actVolDown': '电脑音量已调低',
      'demo.actSwitch': '已在打开的窗口间切换',
      'demo.actVolUp': '电脑音量已调高',
      'demo.resetDemo': '重置演示',
      'features.tag': '功能特点',
      'features.title': 'Teleremo 能为您做什么？',
      'features.subtitle': '无需离开沙发，日常常用控制尽在掌握。',
      'feat.pinTitle': '安全一次性密码',
      'feat.pinDesc': '4 位数字密码每 30 秒刷新一次，只有您确认的手机才能连接。首次配对后会自动记住您的设备。',
      'feat.discTitle': '一键自动发现电脑',
      'feat.discDesc': '不用输入任何复杂信息。只要手机和电脑连着同一个 Wi-Fi，几秒钟就能自动找到电脑。',
      'feat.mediaTitle': '电影与视频控制',
      'feat.mediaDesc': '随时播放或暂停、快进或快退、调节音量或一键静音，全程无需碰键盘和鼠标。',
      'feat.altTabTitle': '轻松切换应用窗口',
      'feat.altTabDesc': '使用“切换应用”按钮，就能用手机在电脑上打开的各个程序和窗口之间自由切换。',
      'feat.trayTitle': '后台安静运行',
      'feat.trayDesc': '即使关闭窗口，程序也会在右下角托盘安静待命，不拖慢电脑，随时可连。',
      'feat.updateTitle': '自动保持最新',
      'feat.updateDesc': '有新功能或优化发布时程序会自动检查更新，让您省心使用最新版本。',
      'eco.tag': '一个应用，全面控制',
      'eco.title': '同时适用于您的电脑和各类智能电视',
      'eco.desc': 'Teleremo 手机应用不仅能控制 Windows 电脑，还能直接遥控家里的各种 Smart TV。一个应用即可管理电脑和电视。',
      'eco.badgePc': 'Windows 电脑',
      'eco.badgeTv': '各类 Smart TV',
      'eco.badgeApp': '统一手机应用',
      'how.tag': '简单安装',
      'how.title': '4 步轻松上手',
      'how.subtitle': '无需任何技术基础，一分钟即可完成全部设置。',
      'how.s1Title': '下载并安装程序',
      'how.s1Desc': '点击本页面的下载按钮，双击下载好的安装文件，按提示点击“下一步”即可完成安装。',
      'how.s2Title': '查看屏幕上的密码',
      'how.s2Desc': '安装完成后程序会自动打开，显示一个 4 位数字密码。即使关掉窗口也会在右下角继续运行。',
      'how.s3Title': '连接同一个 Wi-Fi',
      'how.s3Desc': '确保手机和电脑连着家里的同一个 Wi-Fi，然后在手机应用里点击“连接电脑 → 查找设备”。',
      'how.s4Title': '输入密码即可控制',
      'how.s4Desc': '在手机上输入电脑屏幕上显示的 4 位数字即可完成连接，现在就可以远程控制电脑了！',
      'spec.osLabel': '适用系统',
      'spec.osVal': 'Windows 10 与 Windows 11',
      'spec.storageLabel': '建议空间',
      'spec.storageVal': '约 150 MB 可用空间',
      'spec.networkLabel': '网络要求',
      'spec.networkVal': '同一家庭 Wi-Fi 网络',
      'spec.accountLabel': '账号说明',
      'spec.accountVal': '免费使用 • 无需注册',
      'dl.tag': '下载中心',
      'dl.title': '下载 Teleremo 电脑端',
      'dl.subtitle': '一键下载到电脑，几秒钟即可开始使用。',
      'dl.cardTitle': 'Teleremo 电脑端服务器',
      'dl.cardDesc': '专为 Windows 10 和 Windows 11 准备的快捷安装包，下载后双击即可快速完成安装。',
      'dl.chip1': '快速安装',
      'dl.chip2': '完全免费',
      'dl.chip3': '自动更新',
      'dl.winBtn': '下载 Windows 安装包',
      'dl.pendingNote': '安装包正在准备中，很快即可在此直接下载。',
      'faq.tag': '常见问题',
      'faq.title': '常见问题解答',
      'faq.q1': '需要联网或注册账号吗？',
      'faq.a1': '不需要。您无需注册账号或设置密码，只要手机和电脑连在同一个家庭 Wi-Fi 下即可直接使用。',
      'faq.q2': '安装时如果 Windows 弹出安全提示怎么办？',
      'faq.a2': 'Windows 对新安装的桌面程序有时会弹出常规提醒。您只需点击窗口上的“更多信息”，然后选择“仍要运行”即可顺利完成安装。',
      'faq.q3': '手机找不到电脑怎么办？',
      'faq.a3': '请先确认手机和电脑连接的是同一个家庭 Wi-Fi（不要使用访客网络或手机流量），并确认电脑右下角时间旁边能看到 Teleremo 图标。',
      'faq.q4': '点右上角关闭窗口会退出程序吗？',
      'faq.a4': '不会。关闭窗口后程序会收起到右下角任务栏图标继续待命。如需彻底退出，右键点击右下角图标选择“关闭”即可。',
      'footer.desc': 'PC / TV Remote'
    },
    nl: {
      'nav.features': 'Functies',
      'nav.how': 'Installatie',
      'nav.download': 'Downloaden',
      'nav.faq': 'Veelgestelde vragen',
      'nav.privacy': 'Privacybeleid',
      'nav.terms': 'Voorwaarden',
      'nav.coffee': 'Koop een kopje koffie ☕',
      'hero.eyebrow': 'Windows 10 & 11 • Thuis-Wi-Fi • Gratis',
      'hero.title': 'Bedien Uw Computer Direct Vanaf <span class="text-gradient">Uw Telefoon</span>',
      'hero.subtitle':
        'Teleremo PC Server is een handig Windows-programma dat rustig op de achtergrond draait. Pauzeer films, pas het volume aan en wissel tussen vensters vanaf de bank.',
      'hero.downloadBtn': 'Download voor Windows',
      'hero.guideBtn': 'Installatiegids',
      'hero.metaPlatform': 'Windows 10 & 11 Geschikt',
      'hero.metaSetup': 'Eenvoudige Installatie',
      'hero.latestBadge': 'Nieuwste Versie',
      'hero.supportText': 'Gratis, advertentievrij en alleen gebouwd. Heeft het geholpen? Een koffie wordt enorm gewaardeerd.',
      'demo.windowTitle': 'Teleremo Server',
      'demo.tray': 'Actief',
      'demo.pinTitle': 'Koppelcode (PIN)',
      'demo.pinHint': 'Vernieuwt automatisch elke 30 seconden',
      'demo.waitingPair': 'Wachten op verbinding',
      'demo.paired': 'Telefoon Verbonden',
      'demo.deviceName': 'Thuis-PC',
      'demo.enterPin': 'Vul de 4-cijferige code links in om te testen:',
      'demo.pairBtn': 'Verbinden',
      'demo.autoFill': 'Huidige code automatisch invullen',
      'demo.wrongPin': 'Onjuiste code! Vul de 4 cijfers aan de linkerkant in.',
      'demo.btnBack': 'Terug',
      'demo.btnPlay': 'Afspelen',
      'demo.btnFwd': 'Verder',
      'demo.btnVolDown': 'Vol -',
      'demo.btnSwitch': 'Vensters',
      'demo.btnVolUp': 'Vol +',
      'demo.readyMsg': 'Verbonden! Probeer de knoppen hierboven.',
      'demo.actBackward': 'Video iets teruggespoeld',
      'demo.actPlay': 'Afspelen / Pauzeren gewijzigd',
      'demo.actForward': 'Video vooruitgespoeld',
      'demo.actVolDown': 'Computervolume verlaagd',
      'demo.actSwitch': 'Gewisseld tussen open vensters',
      'demo.actVolUp': 'Computervolume verhoogd',
      'demo.resetDemo': 'Demo resetten',
      'features.tag': 'Functies',
      'features.title': 'Wat Kunt U Doen Met Teleremo?',
      'features.subtitle': 'Alle dagelijkse bediening binnen handbereik zonder op te staan.',
      'feat.pinTitle': 'Veilige Eenmalige Code',
      'feat.pinDesc':
        'Een 4-cijferige code wisselt elke 30 seconden zodat alleen door u goedgekeurde telefoons kunnen verbinden. Daarna onthoudt hij uw telefoon.',
      'feat.discTitle': 'Met Eén Tik Gevonden',
      'feat.discDesc':
        'Geen lastige adressen invoeren. Zolang u op hetzelfde Wi-Fi-netwerk zit, vindt uw telefoon de computer binnen enkele seconden.',
      'feat.mediaTitle': 'Film- & Videobediening',
      'feat.mediaDesc':
        'Start of pauzeer video’s, spoel vooruit of terug, zet het volume zachter of demp direct zonder toetsenbord of muis aan te raken.',
      'feat.altTabTitle': 'Makkelijk Vensters Wisselen',
      'feat.altTabDesc':
        'Met de knop App wisselen schakelt u vanaf uw telefoon moeiteloos tussen alle open programma’s op uw computer.',
      'feat.trayTitle': 'Stil op de Achtergrond',
      'feat.trayDesc':
        'Ook als u het venster sluit, blijft het programma rechtsonder klaarstaan zonder uw computer te vertragen.',
      'feat.updateTitle': 'Altijd Up-to-Date',
      'feat.updateDesc':
        'Zodra er nieuwe functies of verbeteringen zijn, controleert het programma dit vanzelf zodat u altijd de nieuwste versie heeft.',
      'eco.tag': 'Eén App, Volledige Controle',
      'eco.title': 'Voor Zowel Uw Computer als Alle Smart TV’s',
      'eco.desc':
        'De Teleremo-app is niet alleen gemaakt voor uw Windows-pc, maar werkt ook met Smart TV’s in huis. Bedien uw computer en televisie vanuit één overzichtelijke app.',
      'eco.badgePc': 'Windows Computer',
      'eco.badgeTv': 'Alle Smart TV’s',
      'eco.badgeApp': 'Eén Mobiele App',
      'how.tag': 'Snelle Start',
      'how.title': 'Klaar in 4 Eenvoudige Stappen',
      'how.subtitle': 'Geen technische kennis nodig. Binnen één minuut geïnstalleerd.',
      'how.s1Title': 'Download en Installeer',
      'how.s1Desc': 'Klik op Download op deze pagina. Dubbelklik op het bestand en klik op "Volgende" om te installeren.',
      'how.s2Title': 'Bekijk de Code',
      'how.s2Desc':
        'Na installatie opent Teleremo automatisch met een 4-cijferige code. Ook als u het venster sluit, blijft het rechtsonder draaien.',
      'how.s3Title': 'Zelfde Wi-Fi Kiezen',
      'how.s3Desc':
        'Verbind uw telefoon en computer met hetzelfde Wi-Fi-netwerk en tik in de app op "Verbinden met PC → Apparaat zoeken".',
      'how.s4Title': 'Code Invullen & Klaar',
      'how.s4Desc': 'Typ de 4 cijfers van uw computerscherm in op uw telefoon. Vanaf nu bedient u uw pc ontspannen vanaf de bank!',
      'spec.osLabel': 'Geschikte Systemen',
      'spec.osVal': 'Windows 10 en Windows 11',
      'spec.storageLabel': 'Benodigde Ruimte',
      'spec.storageVal': 'Ongeveer 150 MB vrije ruimte',
      'spec.networkLabel': 'Verbinding',
      'spec.networkVal': 'Gezamenlijk thuis-Wi-Fi',
      'spec.accountLabel': 'Account',
      'spec.accountVal': 'Gratis • Geen account nodig',
      'dl.tag': 'Downloadcentrum',
      'dl.title': 'Download Teleremo PC Server',
      'dl.subtitle': 'Download met één klik en begin binnen enkele seconden.',
      'dl.cardTitle': 'Teleremo PC Server',
      'dl.cardDesc':
        'Eenvoudig installatiepakket voor Windows 10 en Windows 11 computers. Na het downloaden hoeft u alleen te dubbelklikken.',
      'dl.chip1': 'Snelle Installatie',
      'dl.chip2': 'Volledig Gratis',
      'dl.chip3': 'Automatische Updates',
      'dl.winBtn': 'Download Windows-installatie',
      'dl.pendingNote': 'Het installatiebestand wordt voorbereid en is binnenkort hier direct te downloaden.',
      'faq.tag': 'Veelgestelde vragen',
      'faq.title': 'Handig om te Weten',
      'faq.q1': 'Heb ik internet of een account nodig?',
      'faq.a1':
        'Nee. U hoeft geen account aan te maken. Zolang uw telefoon en computer op hetzelfde thuis-Wi-Fi zitten, werkt het meteen.',
      'faq.q2': 'Wat als Windows tijdens het installeren een melding toont?',
      'faq.a2':
        'Windows kan bij nieuwe programma’s een standaard veiligheidsscherm tonen. Klik daar op "Meer informatie" en daarna op "Toch uitvoeren" om verder te gaan.',
      'faq.q3': 'Wat als mijn telefoon mijn computer niet vindt?',
      'faq.a3':
        'Controleer of beide apparaten op precies hetzelfde Wi-Fi-netwerk zitten (geen gastnetwerk of mobiele data) en kijk of het Teleremo-icoontje rechtsonder naast de klok zichtbaar is.',
      'faq.q4': 'Stopt het programma als ik het venster sluit?',
      'faq.a4':
        'Nee. Het venster verdwijnt alleen naar de achtergrond en blijft rechtsonder actief. Wilt u helemaal afsluiten, klik dan met rechts op dat icoontje en kies Sluiten.',
      'footer.desc': 'PC / TV Remote'
    },
    es: {
      'nav.features': 'Funciones',
      'nav.how': 'Cómo instalar',
      'nav.download': 'Descargar',
      'nav.faq': 'Preguntas',
      'nav.privacy': 'Política de Privacidad',
      'nav.terms': 'Términos de Uso',
      'nav.coffee': 'Invítame un café ☕',
      'hero.eyebrow': 'Windows 10 y 11 • Wi-Fi del Hogar • Gratis',
      'hero.title': 'Controla tu PC Directamente Desde <span class="text-gradient">tu Teléfono</span>',
      'hero.subtitle':
        'Teleremo PC Server es un programa práctico para Windows que funciona en silencio en segundo plano. Pausa películas, ajusta el volumen y cambia entre ventanas sin levantarte del sofá.',
      'hero.downloadBtn': 'Descargar para Windows',
      'hero.guideBtn': 'Guía de Instalación',
      'hero.metaPlatform': 'Compatible con Windows 10 y 11',
      'hero.metaSetup': 'Instalación Fácil',
      'hero.latestBadge': 'Última Versión',
      'hero.supportText': 'Gratis, sin anuncios web y hecho en solitario. Si te sirvió, se agradece un café.',
      'demo.windowTitle': 'Servidor Teleremo',
      'demo.tray': 'Activo',
      'demo.pinTitle': 'Código de Conexión (PIN)',
      'demo.pinHint': 'Se renueva automáticamente cada 30 segundos',
      'demo.waitingPair': 'Esperando conexión',
      'demo.paired': 'Teléfono Conectado',
      'demo.deviceName': 'PC del Hogar',
      'demo.enterPin': 'Escribe el código de 4 dígitos de la izquierda para probar:',
      'demo.pairBtn': 'Conectar',
      'demo.autoFill': 'Rellenar código actual',
      'demo.wrongPin': '¡Código incorrecto! Escribe los 4 dígitos de la izquierda.',
      'demo.btnBack': 'Atrás',
      'demo.btnPlay': 'Reproducir',
      'demo.btnFwd': 'Avanzar',
      'demo.btnVolDown': 'Vol -',
      'demo.btnSwitch': 'Ventanas',
      'demo.btnVolUp': 'Vol +',
      'demo.readyMsg': '¡Conectado! Prueba los botones de arriba.',
      'demo.actBackward': 'Video retrocedido un poco',
      'demo.actPlay': 'Reproducción / Pausa activada',
      'demo.actForward': 'Video adelantado un poco',
      'demo.actVolDown': 'Volumen del PC reducido',
      'demo.actSwitch': 'Cambio entre ventanas abiertas',
      'demo.actVolUp': 'Volumen del PC aumentado',
      'demo.resetDemo': 'Reiniciar prueba',
      'features.tag': 'Funciones',
      'features.title': '¿Qué Puedes Hacer con Teleremo?',
      'features.subtitle': 'Todos los controles diarios al alcance de tu mano sin levantarte.',
      'feat.pinTitle': 'Código Seguro de un Solo Uso',
      'feat.pinDesc':
        'Un código de 4 dígitos cambia cada 30 segundos para que solo tu teléfono autorizado pueda conectarse. Después de la primera vez, te recordará.',
      'feat.discTitle': 'Encuentra tu PC en un Toque',
      'feat.discDesc':
        'Sin direcciones complicadas. Si ambos están en el mismo Wi-Fi, tu teléfono encuentra tu ordenador automáticamente en segundos.',
      'feat.mediaTitle': 'Control de Películas y Videos',
      'feat.mediaDesc':
        'Inicia o pausa videos, avanza o retrocede, sube o baja el volumen y silencia al instante sin usar teclado ni ratón.',
      'feat.altTabTitle': 'Cambio Fácil de Aplicaciones',
      'feat.altTabDesc':
        'Con el botón Cambiar App pasa cómodamente entre los programas y ventanas abiertas en la pantalla de tu ordenador.',
      'feat.trayTitle': 'Silencioso en Segundo Plano',
      'feat.trayDesc':
        'Aunque cierres la ventana, el programa sigue listo junto al reloj de Windows sin ralentizar tu ordenador.',
      'feat.updateTitle': 'Siempre Actualizado',
      'feat.updateDesc':
        'Cuando haya mejoras o nuevas funciones, el programa se encarga de mantenerte al día sin complicaciones.',
      'eco.tag': 'Una Sola App, Control Total',
      'eco.title': 'Para tu Ordenador y Todas las Smart TV',
      'eco.desc':
        'La aplicación móvil Teleremo funciona tanto con tu ordenador Windows como con cualquier Smart TV compatible de tu hogar. Controla tu PC o tu televisor desde una sola app.',
      'eco.badgePc': 'Ordenador Windows',
      'eco.badgeTv': 'Todas las Smart TV',
      'eco.badgeApp': 'Una Sola App Móvil',
      'how.tag': 'Instalación Fácil',
      'how.title': 'Listo en 4 Pasos Sencillos',
      'how.subtitle': 'Sin conocimientos técnicos. Instálalo en menos de un minuto.',
      'how.s1Title': 'Descarga e Instala',
      'how.s1Desc': 'Haz clic en Descargar en esta página. Abre el archivo descargado y sigue los pasos pulsando "Siguiente".',
      'how.s2Title': 'Mira el Código en Pantalla',
      'how.s2Desc':
        'Al terminar, el programa se abre solo y muestra un código de 4 dígitos. Si cierras la ventana, seguirá funcionando abajo a la derecha.',
      'how.s3Title': 'Conéctate al Mismo Wi-Fi',
      'how.s3Desc':
        'Asegúrate de que móvil y PC estén en el mismo Wi-Fi del hogar y toca "Conectar al PC → Buscar Dispositivo".',
      'how.s4Title': 'Escribe el Código y Listo',
      'how.s4Desc': 'Introduce los 4 dígitos que ves en la pantalla del ordenador. ¡Ya puedes controlarlo todo desde el sofá!',
      'spec.osLabel': 'Sistemas Compatibles',
      'spec.osVal': 'Windows 10 y Windows 11',
      'spec.storageLabel': 'Espacio Recomendado',
      'spec.storageVal': 'Aprox. 150 MB libres',
      'spec.networkLabel': 'Conexión Necesaria',
      'spec.networkVal': 'Mismo Wi-Fi del hogar',
      'spec.accountLabel': 'Cuenta',
      'spec.accountVal': 'Gratis • Sin registro',
      'dl.tag': 'Centro de Descargas',
      'dl.title': 'Descarga Teleremo PC Server',
      'dl.subtitle': 'Descárgalo en un clic y empieza a usarlo en segundos.',
      'dl.cardTitle': 'Teleremo PC Server',
      'dl.cardDesc':
        'Instalador sencillo preparado para ordenadores con Windows 10 y Windows 11. Solo haz doble clic después de descargarlo.',
      'dl.chip1': 'Instalación Rápida',
      'dl.chip2': 'Totalmente Gratis',
      'dl.chip3': 'Actualizaciones Automáticas',
      'dl.winBtn': 'Descargar Instalador Windows',
      'dl.pendingNote': 'El archivo de instalación se está preparando y pronto estará disponible aquí mismo.',
      'faq.tag': 'Preguntas Frecuentes',
      'faq.title': 'Dudas Comunes',
      'faq.q1': '¿Necesito internet o crear una cuenta?',
      'faq.a1':
        'No. No tienes que registrarte ni crear contraseñas. Con que tu teléfono y tu PC compartan el mismo Wi-Fi de casa funciona al instante.',
      'faq.q2': '¿Qué hago si Windows muestra un aviso de seguridad al instalar?',
      'faq.a2':
        'Windows puede mostrar un aviso estándar en programas nuevos. Pulsa en "Más información" y luego en "Ejecutar de todas formas" para instalarlo con seguridad.',
      'faq.q3': '¿Qué hago si mi teléfono no encuentra el ordenador?',
      'faq.a3':
        'Comprueba que ambos usen el mismo Wi-Fi de casa (sin red de invitados ni datos móviles) y verifica que el icono de Teleremo esté activo junto al reloj de Windows.',
      'faq.q4': '¿Cerrar la ventana apaga el programa?',
      'faq.a4':
        'No. Al cerrar la ventana se queda funcionando en silencio junto al reloj. Si quieres cerrarlo por completo, haz clic derecho en ese icono y elige Salir.',
      'footer.desc': 'PC / TV Remote'
    },
    fr: {
      'nav.features': 'Fonctionnalités',
      'nav.how': 'Installation',
      'nav.download': 'Télécharger',
      'nav.faq': 'FAQ',
      'nav.privacy': 'Confidentialité',
      'nav.terms': 'Conditions',
      'nav.coffee': 'Offrir un café ☕',
      'hero.eyebrow': 'Windows 10 & 11 • Wi-Fi Domestique • Gratuit',
      'hero.title': 'Contrôlez Votre PC Depuis <span class="text-gradient">Votre Téléphone</span>',
      'hero.subtitle':
        'Teleremo PC Server est un programme Windows pratique qui fonctionne discrètement en arrière-plan. Mettez vos films en pause, réglez le volume et changez de fenêtre sans quitter votre canapé.',
      'hero.downloadBtn': 'Télécharger pour Windows',
      'hero.guideBtn': "Guide d'installation",
      'hero.metaPlatform': 'Compatible Windows 10 & 11',
      'hero.metaSetup': 'Installation Facile',
      'hero.latestBadge': 'Dernière Version',
      'hero.supportText': 'Gratuit, sans pub sur le site et fait en solo. S’il vous aide, un café fait toujours plaisir.',
      'demo.windowTitle': 'Serveur Teleremo',
      'demo.tray': 'Actif',
      'demo.pinTitle': 'Code de Connexion (PIN)',
      'demo.pinHint': 'Renouvelé automatiquement toutes les 30 s',
      'demo.waitingPair': 'En attente de connexion',
      'demo.paired': 'Téléphone Connecté',
      'demo.deviceName': 'PC Familial',
      'demo.enterPin': 'Entrez le code à 4 chiffres à gauche pour tester :',
      'demo.pairBtn': 'Connecter',
      'demo.autoFill': 'Remplir le code actuel',
      'demo.wrongPin': 'Code incorrect ! Entrez les 4 chiffres affichés à gauche.',
      'demo.btnBack': 'Reculer',
      'demo.btnPlay': 'Lecture',
      'demo.btnFwd': 'Avancer',
      'demo.btnVolDown': 'Vol -',
      'demo.btnSwitch': 'Fenêtres',
      'demo.btnVolUp': 'Vol +',
      'demo.readyMsg': 'Connecté ! Essayez les boutons ci-dessus.',
      'demo.actBackward': 'Vidéo reculée',
      'demo.actPlay': 'Lecture / Pause actionnée',
      'demo.actForward': 'Vidéo avancée',
      'demo.actVolDown': 'Volume du PC baissé',
      'demo.actSwitch': 'Changement de fenêtre effectué',
      'demo.actVolUp': 'Volume du PC augmenté',
      'demo.resetDemo': 'Réinitialiser la démo',
      'features.tag': 'Fonctionnalités',
      'features.title': 'Que Pouvez-Vous Faire avec Teleremo ?',
      'features.subtitle': 'Toutes vos commandes du quotidien au bout des doigts, sans vous lever.',
      'feat.pinTitle': 'Code Sécurisé à Usage Unique',
      'feat.pinDesc':
        'Un code à 4 chiffres change toutes les 30 secondes afin que seul votre téléphone autorisé puisse se connecter. Ensuite, il vous reconnaît automatiquement.',
      'feat.discTitle': 'Détection en Un Geste',
      'feat.discDesc':
        'Aucune adresse compliquée à saisir. Sur le même Wi-Fi domestique, votre téléphone trouve votre ordinateur en quelques secondes.',
      'feat.mediaTitle': 'Contrôle Films & Vidéos',
      'feat.mediaDesc':
        'Lancez ou mettez en pause une vidéo, avancez ou reculez, réglez le volume ou coupez le son sans toucher au clavier ni à la souris.',
      'feat.altTabTitle': "Changement d'Application Facile",
      'feat.altTabDesc':
        "Avec le bouton Changer d'App, passez facilement d'une fenêtre ou d'un logiciel ouvert à l'autre depuis votre téléphone.",
      'feat.trayTitle': 'Discret en Arrière-Plan',
      'feat.trayDesc':
        "Même si vous fermez la fenêtre, le programme reste prêt en bas à droite près de l'horloge sans ralentir votre PC.",
      'feat.updateTitle': 'Toujours à Jour',
      'feat.updateDesc':
        'Dès que des améliorations sortent, le programme s’occupe de vous garder sur la version la plus récente sans effort.',
      'eco.tag': 'Une Seule App, Contrôle Total',
      'eco.title': 'Pour Votre Ordinateur et Toutes les Smart TV',
      'eco.desc':
        'L’application mobile Teleremo est conçue pour piloter aussi bien votre ordinateur Windows que toutes les Smart TV de votre maison depuis une seule application.',
      'eco.badgePc': 'Ordinateur Windows',
      'eco.badgeTv': 'Toutes les Smart TV',
      'eco.badgeApp': 'Une App Mobile',
      'how.tag': 'Installation Facile',
      'how.title': 'Prêt en 4 Étapes Simples',
      'how.subtitle': 'Aucune compétence technique requise. Tout est prêt en moins d’une minute.',
      'how.s1Title': 'Téléchargez et Installez',
      'how.s1Desc': 'Cliquez sur Télécharger sur cette page, ouvrez le fichier téléchargé et cliquez sur « Suivant » pour installer.',
      'how.s2Title': "Repérez le Code à l'Écran",
      'how.s2Desc':
        "Une fois installé, Teleremo s'ouvre tout seul avec un code à 4 chiffres. Même si vous fermez la fenêtre, il continue en bas à droite.",
      'how.s3Title': 'Utilisez le Même Wi-Fi',
      'how.s3Desc':
        'Reliez votre téléphone et votre PC au même Wi-Fi, puis touchez « Connecter au PC → Trouver un Appareil ».',
      'how.s4Title': 'Saisissez le Code',
      'how.s4Desc': "Tapez les 4 chiffres affichés sur l'ordinateur dans votre téléphone. Vous pouvez tout contrôler depuis votre canapé !",
      'spec.osLabel': 'Systèmes Compatibles',
      'spec.osVal': 'Windows 10 et Windows 11',
      'spec.storageLabel': 'Espace Recommandé',
      'spec.storageVal': 'Environ 150 Mo libres',
      'spec.networkLabel': 'Connexion Requise',
      'spec.networkVal': 'Même Wi-Fi domestique',
      'spec.accountLabel': 'Compte',
      'spec.accountVal': 'Gratuit • Sans inscription',
      'dl.tag': 'Téléchargement',
      'dl.title': 'Télécharger Teleremo PC Server',
      'dl.subtitle': 'Téléchargez en un clic et démarrez en quelques secondes.',
      'dl.cardTitle': 'Teleremo PC Server',
      'dl.cardDesc':
        'Programme d’installation simple conçu pour les ordinateurs Windows 10 et Windows 11. Double-cliquez simplement après le téléchargement.',
      'dl.chip1': 'Installation Rapide',
      'dl.chip2': '100% Gratuit',
      'dl.chip3': 'Mises à Jour Auto',
      'dl.winBtn': 'Télécharger pour Windows',
      'dl.pendingNote': "Le fichier d'installation est en cours de préparation et sera disponible ici très bientôt.",
      'faq.tag': 'Questions Fréquentes',
      'faq.title': 'Questions Utiles',
      'faq.q1': 'Faut-il internet ou un compte pour utiliser Teleremo ?',
      'faq.a1':
        'Non. Aucun compte ni mot de passe n’est nécessaire. Tant que le téléphone et le PC sont sur le même Wi-Fi de la maison, cela fonctionne aussitôt.',
      'faq.q2': "Que faire si Windows affiche un message de sécurité à l'installation ?",
      'faq.a2':
        'Windows peut afficher un message classique pour les nouveaux logiciels. Cliquez sur « Informations complémentaires » puis sur « Exécuter quand même » pour installer sereinement.',
      'faq.q3': 'Que faire si mon téléphone ne trouve pas mon ordinateur ?',
      'faq.a3':
        "Vérifiez que les deux appareils utilisent le même Wi-Fi de la maison (sans réseau invité ni données mobiles) et que l'icône Teleremo est active près de l'horloge Windows.",
      'faq.q4': 'Fermer la fenêtre arrête-t-il le programme ?',
      'faq.a4':
        "Non. La fenêtre disparaît simplement et le programme reste prêt près de l'horloge en bas à droite. Pour quitter complètement, faites un clic droit sur l'icône et choisissez Quitter.",
      'footer.desc': 'PC / TV Remote'
    }
  };

  const LANG_NAMES = {
    tr: 'Türkçe',
    en: 'English',
    zh: '中文',
    nl: 'Nederlands',
    es: 'Español',
    fr: 'Français'
  };

  const savedLang = localStorage.getItem('teleremo_lang');
  let currentLang = SUPPORTED_LANGS.includes(savedLang) ? savedLang : 'en';
  const savedTheme = localStorage.getItem('teleremo_theme');
  let currentTheme = savedTheme === 'dark' ? 'dark' : 'light';
  let latestExeAsset = null;
  let latestApkAsset = null;
  let latestTag = '';
  let latestDateIso = '';
  let lastActionKey = 'demo.readyMsg';

  function applyTheme(theme) {
    currentTheme = theme === 'dark' ? 'dark' : 'light';
    localStorage.setItem('teleremo_theme', currentTheme);
    document.documentElement.setAttribute('data-theme', currentTheme);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', currentTheme === 'dark' ? '#080C14' : '#E8EDF4');
    }

    const sunIcon = document.getElementById('themeIconSun');
    const moonIcon = document.getElementById('themeIconMoon');
    if (sunIcon && moonIcon) {
      sunIcon.classList.toggle('hidden', currentTheme !== 'dark');
      moonIcon.classList.toggle('hidden', currentTheme === 'dark');
    }
  }

  function applyLanguage(lang) {
    currentLang = SUPPORTED_LANGS.includes(lang) ? lang : 'tr';
    localStorage.setItem('teleremo_lang', currentLang);
    document.documentElement.lang = currentLang;

    const langCurrentLabel = document.getElementById('langCurrentLabel');
    if (langCurrentLabel) {
      langCurrentLabel.textContent = LANG_NAMES[currentLang] || 'English';
    }

    document.querySelectorAll('.lang-option').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === currentLang);
    });

    const dict = translations[currentLang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.innerHTML = dict[key];
      }
    });

    updateClientStatusLabel();
    updateActionFeedback();
    renderDownloadInfo();
  }

  // =========================================================
  // 2. Smooth Scroll Animation & Mobile Navigation
  // =========================================================
  function smoothScrollTo(targetEl, duration = 680) {
    const navOffset = 78;
    const startY = window.pageYOffset;
    const targetY = Math.max(0, targetEl.getBoundingClientRect().top + startY - navOffset);
    const diff = targetY - startY;
    if (Math.abs(diff) < 2) return;

    let startTime = null;
    const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      window.scrollTo(0, startY + diff * easeInOutCubic(progress));
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    }
    requestAnimationFrame(step);
  }

  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || !href.startsWith('#')) return; // e.g., updated to direct .exe download URL
      if (navLinks) navLinks.classList.remove('open');

      if (href === '#') {
        e.preventDefault();
        smoothScrollTo(document.body);
        return;
      }

      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        smoothScrollTo(target);
      }
    });
  });

  const themeToggleBtn = document.getElementById('themeToggle');
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
    });
  }

  const langPicker = document.getElementById('langPicker');
  const langPickerBtn = document.getElementById('langPickerBtn');
  const langPopover = document.getElementById('langPopover');

  function closeLangPopover() {
    if (langPopover) langPopover.classList.add('hidden');
    if (langPickerBtn) langPickerBtn.setAttribute('aria-expanded', 'false');
  }

  if (langPickerBtn && langPopover) {
    langPickerBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = langPopover.classList.contains('hidden');
      langPopover.classList.toggle('hidden', !willOpen);
      langPickerBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    });

    langPopover.querySelectorAll('.lang-option').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyLanguage(btn.getAttribute('data-lang'));
        closeLangPopover();
      });
    });

    document.addEventListener('click', (e) => {
      if (langPicker && !langPicker.contains(e.target)) {
        closeLangPopover();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeLangPopover();
    });
  }

  applyTheme(currentTheme);

  // =========================================================
  // 3. Interactive 15s PIN & Remote Simulator
  // =========================================================
  const TOTAL_DURATION = 30000;
  const CIRCLE_LENGTH = 2 * Math.PI * 110;
  const progressCircle = document.getElementById('demoProgressCircle');
  const pinText = document.getElementById('demoPinText');
  const pinInput = document.getElementById('demoPinInput');
  const pairBtn = document.getElementById('demoPairBtn');
  const autoPairBtn = document.getElementById('demoAutoPairBtn');
  const pairError = document.getElementById('demoPairError');
  const pairBox = document.getElementById('demoPairBox');
  const remoteControls = document.getElementById('demoRemoteControls');
  const actionFeedback = document.getElementById('demoActionFeedback');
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

  function updateActionFeedback() {
    if (!actionFeedback) return;
    actionFeedback.textContent = translations[currentLang][lastActionKey] || '';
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
      lastActionKey = 'demo.readyMsg';
      if (pairError) pairError.textContent = '';
      if (pairBox) pairBox.classList.add('hidden');
      if (remoteControls) remoteControls.classList.remove('hidden');
      updateActionFeedback();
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

  const actionKeyMap = {
    backward: 'demo.actBackward',
    play: 'demo.actPlay',
    forward: 'demo.actForward',
    voldown: 'demo.actVolDown',
    switch: 'demo.actSwitch',
    volup: 'demo.actVolUp'
  };

  document.querySelectorAll('.remote-btn[data-action]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const action = btn.getAttribute('data-action');
      lastActionKey = actionKeyMap[action] || 'demo.readyMsg';
      updateActionFeedback();
    });
  });

  setInterval(tickPinTimer, 100);
  tickPinTimer();

  // =========================================================
  // 4. Direct Installer Asset Resolver (No GitHub Links Shown)
  // =========================================================
  function formatBytes(bytes) {
    if (!bytes || Number.isNaN(bytes)) return '';
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  function formatDate(iso) {
    if (!iso) return '';
    const localeMap = {
      tr: 'tr-TR',
      en: 'en-US',
      zh: 'zh-CN',
      nl: 'nl-NL',
      es: 'es-ES',
      fr: 'fr-FR'
    };
    return new Date(iso).toLocaleDateString(localeMap[currentLang] || 'en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }

  function renderDownloadInfo() {
    const versionBadge = document.getElementById('releaseVersionBadge');
    const heroDownloadBtn = document.getElementById('heroDownloadBtn');
    const latestTagPill = document.getElementById('latestTagPill');
    const latestDate = document.getElementById('latestReleaseDate');
    const winDownloadBtn = document.getElementById('winDownloadBtn');
    const winDownloadLabel = document.getElementById('winDownloadLabel');
    const apkDownloadBtn = document.getElementById('apkDownloadBtn');
    const apkDownloadLabel = document.getElementById('apkDownloadLabel');
    const pendingNote = document.getElementById('downloadPendingNote');

    if (latestExeAsset) {
      const sizeStr = formatBytes(latestExeAsset.size);
      if (versionBadge) {
        versionBadge.textContent = latestTag ? `${latestTag} • ${sizeStr}` : sizeStr;
      }
      if (latestTagPill) {
        latestTagPill.textContent = latestTag ? `Windows • ${latestTag}` : 'Windows';
      }
      if (latestDate) {
        latestDate.textContent = formatDate(latestDateIso);
      }
      if (heroDownloadBtn) {
        heroDownloadBtn.href = latestExeAsset.browser_download_url;
      }
      if (winDownloadBtn) {
        winDownloadBtn.href = latestExeAsset.browser_download_url;
      }
      if (winDownloadLabel) {
        winDownloadLabel.textContent = `${translations[currentLang]['dl.winBtn']} (${sizeStr})`;
      }
      if (pendingNote) {
        pendingNote.classList.add('hidden');
      }
    } else {
      if (versionBadge) {
        versionBadge.textContent = translations[currentLang]['hero.latestBadge'];
      }
      if (latestTagPill) {
        latestTagPill.textContent = 'Windows';
      }
      if (latestDate) {
        latestDate.textContent = '';
      }
      if (heroDownloadBtn) {
        heroDownloadBtn.href = '#downloads';
      }
      if (winDownloadBtn) {
        winDownloadBtn.href = '#downloads';
      }
      if (winDownloadLabel) {
        winDownloadLabel.textContent = translations[currentLang]['dl.winBtn'];
      }
      if (pendingNote) {
        pendingNote.classList.remove('hidden');
      }
    }

    if (apkDownloadBtn && apkDownloadLabel) {
      if (latestApkAsset) {
        apkDownloadBtn.href = latestApkAsset.browser_download_url;
        apkDownloadLabel.textContent = `Android APK (${formatBytes(latestApkAsset.size)})`;
        apkDownloadBtn.classList.remove('hidden');
      } else {
        apkDownloadBtn.classList.add('hidden');
      }
    }
  }

  async function fetchLatestRelease(repo) {
    const res = await fetch(`https://api.github.com/repos/${repo}/releases`, {
      headers: { Accept: 'application/vnd.github+json' }
    });
    if (!res.ok) return null;
    const list = await res.json();
    if (!Array.isArray(list)) return null;
    return list.find((r) => !r.draft) || null;
  }

  async function loadDownloadAssets() {
    try {
      const release = await fetchLatestRelease(RELEASES_REPO);
      if (release && Array.isArray(release.assets)) {
        latestExeAsset = release.assets.find((a) => /\.exe$/i.test(a.name)) || null;
        latestApkAsset = release.assets.find((a) => /\.apk$/i.test(a.name)) || null;
        latestTag = release.tag_name || '';
        latestDateIso = release.published_at || '';
      }
    } catch {
      latestExeAsset = null;
      latestApkAsset = null;
    }
    renderDownloadInfo();
  }

  applyLanguage(currentLang);
  loadDownloadAssets();
})();
