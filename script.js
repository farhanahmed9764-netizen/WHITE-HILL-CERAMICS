// ============================================
// WHITE HILL CERAMICS - JavaScript
// ============================================
// HOW TO EDIT:
// - To add/remove products: edit the allProducts array below
// - To change WhatsApp numbers: search for "923215635556" or "923008624156"
// - To change search behavior: edit the searchProducts function
// ============================================

// ------ ALL PRODUCTS ------
// Add new products by copying a line and changing name, price, image, specs, cat

var allProducts = [
  {
    "name": "MAGGI",
    "price": "PKR 400 / Dozen",
    "image": "images/cup1-1.jpg",
    "specs": "75ml Capacity|Pure Body|Wholesale Supply",
    "cat": "maggi"
  },
  {
    "name": "Blue Bubble Maggi",
    "price": "PKR 400 / Dozen",
    "image": "images/cup1-13.jpg",
    "specs": "75ml Capacity|Pure Body|Wholesale Supply",
    "cat": "maggi"
  },
  {
    "name": "Blue Marble Maggi",
    "price": "PKR 400 / Dozen",
    "image": "images/cup1-14.jpg",
    "specs": "75ml Capacity|Pure Body|Wholesale Supply",
    "cat": "maggi"
  },
  {
    "name": "Black Dotted Maggi",
    "price": "PKR 400 / Dozen",
    "image": "images/cup1-15.jpg",
    "specs": "75ml Capacity|Pure Body|Wholesale Supply",
    "cat": "maggi"
  },
  {
    "name": "Orange Bubble Maggi",
    "price": "PKR 400 / Dozen",
    "image": "images/cup1-16.jpg",
    "specs": "75ml Capacity|Pure Body|Wholesale Supply",
    "cat": "maggi"
  },
  {
    "name": "Plain Dark Blue Maggi",
    "price": "PKR 400 / Dozen",
    "image": "images/cup1-17.jpg",
    "specs": "75ml Capacity|Pure Body|Wholesale Supply",
    "cat": "maggi"
  },
  {
    "name": "Plain Peach Maggi",
    "price": "PKR 400 / Dozen",
    "image": "images/cup1-18.jpg",
    "specs": "75ml Capacity|Pure Body|Wholesale Supply",
    "cat": "maggi"
  },
  {
    "name": "Orange/White Mercury Maggi",
    "price": "PKR 400 / Dozen",
    "image": "images/cup1-19.jpg",
    "specs": "75ml Capacity|Pure Body|Wholesale Supply",
    "cat": "maggi"
  },
  {
    "name": "Blue/White Mercury Maggi",
    "price": "PKR 400 / Dozen",
    "image": "images/cup1-20.jpg",
    "specs": "75ml Capacity|Pure Body|Wholesale Supply",
    "cat": "maggi"
  },
  {
    "name": "Peach/White Mercury Maggi",
    "price": "PKR 400 / Dozen",
    "image": "images/cup1-21.jpg",
    "specs": "75ml Capacity|Pure Body|Wholesale Supply",
    "cat": "maggi"
  },
  {
    "name": "Black Bubble Maggi",
    "price": "PKR 400 / Dozen",
    "image": "images/cup1-22.jpg",
    "specs": "75ml Capacity|Pure Body|Wholesale Supply",
    "cat": "maggi"
  },
  {
    "name": "VIP Blue Diamond Maggi",
    "price": "PKR 400 / Dozen",
    "image": "images/cup1-23.jpg",
    "specs": "75ml Capacity|Pure Body|Wholesale Supply",
    "cat": "maggi"
  },
  {
    "name": "VIP Dark Blue Diamond Maggi",
    "price": "PKR 400 / Dozen",
    "image": "images/cup1-24.jpg",
    "specs": "75ml Capacity|Pure Body|Wholesale Supply",
    "cat": "maggi"
  },
  {
    "name": "VIP Black Shine Maggi",
    "price": "PKR 400 / Dozen",
    "image": "images/cup1-25.jpg",
    "specs": "75ml Capacity|Pure Body|Wholesale Supply",
    "cat": "maggi"
  },
  {
    "name": "Blue/White Mercury Maggi",
    "price": "PKR 400 / Dozen",
    "image": "images/cup1-26.jpg",
    "specs": "75ml Capacity|Pure Body|Wholesale Supply",
    "cat": "maggi"
  },
  {
    "name": "Jhari White Maggi",
    "price": "PKR 400 / Dozen",
    "image": "images/cup1-27.jpg",
    "specs": "75ml Capacity|Pure Body|Wholesale Supply",
    "cat": "maggi"
  },
  {
    "name": "Blue/White Diamond Mercury",
    "price": "PKR 400 / Dozen",
    "image": "images/cup1-28.jpg",
    "specs": "75ml Capacity|Pure Body|Wholesale Supply",
    "cat": "maggi"
  },
  {
    "name": "Base Marked Maggi",
    "price": "PKR 400 / Dozen",
    "image": "images/cup1-29.jpg",
    "specs": "75ml Capacity|Pure Body|Wholesale Supply",
    "cat": "maggi"
  },
  {
    "name": "Blue Diamond Marble",
    "price": "PKR 400 / Dozen",
    "image": "images/cup1-30.jpg",
    "specs": "75ml Capacity|Pure Body|Wholesale Supply",
    "cat": "maggi"
  },
  {
    "name": "VIP Diamond Maggi",
    "price": "PKR 400 / Dozen",
    "image": "images/cup1-31.jpg",
    "specs": "75ml Capacity|Pure Body|Wholesale Supply",
    "cat": "maggi"
  },
  {
    "name": "Scorched Blue Maggi",
    "price": "PKR 400 / Dozen",
    "image": "images/cup1-32.jpg",
    "specs": "75ml Capacity|Pure Body|Wholesale Supply",
    "cat": "maggi"
  },
  {
    "name": "Diamond Grey Bubble",
    "price": "PKR 400 / Dozen",
    "image": "images/cup1-33.jpg",
    "specs": "75ml Capacity|Pure Body|Wholesale Supply",
    "cat": "maggi"
  },
  {
    "name": "Black Marble Maggi",
    "price": "PKR 400 / Dozen",
    "image": "images/cup1-34.jpg",
    "specs": "75ml Capacity|Pure Body|Wholesale Supply",
    "cat": "maggi"
  },
  {
    "name": "Blue Marble Maggi",
    "price": "PKR 400 / Dozen",
    "image": "images/cup1-35.jpg",
    "specs": "75ml Capacity|Pure Body|Wholesale Supply",
    "cat": "maggi"
  },
  {
    "name": "Purple Diamond Maggi",
    "price": "PKR 400 / Dozen",
    "image": "images/cup1-36.jpg",
    "specs": "75ml Capacity|Pure Body|Wholesale Supply",
    "cat": "maggi"
  },
  {
    "name": "Blue Bubble Maggi",
    "price": "PKR 400 / Dozen",
    "image": "images/cup1-37.jpg",
    "specs": "75ml Capacity|Pure Body|Wholesale Supply",
    "cat": "maggi"
  },
  {
    "name": "VIP Purple Maggi",
    "price": "PKR 400 / Dozen",
    "image": "images/cup1-38.jpg",
    "specs": "75ml Capacity|Pure Body|Wholesale Supply",
    "cat": "maggi"
  },
  {
    "name": "Jhari Purple Maggi",
    "price": "PKR 400 / Dozen",
    "image": "images/cup1-39.jpg",
    "specs": "75ml Capacity|Pure Body|Wholesale Supply",
    "cat": "maggi"
  },
  {
    "name": "Jhari Dark Blue Maggi",
    "price": "PKR 400 / Dozen",
    "image": "images/cup1-40.jpg",
    "specs": "75ml Capacity|Pure Body|Wholesale Supply",
    "cat": "maggi"
  },
  {
    "name": "Jhari Matt Brown Maggi",
    "price": "PKR 400 / Dozen",
    "image": "images/cup1-41.jpg",
    "specs": "75ml Capacity|Pure Body|Wholesale Supply",
    "cat": "maggi"
  },
  {
    "name": "Scorched Pink Maggi",
    "price": "PKR 400 / Dozen",
    "image": "images/cup1-42.jpg",
    "specs": "75ml Capacity|Pure Body|Wholesale Supply",
    "cat": "maggi"
  },
  {
    "name": "Scorched Light Brown",
    "price": "PKR 400 / Dozen",
    "image": "images/cup1-43.jpg",
    "specs": "75ml Capacity|Pure Body|Wholesale Supply",
    "cat": "maggi"
  },
  {
    "name": "VIP Orange Maggi",
    "price": "PKR 400 / Dozen",
    "image": "images/cup1-44.jpg",
    "specs": "75ml Capacity|Pure Body|Wholesale Supply",
    "cat": "maggi"
  },
  {
    "name": "Matt Jaam Maggi",
    "price": "PKR 400 / Dozen",
    "image": "images/cup1-45.jpg",
    "specs": "75ml Capacity|Pure Body|Wholesale Supply",
    "cat": "maggi"
  },
  {
    "name": "Blue Bubble Jaam Maggi",
    "price": "PKR 400 / Dozen",
    "image": "images/cup1-46.jpg",
    "specs": "75ml Capacity|Pure Body|Wholesale Supply",
    "cat": "maggi"
  },
  {
    "name": "Black Marble Maggi",
    "price": "PKR 400 / Dozen",
    "image": "images/cup1-47.jpg",
    "specs": "75ml Capacity|Pure Body|Wholesale Supply",
    "cat": "maggi"
  },
  {
    "name": "Green Marble Diamond",
    "price": "PKR 400 / Dozen",
    "image": "images/cup1-48.jpg",
    "specs": "75ml Capacity|Pure Body|Wholesale Supply",
    "cat": "maggi"
  },
  {
    "name": "VIP Blue Diamond Maggi",
    "price": "PKR 400 / Dozen",
    "image": "images/cup1-49.jpg",
    "specs": "75ml Capacity|Pure Body|Wholesale Supply",
    "cat": "maggi"
  },
  {
    "name": "White/Brown Mercury",
    "price": "PKR 400 / Dozen",
    "image": "images/cup1-50.jpg",
    "specs": "75ml Capacity|Pure Body|Wholesale Supply",
    "cat": "maggi"
  },
  {
    "name": "Jhari Brown Maggi",
    "price": "PKR 400 / Dozen",
    "image": "images/cup1-51.jpg",
    "specs": "75ml Capacity|Pure Body|Wholesale Supply",
    "cat": "maggi"
  },
  {
    "name": "Golden Peacock Printed",
    "price": "PKR 400 / Dozen",
    "image": "images/cup1-52.jpg",
    "specs": "75ml Capacity|Pure Body|Wholesale Supply",
    "cat": "maggi"
  },
  {
    "name": "Blue Dotted Juicer Mug",
    "price": "PKR 800 / Dozen",
    "image": "images/cup2-1.jpg",
    "specs": "250ml Capacity|Pure Body|Wholesale Supply",
    "cat": "juicer"
  },
  {
    "name": "Dark Blue Cloud Juicer",
    "price": "PKR 800 / Dozen",
    "image": "images/cup1-3.jpg",
    "specs": "250ml Capacity|Pure Body|Wholesale Supply",
    "cat": "juicer"
  },
  {
    "name": "Green Cloud Juicer",
    "price": "PKR 800 / Dozen",
    "image": "images/cup1-4.jpg",
    "specs": "250ml Capacity|Pure Body|Wholesale Supply",
    "cat": "juicer"
  },
  {
    "name": "Blue/White Mercury",
    "price": "PKR 800 / Dozen",
    "image": "images/cup1-5.jpg",
    "specs": "250ml Capacity|Pure Body|Wholesale Supply",
    "cat": "juicer"
  },
  {
    "name": "Terracotta Juicer Mug",
    "price": "PKR 800 / Dozen",
    "image": "images/cup1-6.jpg",
    "specs": "250ml Capacity|Pure Body|Wholesale Supply",
    "cat": "juicer"
  },
  {
    "name": "Obsidian Juicer Mug",
    "price": "PKR 800 / Dozen",
    "image": "images/cup1-7.jpg",
    "specs": "250ml Capacity|Pure Body|Wholesale Supply",
    "cat": "juicer"
  },
  {
    "name": "Bubble Black Mug",
    "price": "PKR 800 / Dozen",
    "image": "images/cup1-8.jpg",
    "specs": "250ml Capacity|Pure Body|Wholesale Supply",
    "cat": "juicer"
  },
  {
    "name": "Solid Blue Mug",
    "price": "PKR 800 / Dozen",
    "image": "images/cup1-9.jpg",
    "specs": "250ml Capacity|Pure Body|Wholesale Supply",
    "cat": "juicer"
  },
  {
    "name": "Dark Brown Marble",
    "price": "PKR 800 / Dozen",
    "image": "images/cup1-10.jpg",
    "specs": "250ml Capacity|Pure Body|Wholesale Supply",
    "cat": "juicer"
  },
  {
    "name": "Peach/White Mercury Mug",
    "price": "PKR 800 / Dozen",
    "image": "images/cup1-11.jpg",
    "specs": "250ml Capacity|Pure Body|Wholesale Supply",
    "cat": "juicer"
  },
  {
    "name": "Mat Black Mug",
    "price": "PKR 800 / Dozen",
    "image": "images/cup1-12.jpg",
    "specs": "250ml Capacity|Pure Body|Wholesale Supply",
    "cat": "juicer"
  }
];


