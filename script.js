let isonUrunleri = [{id: 1, isim: "Mekanik Klavye", fiyat: 1200},
                    {id: 2, isim: "Asus Laptop", fiyat:50000},
                    {id: 3, isim: "Logitech Mouse", fiyat: 4000},
                    {id: 4, isim: "Şarj Kablosu", fiyat: 4000},
                    {id: 5, isim: "İpad", fiyat: 4000},
                    {id: 6, isim: "Samsung S24 Ultra", fiyat: 4000},
                    {id: 7, isim: "Logitech Mouse", fiyat: 4000},
                    {id: 8, isim: "Logitech Mouse", fiyat: 4000},
                    {id: 9, isim: "Logitech Mouse", fiyat: 4000}    

];

let kullaniciSepeti = JSON.parse(localStorage.getItem("isonSepeti")) || [];

function vitrinHazirla(){
    let isonUrunleriDon = isonUrunleri.map(urun =>{
        return `<div class="urun-karti">
                <h3>${urun.isim}</h3>
                <p>${urun.fiyat} TL</p>
                <button onclick="sepeteEkle(${urun.id})">Sepete Ekle</button>
                </div>`
    }).join("");

    document.getElementById("vitrin").innerHTML = isonUrunleriDon;
}

vitrinHazirla();
sepetiGuncelle();

function sepeteEkle(gelenId) {
    // 1. Tıklanan ürünü ana depodan bul
    let secilenUrun = isonUrunleri.find(urun => urun.id === gelenId);

    // 2. Acaba bu ürün şu an "kullaniciSepeti" içinde zaten VAR MI? (.find ile sepeti kontrol et)
    let sepettekiUrun = kullaniciSepeti.find(urun => urun.id === gelenId);

    if (sepettekiUrun) {
        // Ürün zaten sepette varsa, sadece "adet" sayısını 1 artır.
        sepettekiUrun.adet += 1;
    } else {
        // Ürün sepette YOKSA, ilk defa ekleniyordur.
        // GÖREV: Spread (...) operatörünü kullanarak secilenUrun'un tüm özelliklerini al 
        // ve yanına "adet: 1" özelliğini ekleyerek sepete pushla!
        kullaniciSepeti.push({ ...secilenUrun, adet: 1 }); 
    }

    // 3. Konsola yazdır ve kasayı güncelle
    console.log("Sepetin güncel hali:", kullaniciSepeti);
    sepetiGuncelle();
}

function sepetiGuncelle(){
    // 1.KullaniciSepetei dizisindeki tüm ürünlerin fiyatlarını reduce ile topla 
    let toplam = kullaniciSepeti.reduce((kasa, urun) => kasa + (urun.fiyat * urun.adet), 0);

    // 2. HTML'de id'si "toplamFiyat" olan span etiketini bul ve içine bu toplamı yazdır (.innerText Kullanabilirsin)
    document.getElementById("toplamFiyat").innerText = toplam;

    // YENİ EKLENEN KOD: Sepetin son halini kasaya kilitle
    localStorage.setItem("isonSepeti", JSON.stringify(kullaniciSepeti));
    
    sepetiEkranaBas();  
}

function sepetiEkranaBas(){
    // 1. Eğer sepet boşsa ekranda uyarı kalsın
    if(kullaniciSepeti.length === 0){
        document.getElementById("sepetListesi").innerHTML ="<p style='color: #777;'>Sepetiniz şu an boş.</p>";
        return; // kodu burada kes
    }

    // 2. Sepeti map makinesine sok ve HTML üret
    let sepetHTML = kullaniciSepeti.map(urun => {
        return `
                <div style="display: flex; justify-content: space-between; border-bottom: 1px solid #eee; padding: 10px 0; font-size: 1.2rem;">
                    <span><b>${urun.isim}</b> (x${urun.adet})</span>
                    <span style="color: #e94560; font-weight: bold;">${urun.fiyat * urun.adet} TL</span>
                    <button onclick="sepettenCikar(${urun.id})" style="background-color: #dc3545; padding: 5px 10px; width: auto;">🗑️</button>
                </div>
        `;
    }).join("");

    // 3. Çıkan sonucu ekrana gönder
    document.getElementById("sepetListesi").innerHTML = sepetHTML;

}

function sepettenCikar(gelenId){ 
    // 1. Süzgeci çalıştır: "urun.id'si gelenId'ye EŞİT OLMAYANLARI" filtrele ve sepeti güncelle.
    kullaniciSepeti = kullaniciSepeti.filter(urun => urun.id !== gelenId);// BURAYI SEN DOLDUR

    // 2. Sepet değiştiği için kasayı ve ekranı tekrar güncellememiz lazım!
    sepetiGuncelle();
}

