
/* =================================
   PENGATURAN TOKO
================================= */

// GANTI NOMOR DENGAN NOMOR ASLI
// Format: 628xxxxxxxxxx (tanpa + dan spasi)

const ADMIN_WA = "628XXXXXXXXXX";
const SUWARDI_WA = "628XXXXXXXXXX";


/* =================================
   DATA PRODUK
================================= */

// Harga isi dengan harga asli dari agen.
// Foto bisa diganti melalui folder images.

const products = [
  {
    name: "Espessia Coklat",
    category: "Espessia",
    price: 190000,
    image: "espessia coklat.jpg"
  },
  {
    name: "Espessia Vanilla",
    category: "Espessia",
    price: 190000,
    image: "espessia vanilla.webp"
  },
  {
    name: "TamTam",
    category: "Stick",
    price: 0,
    image: "images/tam-tam.jpg"
  },
  {
    name: "Maxswich",
    category: "Sandwich",
    price: 0,
    image: "images/maxswich.jpg"
  },
  {
    name: "Espessia",
    category: "Cone",
    price: 0,
    image: "images/produk-lain.jpg"
  },
  {
    name: "Produk Indoeskrim Lainnya",
    category: "Lainnya",
    price: 0,
    image: "images/produk-lain.jpg"
  }
];


/* =================================
   KATALOG PRODUK
================================= */

const grid = document.getElementById("productGrid");
const search = document.getElementById("searchInput");
const filters = document.querySelectorAll(".filter");

let activeCategory = "Semua";

function rupiah(price) {
  if (!price) return "Hubungi untuk harga";
  return "Rp" + price.toLocaleString("id-ID");
}

function renderProducts() {
  const keyword = search.value.toLowerCase();

  const filtered = products.filter(product => {
    const matchName = product.name.toLowerCase().includes(keyword);
    const matchCategory =
      activeCategory === "Semua" ||
      product.category === activeCategory;

    return matchName && matchCategory;
  });

  document.getElementById("productCount").textContent =
    filtered.length + " Produk";

  if (filtered.length === 0) {
    grid.innerHTML =
      '<div class="empty-result">Produk tidak ditemukan.</div>';
    return;
  }

  grid.innerHTML = filtered.map((product, index) => `
    <article class="product-card">
      <div class="product-image">
        <img
          src="${product.image}"
          alt="${product.name}"
          onerror="this.style.display='none';this.nextElementSibling.style.display='block'"
        >
        <div class="no-image" style="display:none">
          Foto produk belum tersedia
        </div>
      </div>

      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <h3>${product.name}</h3>
        <div class="product-price">${rupiah(product.price)}</div>
        <button class="order-button" onclick="orderProduct(${products.indexOf(product)})">
          Pesan Produk
        </button>
      </div>
    </article>
  `).join("");
}

search.addEventListener("input", renderProducts);

filters.forEach(button => {
  button.addEventListener("click", () => {
    filters.forEach(item => item.classList.remove("active"));
    button.classList.add("active");

    activeCategory = button.dataset.category;
    renderProducts();
  });
});


/* =================================
   WHATSAPP
================================= */

function validNumber(number) {
  return /^62\d{8,15}$/.test(number);
}

function whatsapp(number, message) {
  if (!validNumber(number)) {
    showToast("Nomor WhatsApp belum diatur.");
    return;
  }

  window.open(
    "https://wa.me/" + number + "?text=" +
    encodeURIComponent(message),
    "_blank"
  );
}

function orderProduct(index) {
  const product = products[index];

  const message =
    `Halo Admin Agen Indoeskrim Wonosobo, saya ingin bertanya tentang produk ${product.name}. Apakah masih tersedia?`;

  whatsapp(ADMIN_WA, message);
}

document.getElementById("adminLink").addEventListener("click", e => {
  e.preventDefault();
  whatsapp(
    ADMIN_WA,
    "Halo Admin Agen Indoeskrim Wonosobo, saya ingin bertanya mengenai produk."
  );
});

document.getElementById("suwardiLink").addEventListener("click", e => {
  e.preventDefault();
  whatsapp(
    SUWARDI_WA,
    "Halo Pak Suwardi, saya ingin bertanya mengenai Agen Indoeskrim Wonosobo."
  );
});


/* =================================
   NAVIGASI MOBILE
================================= */

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("open");
});

navMenu.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
  });
});


/* =================================
   NOTIFIKASI
================================= */

function showToast(message) {
  const toast = document.getElementById("toast");

  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}


/* =================================
   JALANKAN WEBSITE
================================= */

renderProducts();
