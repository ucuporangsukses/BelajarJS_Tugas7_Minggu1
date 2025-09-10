// //nosatu
// // Deklarasi array
// let teman = ['Budi', 'Andi', 'Siti', 'Rina', 'Dewi'];

// // Baru deh bisa akses
// console.log("Nama pertama: " + teman[0]);
// console.log("Nama terakhir: " + teman[teman.length - 1]);
// console.log("Total nama: " + teman.length);


// // soal no2
// let hobi = ["coding","baca buku","nonton film"];
// hobi.push("main bola");
// hobi.push("healing")
// console.log(hobi);

//soal no3
let matapelajaran = [`bahasa inggris`,`Matematika`,`Ipa`,`Fisika`];
matapelajaran.pop();
console.log(matapelajaran);

//soal no4
let angka = [1,2,3,4,5];
for (let i = 0; i < angka.length; i++) {
    console.log(angka[i]);

}
//soal no5
let kota = ["kota tangerang","kota bandung","kota jakarta","kota banyuwangi","kota magelang"]
let posisi = kota.indexOf("kota jakarta");
console.log(posisi);

//soal no6
let kdrama = ["vilgilante","lost","fight for my way","bloodhouds"];
kdrama[2] ="moving"
console.log(kdrama);

//soal no7
let olahraga = ["push up","sheet up","bridge"];
olahraga.unshift("bridge");
console.log(olahraga);

//soal no8
let bulan = ["januari","februari","maret","april","mei"];
let bulanpertama = bulan.shift();
console.log(bulanpertama);
console.log(bulan)

// soal no 9
let makananBerat = ["nasi goreng","sate","wagyu a5"]
let makananRingan = ["popcorn","dimsum","biskuit"]
let gabungan = makananBerat.concat(makananRingan);
console.log(gabungan);


//soal no 10
let urutanhuruf = ["a","b","c","d","e"];
urutanhuruf.reverse();
console.log(urutanhuruf);

//soal no 11]
let nama = ["Nam-Jo-Hyuk","Kim-Taeri","Goyounjung","Ma-Dong-Seok","ji-chang-wook","kim yusuf"]
nama.sort();
console.log(nama);

//soal no 12
let jadwalpelajaran = ["Programer Full Stack","Bahasa Korea","Tauhid"]
let ada = jadwalpelajaran.includes("Bahasa Korea");
console.log(ada);

// soal no 13
let hari = ["senin","selasa","rabu","kamis","jumat","sabtu","minggu"];
let harikerja = hari.slice(0,4);
console.log(harikerja);

//soal no 14
let negara = ["indonesia",'South Korea',"Japan","Arab Saudi","switserland"];
negara.forEach(function(negara, index) {
    console.log(`negara ${index + 1}: ${negara}`);
});

//soal no 15
let angkametahan = [1, 2, 3];
let dikali2 = angka.map(function(num) {
    return num * 2;mentahan
});
console.log(dikali2); // Output: [2, 4, 6]

//soal no 16
let nilai = [45, 60, 72, 88, 90, 55, 100, 69, 73, 30,] 
let lulus1 = nilai.filter(function(lulus) {
    return lulus >= 70;

});
console.log(lulus1);

//soal no 17)
let belanja = [300000,750000,150000,];
let totalbelaja = belanja.reduce(function(sum, harga) {
    return sum + harga;
}, 0);
console.log(totalbelaja);

//soal no 18
let namateman = ["zidan","zaki","tsaqof","irgi"];
let cari = namateman.find(function(item) {
    return item.length > 5;
});
console.log(cari);

//soal no 19
let tinggiBadan = [160, 145, 172, 150];

let adaTinggi = tinggiBadan.some(function(tb) {
    return tb >= 170;
});

let semuaTinggi = tinggiBadan.every(function(tb) {
    return tb >= 150;
});

console.log(adaTinggi);
console.log(semuaTinggi);

//soal no 20
let data = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let angkaGanjil = data.filter(function(num) {return num % 2 === 1}); 
console.log(angkaGanjil);
let angkaperkalian = angkaGanjil.map(function(num) {return num * 2});
console.log(angkaperkalian)
let total = angkaperkalian.reduce(function(sum, num) {return sum + num})
console.log(total);

