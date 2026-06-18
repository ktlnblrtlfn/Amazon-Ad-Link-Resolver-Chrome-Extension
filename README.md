# Amazon Ad Link Resolver Chrome Extension

[**English**](#english) | [**Türkçe**](#türkçe)

---

<a id="english"></a>
## English

### What is this?
This is a lightweight Google Chrome extension (Manifest V3) that resolves blocked Amazon ad redirection links (such as those served via `aax-eu.amazon.de` or `amazon-adsystem.com`) and routes you directly to the original product pages.

### Why do I need this?
If you are using a network-level ad blocker like **AdGuard**, **Pi-hole**, or custom hosts files, these systems block ad-tracking domains. Since Amazon serves some sponsored/ad products through these tracking domains, clicking on them results in a **"This site can't be reached" (DNS_PROBE_FINISHED_NXDOMAIN)** error. 

Instead of disabling your ad blocker, this extension intercepts those clicks, parses the destination URL, and navigates you straight to the product page on Amazon.

### Key Features
- **Automatic DOM Scanning**: Instantly rewrites sponsored link URLs to the clean product URLs on page load.
- **Click Interception Fallback**: Dynamically intercepts clicks on runtime-generated ad elements.
- **Global Amazon TLD Support**: Works on all Amazon regional domains (`.com`, `.de`, `.co.uk`, `.com.tr`, `.co.jp`, etc.).
- **Background Redirection**: Uses `chrome.declarativeNetRequest` to redirect external navigation requests to ad servers.
- **Stats Dashboard**: A premium, animated popup UI showing how many ad redirections have been resolved.

### Installation Guide
1. **Download the code**: Clone or download this repository to your local machine.
2. **Open Extensions**: Launch Google Chrome and navigate to `chrome://extensions/`.
3. **Enable Developer Mode**: Toggle the **Developer mode** switch in the top-right corner.
4. **Load Unpacked**: Click on the **Load unpacked** button in the top-left corner.
5. **Select Folder**: Select the `amazon_ad_resolver` directory containing these files.
6. **Start Browsing**: Pin the extension to your toolbar to monitor bypassed links in real-time!

---

<a id="türkçe"></a>
## Türkçe

### Bu Nedir?
Bu eklenti, engellenen Amazon reklam yönlendirme linklerini (örneğin `aax-eu.amazon.de` veya `amazon-adsystem.com` üzerindeki linkler) çözümleyerek sizi doğrudan orijinal ürün sayfasına ulaştıran hafif bir Google Chrome eklentisidir (Manifest V3).

### Neden İhtiyacım Var?
Eğer modeminizde veya tarayıcınızda **AdGuard**, **Pi-hole** veya özel hosts dosyaları gibi ağ düzeyinde bir reklam engelleyici kullanıyorsanız, bu sistemler reklam takip alan adlarını engeller. Amazon sponsorlu ürün linklerini bu takip siteleri üzerinden yönlendirdiği için linke tıkladığınızda **"Bu siteye ulaşılamıyor" (DNS_PROBE_FINISHED_NXDOMAIN)** hatası alırsınız.

Bu eklenti, reklam engelleyicinizi devre dışı bırakmanıza gerek kalmadan tıklamayı yakalar, orijinal ürün linkini ayıklar ve sizi doğrudan ürüne yönlendirir.

### Temel Özellikler
- **Otomatik DOM Tarama**: Sayfa yüklendiğinde sponsorlu reklam linklerinin `href` adreslerini doğrudan ürünün temiz linkiyle günceller.
- **Tıklama Yakalama (Fallback)**: Dinamik olarak sonradan yüklenen reklam nesnelerine tıklandığında yönlendirmeyi yakalar.
- **Küresel Amazon Desteği**: Tüm bölgesel Amazon alan adlarında (`.com`, `.de`, `.co.uk`, `.com.tr`, `.co.jp`, vb.) otomatik çalışır.
- **Arka Plan Yönlendirmesi**: `chrome.declarativeNetRequest` kuralları ile harici sitelerden gelen reklam linki isteklerini de temiz linke çevirir.
- **Sayaç Paneli**: Koyu tema ile tasarlanmış modern kontrol panelinde engeli aşarak çözülen yönlendirme sayılarını canlı olarak görebilirsiniz.

### Kurulum Kılavuzu
1. **Kodları İndirin**: Bu repoyu bilgisayarınıza indirin veya klonlayın.
2. **Uzantıları Açın**: Google Chrome'u açıp adres çubuğuna `chrome://extensions/` yazın.
3. **Geliştirici Modunu Açın**: Sağ üst köşede bulunan **Geliştirici modu** seçeneğini aktif hale getirin.
4. **Paketlenmemiş Öğeyi Yükleyin**: Sol üst köşedeki **Paketlenmemiş öğe yükle** butonuna tıklayın.
5. **Klasörü Seçin**: İndirdiğiniz dosyaların yer aldığı `amazon_ad_resolver` klasörünü seçin.
6. **Kullanmaya Başlayın**: Aşılmış reklam sayılarını gerçek zamanlı takip etmek için eklentiyi araç çubuğunuza sabitleyebilirsiniz!