// ============================================
// SEARCH
// ============================================

function searchProducts(query) {
  var clearBtn = document.getElementById("searchClear");
  var resultsBox = document.getElementById("searchResults");

  clearBtn.style.display = query ? "block" : "none";

  if (query.length < 2) {
    resultsBox.innerHTML = "";
    resultsBox.style.display = "none";
    return;
  }

  var lowerQuery = query.toLowerCase();
  var matches = allProducts.filter(function(p) {
    return p.name.toLowerCase().indexOf(lowerQuery) !== -1;
  }).slice(0, 8);

  if (matches.length === 0) {
    resultsBox.innerHTML = '<div class="search-empty">No products found</div>';
  } else {
    var html = "";
    for (var i = 0; i < matches.length; i++) {
      var p = matches[i];
      html += '<a href="product.html?name=' + encodeURIComponent(p.name) +
              '&price=' + encodeURIComponent(p.price) +
              '&image=' + p.image +
              '&specs=' + encodeURIComponent(p.specs) +
              '" class="search-item">' +
              '<img src="' + p.image + '" alt="' + p.name + '">' +
              '<div><strong>' + p.name + '</strong><br><small>' + p.price + '</small></div>' +
              '</a>';
    }
    resultsBox.innerHTML = html;
  }
  resultsBox.style.display = "block";
}

