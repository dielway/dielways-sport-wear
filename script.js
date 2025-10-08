console.log("Website Dielways Sport Wear berhasil dijalankan!");

const button = document.querySelector(".hero button");
button.addEventListener("click", () => {
  alert("Segera hadir koleksi terbaru Dielways Sport Wear!");
});

const detailButtons = document.querySelectorAll(".lihat-detail");

detailButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const namaProduk = button.getAttribute("data-produk");
    alert('Detail produk: ${namaProduk}\n\nSegera hadir di katalog online Dielways Sport Wear!');
  });
});