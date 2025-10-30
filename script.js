


  const bar = document.getElementById("bar");
  const nav = document.getElementById("navbar");

  if (bar) {
    bar.addEventListener("click", () => {
      nav.classList.toggle("active");
    });
  }



    
  // 🛍️ Get product details from localStorage if available
  const image = localStorage.getItem("productImage");
  const name = localStorage.getItem("productName");
  const price = localStorage.getItem("productPrice");

  if (image) document.getElementById("MainImg").src = image;
  if (name) document.querySelector(".single-pro-details h4").textContent = name;
  if (price) document.querySelector(".single-pro-details h2").textContent = price;

  // 🖼️ Change main image when small image clicked
  const MainImg = document.getElementById("MainImg");
  const smallImgs = document.querySelectorAll(".small-img");

  smallImgs.forEach(img => {
    img.addEventListener("click", () => {
      MainImg.src = img.src;
      // Optional: Add a border highlight on the active image
      smallImgs.forEach(i => i.classList.remove("active-thumb"));
      img.classList.add("active-thumb");
    });
  });


 