function clearSearch() {
  document.getElementById("searchInput").value = "";
  document.getElementById("searchResults").style.display = "none";
  document.getElementById("searchClear").style.display = "none";
}


// ============================================
// PRODUCT DETAIL PAGE
// ============================================

function loadProductFromURL() {
  var params = new URLSearchParams(window.location.search);
  var name  = params.get("name")  || "Product";
  var price = params.get("price") || "";
  var image = params.get("image") || "images/cup1-1.jpg";
  var specs = params.get("specs") || "";

  document.title = name + " \u2013 White Hill Ceramics";
  document.getElementById("detailImage").src = image;
  document.getElementById("detailImage").alt = name;
  document.getElementById("detailName").textContent = name;
  document.getElementById("detailPrice").textContent = price;

  var specsList = specs.split("|").filter(function(s) { return s.length > 0; });
  var specsHTML = "";
  for (var i = 0; i < specsList.length; i++) {
    specsHTML += "<li>\u2713 " + specsList[i] + "</li>";
  }
  document.getElementById("detailSpecs").innerHTML = specsHTML;
}


// ============================================
// SCROLL ANIMATIONS
// ============================================

function initScrollAnimations() {
  var cards = document.querySelectorAll(".product-card");
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    cards.forEach(function(card) {
      card.classList.add("scroll-animate");
      observer.observe(card);
    });
  }
}

document.addEventListener("DOMContentLoaded", initScrollAnimations);


// ============================================
// SMOOTH SCROLL FOR CATEGORY LINKS
// ============================================

document.addEventListener("DOMContentLoaded", function() {
  var links = document.querySelectorAll('a[href^="#"]');
  links.forEach(function(link) {
    link.addEventListener("click", function(e) {
      var id = this.getAttribute("href").substring(1);
      var el = document.getElementById(id);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
});
