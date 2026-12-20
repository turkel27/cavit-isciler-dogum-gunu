/* =====================================================================
   AYARLAR — Siteyi kişiselleştirmek için SADECE bu bölümü düzenlemen yeterli
   ===================================================================== */
const AYARLAR = {
  // Doğum günü tarihi (YYYY-AA-GG formatında). Geri sayım buna göre çalışır.
  dogumGunu: "2026-12-20",

  // Pastadaki mum sayısı (yaşı kadar yapabilirsin, çok fazlası sığmayabilir; 5-9 ideal)
  mumSayisi: 6,

  // Zarfın içindeki mektup. Satır atlamak için Enter'a basman yeterli (` ` arasında).
  mektup: `Sevgili Cavit,

Bugün senin günün! Hayatımıza kattığın her kahkaha, her sohbet ve her çılgınlık için teşekkür ederim.
Yeni yaşında yüzünden gülümsemen hiç eksik olmasın, tüm hayallerin bir bir gerçek olsun.

İyi ki doğdun, iyi ki varsın! ❤️`,
};

/* FOTOĞRAFLAR
   - Fotoğraflarını "photos" klasörüne koy (örn: photos/1.jpeg)
   - İstersen tarih ve yazı da ekleyebilirsin: { src: "photos/1.jpeg", tarih: "12.06.2023", yazi: "..." }
     Eklemezsen fotoğrafın altında hiçbir şey görünmez */
const FOTOGRAFLAR = [
  { src: "photos/1.jpeg" },
  { src: "photos/2.jpeg" },
  { src: "photos/3.jpeg" },
  { src: "photos/4.jpeg" },
  { src: "photos/5.jpeg" },
  { src: "photos/6.jpeg" },
  { src: "photos/7.jpeg" },
  { src: "photos/8.jpeg" },
  { src: "photos/9.jpeg" },
  { src: "photos/10.jpeg", yazi: "Daha nice yıllara ❤️" },
];

// Çevrilen kartlarda görünecek yeni yaş beklentileri (emoji = kartın ön yüzü)
const SEBEPLER = [
  { emoji: "🩺", metin: "Pediatri'yi geçtiğimiz bir yaş olsun" },
  { emoji: "❤️", metin: "Aşk dolu bir yaş olsun 😛" },
  { emoji: "👨‍🦲", metin: "Kafandaki saç teli kadar derdinin olduğu bir yaş olsun 😁" },
  { emoji: "💊", metin: "Beraber nice sözlüleri ilaçsız atlattığımız bir yıl olsun" },
  { emoji: "📸", metin: "Nice güzel anılar biriktireceğimiz bir yaş olsun" },
];

// Şans kurabiyesinden çıkacak rastgele dilekler (yeni yaş dilekleri)
const DILEKLER = [
  "Bu sene sözlüde hoca tam bildiğin yerden soracak, içime doğdu 🙏",
  "Nöbetler sakin geçecek, gece 3'te kimse seni aramayacak 📵",
  "Çayın hep demli, kahven hiç soğumamış olacak ☕",
  "Hiç beklemediğin bir anda çok güzel bir haber alacaksın, bekle 😏",
  "Biraz daha az dert, bol bol kahkaha. Anlaştık mı? 😂",
  "Cebin dolu, keyfin yerinde olsun kanka 💸",
  "Sevdiklerin hep yanında olsun, biz de dahil tabii 🫂",
];

/* =====================================================================
   1) İSİM ANİMASYONU — index.html'deki ismi harflere bölüp sırayla gösterir
   ===================================================================== */
const isimEl = document.getElementById("isim");
isimEl.innerHTML = [...isimEl.textContent]
  .map((harf, i) =>
    `<span style="animation-delay:${i * 0.08}s">${harf === " " ? "&nbsp;" : harf}</span>`)
  .join("");

/* =====================================================================
   2) GERİ SAYIM — AYARLAR.dogumGunu'na kalan süreyi her saniye günceller
   ===================================================================== */
