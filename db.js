const fs = require('fs');
const path = require('path');

const dataFile = path.join(__dirname, 'data.json');

// Varsayılan İlk Veriler (Veritabanı Dosyası Yoksa Oluşturulacak)
const INITIAL_DATA = {
    projects: [
        {
            id: 1,
            title: "Oyun Terapisi Destekleri",
            summary: "Çocukların duygusal dışavurumlarını destekleyici eğitici materyal ve oyun tasarımları.",
            details: "<p><strong>Proje Özeti:</strong> Oyun terapisi, çocukların duygusal sorunlarını ve içsel çatışmalarını ifade etmeleri için harika bir araçtır. Bu proje kapsamında geliştirdiğim oyun setinde, çocukların olayları sembolik olarak canlandırabileceği karakter figürleri, özel duygu kartları ve hikaye tahtası materyalleri yer alıyor.</p>",
            image_url: "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&w=400&q=80",
            badge: "Materyal Tasarımı"
        },
        {
            id: 2,
            title: "0-6 Yaş Gelişim Evreleri",
            summary: "Fiziksel, bilişsel ve duygusal aşamaların detaylı analizi ve pratik aile gözlemlerim.",
            details: "<p><strong>İnceleme Kapsamı:</strong> 0-6 yaş arası altın çağ olarak nitelendirilen bu dönemde çocukların motor becerilerinden dil edinimine kadar tüm alanlardaki kilometre taşlarını inceledim. Gözlemsel notlar ve bilimsel kaynaklarla desteklenen detaylı raporlar oluşturdum.</p>",
            image_url: "https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?auto=format&fit=crop&w=400&q=80",
            badge: "Akademik Makale"
        },
        {
            id: 3,
            title: "Bilişsel Gelişim Aktiviteleri",
            summary: "Çocukların problem çözme becerilerini artıran akademik vaka analizleri ve interaktif etkinlikler.",
            details: "<p><strong>Etkinlik Amacı:</strong> Piagetyen teoriye göre hazırlanmış bu bilişsel aktiviteler, çocukların soyut düşünme ve nesne sürekliliği algılarını uyaracak şekilde kurgulandı.</p>",
            image_url: "https://plus.unsplash.com/premium_photo-1663045610815-5c1cfb9b23b1?auto=format&fit=crop&w=400&q=80",
            badge: "Vaka Eğitimi"
        }
    ],
    blogs: [
        {
            id: 1,
            title: "2 Yaş Sendromu ile Nasıl Başa Çıkılır?",
            summary: "Kriz anlarında sakin kalmanın yolları ve sınır koymanın pedagojik incelikleri...",
            details: "<p><strong>İki yaş sendromu</strong>, çocukların bağımsızlıklarını ilan ettikleri ve 'Benliğin inşası' olarak bilinen muazzam doğal bir evredir. Bu süreçte çocuk sıklıkla 'hayır' kelimesini kullanır ve kendi dediğinin olmasını ister.</p>",
            date: "12 Ekim 2026"
        },
        {
            id: 2,
            title: "Ekran Süresi Çocukları Nasıl Etkiler?",
            summary: "Teknolojinin çocukların bilişsel süreçlerine olan etkisi üzerine son akademik çalışmalar...",
            details: "<p>Amerikan Psikiyatri Birliği'nin güncel verilerine göre 0-2 yaş arasındaki çocukların ekranla buluşması beynin frontal korteks gelişimini pasif duruma getirmektedir. Çocukların ekran karşısında uzun kalması bilişsel gelişimine ket vurur.</p>",
            date: "05 Eylül 2026"
        }
    ],
    messages: [],
    settings: {
        aboutText: "Çocuk gelişimi alanında, teorik bilgiyi pratik uygulamalarla birleştirme tutkusuna sahibim. Bu platform, çocukların gelişim evrelerini ve bu süreçte kullanılan materyallerin etkisini incelediğim bir serüven.",
        email: "merve@ornekdomain.com",
        linkedin: "#",
        instagram: "#",
        twitter: "#",
        youtube: "#",
        heroImage: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80",
        aboutImage: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=600&q=80"
    }
};

// data.json yoksa otomatik oluştur
if (!fs.existsSync(dataFile)) {
    fs.writeFileSync(dataFile, JSON.stringify(INITIAL_DATA, null, 4));
}

module.exports = {
   getData: () => JSON.parse(fs.readFileSync(dataFile, 'utf8')),
   saveData: (data) => fs.writeFileSync(dataFile, JSON.stringify(data, null, 4))
};
