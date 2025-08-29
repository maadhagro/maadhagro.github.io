document.addEventListener('DOMContentLoaded', () => {
  // Show appropriate section when nav link is clicked
  document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(e) {
      document.querySelectorAll('section').forEach(s => s.classList.remove('active'));
      const id = this.getAttribute('href').slice(1);
      document.getElementById(id).classList.add('active');
      e.preventDefault();
    });
  });
  // Initially show products section
  document.getElementById('products').classList.add('active');
});

// Cart Functions
let cart = [];

window.addToCart = function(product, price) {
  cart.push({ product, price });
  updateCartUI();
  alert(product + " कार्ट में जोड़ा गया!");
};

// Update Cart Display
function updateCartUI() {
  const cartItems = document.getElementById('cartItems');
  cartItems.innerHTML = '';
  cart.forEach((item, idx) => {
    const div = document.createElement('div');
    div.innerHTML = `${item.product} — ₹${item.price} <button onclick="removeCartItem(${idx})" aria-label="आइटम हटाएँ">हटाएँ</button>`;
    cartItems.appendChild(div);
  });
}

// Remove Cart Item
window.removeCartItem = function(idx) {
  cart.splice(idx, 1);
  updateCartUI();
};

window.checkout = function() {
  if (cart.length === 0) {
    alert('कार्ट खाली है!');
    return;
  }
  showSection('checkout');
};

function showSection(id) {
  document.querySelectorAll('section').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

// Checkout Form Submission with Validation
document.getElementById('checkoutForm').addEventListener('submit', function(e) {
  e.preventDefault();
  if (!cart.length) {
    alert("कार्ट खाली है!"); return;
  }
  let name = this.name.value.trim();
  let address = this.address.value.trim();
  let phone = this.phone.value.trim();
  let phoneRegex = /^[6-9]\d{9}$/;
  if (!(name && address && phone)) {
    alert("सभी फ़ील्ड भरें।"); return;
  }
  if (!phoneRegex.test(phone)) {
    alert("सही भारतीय मोबाइल नंबर डालें!");
    return;
  }
  let orderId = "SKD" + Math.floor(Math.random() * 100000);
  document.getElementById('orderResult').innerHTML =
    `<h3>✅ ऑर्डर सफल!</h3><p>आपका ऑर्डर ID: <b>${orderId}</b></p>`;
  cart = [];
  updateCartUI();
});

// Account Creation with Secure Handling (Password not stored in localStorage)
document.getElementById('accountForm').addEventListener('submit', function(e) {
  e.preventDefault();
  let fname = this.fname.value.trim();
  let lname = this.lname.value.trim();
  let email = this.email.value.trim();
  let password = this.password.value.trim();
  if (!(fname && lname && email && password)) {
    alert("सभी फ़ील्ड भरें।"); return;
  }
  if (password.length < 6) {
    alert("पासवर्ड कम से कम 6 अक्षरों का होना चाहिए।"); return;
  }
  document.getElementById('accountMsg').innerText = `✅ अकाउंट बना: ${fname}`;
  // किसी सर्वर पर सुरक्षित रूप से भेजें, यहाँ localStorage में पासवर्ड नहीं रखा जा रहा है।
});

// Contact Form Submission
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  let cname = this.cname.value.trim();
  let cemail = this.cemail.value.trim();
  let cmsg = this.cmsg.value.trim();
  if (!(cname && cemail && cmsg)) {
    alert("सभी फ़ील्ड भरें।"); return;
  }
  document.getElementById('contactMsg').innerText = "📩 संदेश भेजा गया! हम जल्दी संपर्क करेंगे।";
});