function geriSayimGuncelle() {
  const simdi = new Date();
  const hedef = new Date(AYARLAR.dogumGunu + "T00:00:00");
  const fark = hedef - simdi;
  const mesaj = document.getElementById("geriSayimMesaj");
  const kutu = document.getElementById("geriSayim");

  // Doğum günü bugünse (veya geçtiyse) sayaç yerine kutlama mesajı göster
  if (fark <= 0) {
    kutu.style.display = "none";
    const ayniGun = simdi.toDateString() === hedef.toDateString();
    mesaj.textContent = ayniGun ? "🎉 Bugün senin günün! 🎉" : "Yeni yaşın kutlu olsun! 🎂";
    return;
  }

  document.getElementById("gun").textContent = Math.floor(fark / 864e5);
  document.getElementById("saat").textContent = Math.floor((fark / 36e5) % 24);
  document.getElementById("dakika").textContent = Math.floor((fark / 6e4) % 60);
  document.getElementById("saniye").textContent = Math.floor((fark / 1e3) % 60);
}
geriSayimGuncelle();
setInterval(geriSayimGuncelle, 1000);

/* =====================================================================
   3) KONFETİ — Canvas üzerinde mavi tonlarında kağıt parçaları yağdırır
   ===================================================================== */
const canvas = document.getElementById("konfeti");
const ctx = canvas.getContext("2d");
let parcalar = [];
const RENKLER = [	"#e5383b", "#ff4d5a", "#a4161a", "#ffffff", "#ff8fa3", "#ffd6d9"];

function boyutla() {
  canvas.width = innerWidth;
  canvas.height = innerHeight;
}
boyutla();
addEventListener("resize", boyutla);

// adet kadar konfeti parçası üretir
function konfetiPatlat(adet = 180) {
  for (let i = 0; i < adet; i++) {
    parcalar.push({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * canvas.height * 0.5,
      w: 6 + Math.random() * 6,
      h: 10 + Math.random() * 8,
      renk: RENKLER[Math.floor(Math.random() * RENKLER.length)],
      hiz: 2 + Math.random() * 4,
      salinim: Math.random() * Math.PI * 2,
      donus: Math.random() * 360,
    });
  }
}

// Her karede parçaları aşağı kaydırıp yeniden çizer
function konfetiCiz() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  parcalar.forEach((p) => {
    p.y += p.hiz;
    p.salinim += 0.05;
    p.x += Math.sin(p.salinim) * 1.5;
    p.donus += 5;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate((p.donus * Math.PI) / 180);
    ctx.fillStyle = p.renk;
    ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    ctx.restore();
  });
  // Ekrandan çıkan parçaları silerek performansı koru
  parcalar = parcalar.filter((p) => p.y < canvas.height + 30);
  requestAnimationFrame(konfetiCiz);
}
konfetiCiz();

/* =====================================================================
   4) BALONLAR — Arka planda rastgele boyut/hızda yükselen mavi balonlar
   ===================================================================== */
const balonKutusu = document.getElementById("balonlar");
const BALON_RENK = ["#e5383b", "#ff4d5a", "#ff8fa3", "#a4161a", "#ffd6d9"];
for (let i = 0; i < 14; i++) {
  const b = document.createElement("div");
  b.className = "balon";
  const olcek = 0.6 + Math.random() * 0.8;
  b.style.left = Math.random() * 100 + "vw";
  b.style.background = BALON_RENK[i % BALON_RENK.length];
  b.style.transform = `scale(${olcek})`;
  b.style.animationDuration = 12 + Math.random() * 14 + "s";
  b.style.animationDelay = -Math.random() * 20 + "s"; // negatif gecikme: sayfa açılır açılmaz ekranda olsunlar
  balonKutusu.appendChild(b);
}

/* =====================================================================
   5) MÜZİK — Ses dosyası gerekmeden "İyi ki doğdun" melodisini Web Audio ile çalar
   ===================================================================== */
// Her nota: [frekans (Hz), süre (vuruş)]  — 0 frekans = sus
const NOTALAR = [
  [392, .75], [392, .25], [440, 1], [392, 1], [523, 1], [494, 2],
  [392, .75], [392, .25], [440, 1], [392, 1], [587, 1], [523, 2],
  [392, .75], [392, .25], [784, 1], [659, 1], [523, 1], [494, 1], [440, 2],
  [698, .75], [698, .25], [659, 1], [523, 1], [587, 1], [523, 2], [0, 1.5],
];
let sesCtx = null;
let caliyor = false;
let muzikZamanlayici = null;
const muzikBtn = document.getElementById("muzikBtn");

