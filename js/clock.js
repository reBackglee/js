// 1. ADIM: Kullanıcıdan İsmi Alıp Ekrana Yazdırma
let userName = prompt("Lütfen adınızı giriniz:"); // Kullanıcıdan input alıyoruz
let myName = document.querySelector("#myName"); // HTML'deki ismin yazılacağı yeri seçiyoruz

if (userName) {
    // Eğer kullanıcı bir isim girdiyse, isimi büyük harfe çevirip yazdırıyoruz
    myName.innerHTML = `${userName}`; 
} else {
    // Kullanıcı boş bırakırsa varsayılan bir metin atayabiliriz
    myName.innerHTML = "Misafir";
}

// 2. ADIM: Saati ve Günü Gösteren Fonksiyon
function showTime() {
    let date = new Date(); // Şu anki tarih ve saat bilgisini alıyoruz
    let h = date.getHours(); // Saat
    let m = date.getMinutes(); // Dakika
    let s = date.getSeconds(); // Saniye
    let d = date.getDay(); // Haftanın günü (0-6 arası sayı döner)

    // Günler dizisi (0=Pazar olduğu için sıralama Pazar'dan başlar)
    let days = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];
    let dayName = days[d]; // Gün ismini diziden çekiyoruz

    // Görünümü güzelleştirmek için (Tek haneli sayıların başına 0 ekleme)
    // Örneğin 9 yerine 09 yazsın
    h = h < 10 ? "0" + h : h;
    m = m < 10 ? "0" + m : m;
    s = s < 10 ? "0" + s : s;

    // Ekrana yazılacak formatı oluşturuyoruz
    let time = `${h}:${m}:${s} ${dayName}`;

    // HTML'deki saat alanını seçip içine yazdırıyoruz
    document.querySelector("#myClock").innerHTML = time;

    // Fonksiyonun her 1 saniyede (1000 milisaniye) bir tekrar çalışmasını sağlıyoruz
    setTimeout(showTime, 1000);
}

// Fonksiyonu ilk kez çağırıyoruz ki sayfa açılır açılmaz saat görünsün
showTime();