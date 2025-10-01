// CODE JAVASCRIPT 

//=======================
//FUNGSI kirim data checkout ke whatsApp
//=======================
function kirimWastsApp(e){
    e.preventDefault();
    let nama = document.getElementById("nama").value;
    let alamat= document.getElementById("alamat").value;
    let hp = document.getElementById("hp").value;

    // Buat isi pesan WhatsApp
    let pesan = `Halo, saya ${nama}, ingin pesan. Alamat: ${alamat}, Nomer HP: ${hp}`;
    
    // Buka link WhatsApp dengan isi pesan
    window.open("https://wa.me/6281234567890?text=" + encodeURIComponent(pesan), "_blank");

    //Tampilkan toast notifikasi berhasil
    showToast("pesanan berhasil dikirim ke whatsApp!");
}

//=======================
//CEK LOGIN USER dengan localStorage
//=======================
const user = JSON.parse(localStorage.getItem("loggedInUser"));
if(user){
    document.getElementById("loginMenu").innerHTML = '<a href="#">Halo, ${user.nama}</a>';
    document.getElementById("registerMenu").innerHTML = '<a href="#" id="logoutBtn">Logout</a>';

    // Tambahkan event untuk logout
    document.getElementById("logoutBtn").addEventListener("click", function(e){
        e.preventDefault()
        localStorage.removeItem("loggedInUser");
        showToast("Anda telah logout!");
        window.location.reload()
    });
}

//=======================
// FUNGSI keranjang Belanja
//=======================
let keranjang = [];
const tobolTambah = document .querySelectorAll(".tambah-keranjang");

// Tambahkan produk saat tombol diklik
tombolTambah.array.forEach((btn) => {
    btn.addEventListener("click", () => {
        const produkItem = btn.parentElemant;
        const namaProduk = produkItem.querySelector("h3").innerText;
        const hargaProduk = parseInt(produkItem.querySelector("p").innerText.replace("Rp", "").replace(".", ""));

        // Cek apakah produk sudah ada di keranjang
        const cekProduk = keranjang.find(item => item.nama === namaProduk);
        if(cekProduk){
            cekProduk.jumlah += 1;
        } else {
            keranjang.push({nama: namaProduk, harga: hargaProduk, jumlah:1});
        }
        renderkeranjang();

        // Tampilan notifikasi toast
        showToast(`${namaProduk} ditambahkan ke keranjang!`);
    });
});

//=======================
// Fungsi render keranjang
//=======================
function renderkeranjang(){
    const daftar = document.getElementById("daftar-keranjang");
    daftar.innerHTML = "";
    let total = 0;

    keranjang.forEach((item,i) => {
        const subtotal = item.harga * item.jumlah;
        total += subtotal;

        // Tambahkan baris tabel untuk setiap item
        daftar.innerHTML += `<tr>
            <td>$(item)
        </tr>`
    }