function melodiCal() {
  if (!caliyor) return;
  const vurus = 0.45; // saniye cinsinden bir vuruşun uzunluğu
  let t = sesCtx.currentTime + 0.05;
  NOTALAR.forEach(([frekans, sure]) => {
    if (frekans) {
      // Müzik kutusu tınısı: üçgen dalga + hızla sönen ses
      const osc = sesCtx.createOscillator();
      const kazanc = sesCtx.createGain();
      osc.type = "triangle";
      osc.frequency.value = frekans;
      kazanc.gain.setValueAtTime(0.25, t);
      kazanc.gain.exponentialRampToValueAtTime(0.001, t + sure * vurus * 0.95);
      osc.connect(kazanc).connect(sesCtx.destination);
      osc.start(t);
      osc.stop(t + sure * vurus);
    }
    t += sure * vurus;
  });
  // Melodi bitince baştan tekrar çal
  muzikZamanlayici = setTimeout(melodiCal, (t - sesCtx.currentTime) * 1000);
}

function muzikAcKapa(zorlaAc = false) {
  sesCtx = sesCtx || new (window.AudioContext || window.webkitAudioContext)();
  if (caliyor && !zorlaAc) {
    caliyor = false;
    clearTimeout(muzikZamanlayici);
    sesCtx.suspend();
  } else if (!caliyor) {
    caliyor = true;
    sesCtx.resume();
    melodiCal();
  }
  muzikBtn.classList.toggle("caliyor", caliyor);
}
muzikBtn.addEventListener("click", () => muzikAcKapa());

/* =====================================================================
   6) SÜRPRİZ BUTONU — Konfeti + müzik başlatır, sayfayı pastaya kaydırır
   ===================================================================== */
document.getElementById("surprizBtn").addEventListener("click", () => {
  konfetiPatlat(250);
  muzikAcKapa(true);
  setTimeout(() => document.querySelector(".pasta-bolum").scrollIntoView({ behavior: "smooth" }), 1200);
});

/* =====================================================================
   7) PASTA & MUMLAR — Tıklayarak ya da mikrofona üfleyerek söndürülür
   ===================================================================== */
const mumKutusu = document.getElementById("mumlar");
for (let i = 0; i < AYARLAR.mumSayisi; i++) {
  mumKutusu.insertAdjacentHTML("beforeend", '<div class="mum"><div class="alev"></div></div>');
}
const mumlar = [...document.querySelectorAll(".mum")];

function mumSondur(mum) {
  if (mum.classList.contains("sondu")) return;
  mum.classList.add("sondu");
  // Tüm mumlar sönünce kutlama
  if (mumlar.every((m) => m.classList.contains("sondu"))) {
    document.getElementById("dilekMesaj").textContent = "Dileğin kabul olsun! 🎉🎂";
    konfetiPatlat(300);
    mikrofonuKapat();
  }
}
mumlar.forEach((m) => m.addEventListener("click", () => mumSondur(m)));

// Mikrofon: ses seviyesi belli bir eşiği geçince (üfleme) mumları tek tek söndürür
let mikrofonAkisi = null;
document.getElementById("mikrofonBtn").addEventListener("click", async () => {
  try {
    mikrofonAkisi = await navigator.mediaDevices.getUserMedia({ audio: true });
    const actx = new (window.AudioContext || window.webkitAudioContext)();
    const analiz = actx.createAnalyser();
    actx.createMediaStreamSource(mikrofonAkisi).connect(analiz);
    const veri = new Uint8Array(analiz.frequencyBinCount);
    document.getElementById("mikrofonBtn").textContent = "🌬️ Şimdi üfle!";

    (function dinle() {
      if (!mikrofonAkisi) return;
      analiz.getByteFrequencyData(veri);
      const ortalama = veri.reduce((a, b) => a + b, 0) / veri.length;
      if (ortalama > 45) {
        const yanan = mumlar.find((m) => !m.classList.contains("sondu"));
        if (yanan) mumSondur(yanan);
      }
      requestAnimationFrame(dinle);
    })();
  } catch {
    document.getElementById("mikrofonBtn").textContent = "Mikrofon izni yok, mumlara tıkla 🙂";
  }
});
function mikrofonuKapat() {
  if (mikrofonAkisi) mikrofonAkisi.getTracks().forEach((t) => t.stop());
  mikrofonAkisi = null;
}

/* =====================================================================
   8) GALERİ — FOTOGRAFLAR listesinden polaroid kartlar üretir
   ===================================================================== */
