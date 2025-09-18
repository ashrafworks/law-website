import "@fortawesome/fontawesome-free/css/all.min.css";


// Dynamic header-footer
async function loadPart(id, file) {
  try {
    const res = await fetch(file);
    const html = await res.text();
    document.getElementById(id).innerHTML = html;

    if (id === "header") {
      // header
      // Mobile menu toggle (slide-in effect)
      const menuBtn = document.getElementById("menu-btn");
      const mobileMenu = document.getElementById("mobile-menu");

      menuBtn.addEventListener("click", () => {
        if (mobileMenu.classList.contains("-translate-x-full")) {
          mobileMenu.classList.remove("-translate-x-full");
          mobileMenu.classList.add("translate-x-0");
        } else {
          mobileMenu.classList.remove("translate-x-0");
          mobileMenu.classList.add("-translate-x-full");
        }
      });
    }
  } catch (err) {
    console.error(`Error loading ${file}:`, err);
  }
}

// Load header and footer
loadPart("header", "header.html");
loadPart("footer", "footer.html");