// Fotoğraf bulunamazsa gösterilecek mavi yer tutucu görsel
const YER_TUTUCU = "data:image/svg+xml," + encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 300'>
     <rect width='300' height='300' 	fill='#ffd6d9'/>
     <text x='150' y='160' font-size='90' 	text-anchor='middle'>❤️</text>
     <text x='150' y='230' font-size='18' text-anchor='middle' 	fill='#3b0a0f' font-family='sans-serif'>Fotoğraf ekle</text>
   </svg>`
);

const galeri = document.getElementById("galeri");
FOTOGRAFLAR.forEach((foto, i) => {
  const kart = document.createElement("div");
  kart.className = "polaroid";
  kart.style.setProperty("--aci", `${i % 2 ? 3 : -3}deg`); // kartlar sırayla sağa/sola eğik
  // Tarih ve yazı sadece doldurulmuşsa eklenir
  kart.innerHTML = `
    <img src="${foto.src}" alt="${foto.yazi || "Cavit"}" loading="lazy" />
    ${foto.tarih ? `<span class="tarih">📅 ${foto.tarih}</span>` : ""}
    ${foto.yazi ? `<p>${foto.yazi}</p>` : ""}`;
  const img = kart.querySelector("img");
  img.onerror = () => { img.onerror = null; img.src = YER_TUTUCU; };
  const altYazi = [foto.tarih, foto.yazi].filter(Boolean).join(" — ");
  kart.addEventListener("click", () => lightboxAc(img.src, altYazi));
  galeri.appendChild(kart);
});

// Lightbox: tıklanan fotoğrafı tam ekran gösterir
const lightbox = document.getElementById("lightbox");
function lightboxAc(src, yazi) {
  document.getElementById("lightboxImg").src = src;
  document.getElementById("lightboxYazi").textContent = yazi;
  lightbox.classList.add("acik");
}
lightbox.addEventListener("click", () => lightbox.classList.remove("acik"));
addEventListener("keydown", (e) => e.key === "Escape" && lightbox.classList.remove("acik"));

/* =====================================================================
   9) SEBEP KARTLARI — Tıklayınca 3D dönen kartlar
   ===================================================================== */
const sebepKutusu = document.getElementById("sebepler");
SEBEPLER.forEach(({ emoji, metin }) => {
  sebepKutusu.insertAdjacentHTML("beforeend", `
    <div class="kart">
      <div class="kart-ic">
        <div class="kart-on">${emoji}</div>
        <div class="kart-arka">${metin}</div>
      </div>
    </div>`);
});
sebepKutusu.addEventListener("click", (e) => {
  const kart = e.target.closest(".kart");
  if (kart) kart.classList.toggle("cevrildi");
});

/* =====================================================================
   10) MEKTUP — Zarfa tıklanınca metni daktilo gibi harf harf yazar
   ===================================================================== */
const zarf = document.getElementById("zarf");
const mektupEl = document.getElementById("mektup");
zarf.addEventListener("click", () => {
  if (zarf.classList.contains("acik")) return;
  zarf.classList.add("acik");
  mektupEl.classList.add("yaziyor");
  let i = 0;
  const yaz = setInterval(() => {
    mektupEl.textContent = AYARLAR.mektup.slice(0, ++i);
    if (i >= AYARLAR.mektup.length) {
      clearInterval(yaz);
      mektupEl.classList.remove("yaziyor");
      konfetiPatlat(120);
    }
  }, 35);
});

/* =====================================================================
   11) ŞANS KURABİYESİ — Her tıklamada farklı rastgele dilek
   ===================================================================== */
let sonDilek = -1;
document.getElementById("kurabiyeBtn").addEventListener("click", () => {
  let n;
  do { n = Math.floor(Math.random() * DILEKLER.length); } while (n === sonDilek);
  sonDilek = n;
  const el = document.getElementById("kurabiyeMesaj");
  el.textContent = DILEKLER[n];
  el.classList.remove("yeni");
  void el.offsetWidth; // animasyonu yeniden tetiklemek için
  el.classList.add("yeni");
  konfetiPatlat(60);
});

/* =====================================================================
   12) KAYDIRMA ANİMASYONU — Bölümler ekrana girdikçe belirir
   ===================================================================== */
const gozlemci = new IntersectionObserver((girdiler) => {
  girdiler.forEach((g) => g.isIntersecting && g.target.classList.add("gorunur"));
}, { threshold: 0.15 });
document.querySelectorAll(".bolum").forEach((b) => gozlemci.observe(b));

document.getElementById("yil").textContent = new Date().getFullYear();
