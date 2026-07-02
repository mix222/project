// =========================================================================
// 1. ຂໍ້ມູນຈຳລອງສິນຄ້າ (Mock Data)
// =========================================================================
/*const products = [
    { id: 1, name: "ເສື້ອຢືດແຟຊັນ Minimal", price: 85000, image: "https:images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=500&auto=format&fit=crop" },
    { id: 2, name: "ໂສ້ງຢີນขากะบอก Denim", price: 120000, image: "https:images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=500&auto=format&fit=crop" },
    { id: 3, name: "ເກີບຜ້າໃບສະປອດ Running", price: 250000, image: "https:images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=500&auto=format&fit=crop" },
    { id: 4, name: "ໝວກແກັບ Streetwear", price: 45000, image: "https:images.unsplash.com/photo-1534215754734-18e55d13ce35?q=80&w=500&auto=format&fit=crop" },
    { id: 5, name: "ກະເປົ໋າເປ້ໂນດບຸກ Waterproof", price: 180000, image: "https:images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=500&auto=format&fit=crop" },
    { id: 6, name: "ໂມງຂໍ່ມື Digital Smartwatch", price: 320000, image: "https:images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=500&auto=format&fit=crop" }
]; */
// ຂໍ້ມູນສິນຄ້າ (Mock Data)
const products = [
    { id: 1, name: "argentina", price: "130000", image: "argentina.jpg" },
    { id: 2, name: "brazil", price: "130000", image: "brazil.jpg" },
    { id: 3, name: "croatia", price: "130000", image: "croatia.jpg" },
    { id: 4, name: "england", price: "130000", image: "england.jpg" },
    { id: 5, name: "france", price: "130000", image: "france.jpg" },
    { id: 6, name: "germany", price: "130000", image: "germany.jpg" },
    { id: 7, name: "italian", price: "130000", image: "italian.jpg" },
    { id: 8, name: "japan", price: "130000", image: "japan.jpg" },
    { id: 9, name: "korean", price: "130000", image: "korean.jpg" },
    { id: 10, name: "protugal", price: "130000", image: "protugal.jpg" },
    { id: 11, name: "spain", price: "130000", image: "spain.jpg" },
    { id: 12, name: "uruguay", price: "130000", image: "uruguay.jpg" }
];

document.addEventListener("DOMContentLoaded", () => {
    const grid = document.getElementById("all-products");

    // ກວດສອບວ່າພົບກຸ່ມເປົ້າໝາຍບໍ່
    if (!grid) return;

    // ສ້າງ HTML ຈາກຕົວແປ products ໂດຍກົງ
    grid.innerHTML = products.map(p => `
        <div class="product-card">
            <img src="${p.imge}" alt="${p.name}">
            <h3>${p.name}</h3>
            <p>${p.price} ກີບ</p>
            <div class="card-buttons">
                <button class="btn-buy" onclick="addToCart(${p.id})">ລົງກະຕ່າ</button>
            </div>
        </div>
    `).join('');
});

function addToCart(id) {
    alert("ເພີ່ມສິນຄ້າ ID: " + id + " ລົງກະຕ່າແລ້ວ!");
}
// ດຶງຂໍ້ມູນກະຕ່າສິນຄ້າຈາກ LocalStorage ມາໃຊ້ງານ
let cart = JSON.parse(localStorage.getItem('myshop_cart')) || [];

// =========================================================================
// 2. ຟັງຊັນຈັດການ ກະຕ່າສິນຄ້າ (Cart Management)
// =========================================================================

function updateCartCount() {
    const countElement = document.getElementById('cart-count');
    if (countElement) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        countElement.innerText = totalItems;
    }
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const cartItem = cart.find(item => item.id === productId);

    if (cartItem) {
        cartItem.quantity += 1;
    } else {
        cart.push({...product, quantity: 1 });
    }

    localStorage.setItem('myshop_cart', JSON.stringify(cart));
    updateCartCount();
    alert(`ເພີ່ມ "${product.name}" ເຂົ້າກະຕ່າແລ້ວ!`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('myshop_cart', JSON.stringify(cart));
    updateCartCount();
    renderCart();
}

// =========================================================================
// 3. ຟັງຊັນສະແດງຜົນໜ້າເວັບ (Rendering Functions)
// =========================================================================

function renderProducts() {
    const featuredGrid = document.getElementById('featured-products');
    const allProductsGrid = document.getElementById('all-products');

    if (featuredGrid) {
        featuredGrid.innerHTML = products.slice(0, 3).map(p => createProductCard(p)).join('');
    }
    if (allProductsGrid) {
        allProductsGrid.innerHTML = products.map(p => createProductCard(p)).join('');
    }
}

function createProductCard(p) {
    return `
        <div class="product-card">
            <img src="${p.image}" alt="${p.name}">
            <h3>${p.name}</h3>
            <p style="color: #b12704; margin: 10px 0; font-weight: bold;">${p.price.toLocaleString()} ກີບ</p>
            <a href="product-detail.html?id=${p.id}" class="btn" style="background:#ddd; color:black;">ລາຍລະອຽດ</a>
            <button class="btn" onclick="addToCart(${p.id})">ລົງກະຕ່າ</button>
        </div>
    `;
}

function renderProductDetail() {
    const detailContainer = document.getElementById('product-detail-view');
    if (!detailContainer) return;

    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    const product = products.find(p => p.id === productId);

    if (product) {
        detailContainer.innerHTML = `
            <img src="${product.image}" class="detail-img" alt="${product.name}">
            <div>
                <h1>${product.name}</h1>
                <h2 style="color: #b12704; margin: 15px 0;">ລາຄາ: ${product.price.toLocaleString()} ກີບ</h2>
                <p style="line-height: 1.6; color:#555;">ນີ້ຄືຄຳອະທິບາຍສິນຄ້າແບບລະອຽດ. ສິນຄ້ານີ້ເປັນສິນຄ້າຍອດນິຍົມ ຜະລິດຈາກວັດສະດຸເກຣດດີ ມີຄວາມທົນທານ.</p>
                <br>
                <button class="btn" onclick="addToCart(${product.id})">ເພີ່ມເຂົ້າກະຕ່າ</button>
                <a href="shop.html" class="btn" style="background:#ddd; color:black; margin-left:10px;">ກັບຄືນ</a>
            </div>
        `;
    } else {
        detailContainer.innerHTML = `<p>ບໍ່ພົບຂໍ້ມູນສິນຄ້າ</p>`;
    }
}

function renderCart() {
    const tableBody = document.getElementById('cart-table-body');
    const totalPriceElement = document.getElementById('cart-total-price');

    if (!tableBody) return;

    if (cart.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding: 20px;">ບໍ່ມີສິນຄ້າໃນກະຕ່າ</td></tr>`;
        totalPriceElement.innerText = "0";
        return;
    }

    let total = 0;
    tableBody.innerHTML = cart.map(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        return `
            <tr>
                <td><img src="${item.image}" width="50" style="border-radius:4px;"></td>
                <td>${item.name}</td>
                <td>${item.price.toLocaleString()} ກີບ</td>
                <td>${item.quantity}</td>
                <td>${itemTotal.toLocaleString()} ກີບ</td>
                <td><button onclick="removeFromCart(${item.id})" style="color:red; background:none; border:none; cursor:pointer; font-weight:bold;">ລຶບ</button></td>
            </tr>
        `;
    }).join('');

    totalPriceElement.innerText = total.toLocaleString();
}

// =========================================================================
// 4. ຟັງຊັນຈັດການໜ້າຊຳລະເງິນ (Checkout & QR Code)
// =========================================================================

function initCheckout() {
    const checkoutTotal = document.getElementById('checkout-total');
    if (!checkoutTotal) return;

    const currentCart = JSON.parse(localStorage.getItem('myshop_cart')) || [];
    let total = currentCart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    checkoutTotal.innerText = total.toLocaleString();
}

function toggleQRCode() {
    const paymentMethodDropdown = document.getElementById('paymentMethod') || document.getElementById('payment-method');
    const qrSection = document.getElementById('qrcode-section');
    const slipSection = document.getElementById('slip-upload-section');

    if (!paymentMethodDropdown) return;

    if (paymentMethodDropdown.value === 'bcel' || paymentMethodDropdown.value === 'ໂອນຜ່ານ BCEL One') {
        if (qrSection) qrSection.style.display = 'block';
        if (slipSection) slipSection.style.display = 'block';
    } else {
        if (qrSection) qrSection.style.display = 'none';
        if (slipSection) slipSection.style.display = 'none';
    }
}

function placeOrder() {
    const nameField = document.getElementById('cusName');
    const phoneField = document.getElementById('cusPhone');
    const addressField = document.getElementById('cusAddress');
    const paymentDropdown = document.getElementById('paymentMethod') || document.getElementById('payment-method');
    const slipInput = document.getElementById('slipInput');

    if (!nameField || !phoneField || !addressField) return;

    const name = nameField.value.trim();
    const phone = phoneField.value.trim();
    const address = addressField.value.trim();
    const payment = paymentDropdown ? paymentDropdown.value : 'COD';

    if (!name || !phone || !address) {
        alert("ກະລຸນາກອກຂໍ້ມູນຜູ້ຮັບໃຫ້ຄົບຖ້ວນເດີ້!");
        return;
    }

    const currentCart = JSON.parse(localStorage.getItem('myshop_cart')) || [];
    if (currentCart.length === 0) {
        alert("ບໍ່ມີສິນຄ້າໃນກະຕ່າ!");
        return;
    }

    const orderId = "ORD-" + Date.now() + Math.floor(Math.random() * 100);
    const orderDate = new Date().toLocaleString();
    const total = currentCart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    const saveAndShowReceipt = (slipBase64 = null) => {
        const newOrder = {
            orderId: orderId,
            date: orderDate,
            name: name,
            phone: phone,
            address: address,
            payment: payment,
            slipImage: slipBase64,
            items: currentCart,
            total: total
        };

        const orders = JSON.parse(localStorage.getItem('myshop_orders')) || [];
        orders.push(newOrder);
        localStorage.setItem('myshop_orders', JSON.stringify(orders));

        localStorage.removeItem('myshop_cart');
        cart = [];
        updateCartCount();

        showReceiptModal(newOrder);
    };

    if ((payment === "bcel" || payment === "ໂອນຜ່ານ BCEL One" || payment === "ໂອນຜ່ານ bcel One" || payment === "โอนผ่าน bcel One") && slipInput && slipInput.files.length > 0) {
        const file = slipInput.files[0];
        const reader = new FileReader();
        reader.onloadend = function() {
            saveAndShowReceipt(reader.result);
        };
        reader.readAsDataURL(file);
    } else {
        saveAndShowReceipt(null);
    }
}

function showReceiptModal(order) {
    const itemsHTML = order.items.map(item => `
        <div style="display: flex; justify-content: space-between; margin-bottom: 5px; font-size: 14px;">
            <span>${item.name} (x${item.quantity})</span>
            <span>${(item.price * item.quantity).toLocaleString()} ກີບ</span>
        </div>
    `).join('');

    const modalHTML = `
        <div id="receiptModal" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); display: flex; flex-direction: column; justify-content: center; align-items: center; z-index: 9999; padding: 10px; box-sizing: border-box;">
            
            <div id="receipt-capture-area" style="background: white; padding: 30px; border-radius: 12px; width: 100%; max-width: 450px; box-shadow: 0 4px 15px rgba(0,0,0,0.2); box-sizing: border-box; color: #333; text-align: left;">
                <div style="text-align: center; margin-bottom: 20px;">
                    <h2 style="color: #1a252f; margin-bottom: 5px;">🧾 ໃບບິນສັ່ງຊື້ສິນຄ້າ</h2>
                    <p style="color: #27ae60; font-weight: bold; margin: 0;">✨ ຊຳລະເງິນສຳເລັດແລ້ວ ✨</p>
                </div>
                
                <div style="background: #f8fafc; padding: 15px; border-radius: 8px; margin-bottom: 20px; border: 1px dashed #cbd5e1;">
                    <div style="margin-bottom: 8px; font-size: 14px;">
                        <strong>🔑 ລະຫັດຕິດຕາມອໍເດີ້:</strong> 
                        <span style="color: #0284c7; font-weight: bold; font-size: 15px; background: #e0f2fe; padding: 2px 6px; border-radius: 4px; display: inline-block; margin-top: 4px;">
                            ${order.orderId}
                        </span>
                        <br><small style="color: #64748b;">(ກັອບປີ້ລະຫັດນີ້ໄປກວດສອບຢູ່ໜ້າ "ຕິດຕາມອໍເດີ້" ໄດ້ເລີຍ)</small>
                    </div>
                    <div style="font-size: 13px; color: #64748b;">📅 ວັນທີ: ${order.date}</div>
                </div>

                <div style="margin-bottom: 15px;">
                    <h4 style="margin-bottom: 5px; border-bottom: 1px solid #e2e8f0; padding-bottom: 5px;">👤 ຂໍ້ມູນຈັດສົ່ງ:</h4>
                    <div style="font-size: 14px;">ຊື່: ${order.name}</div>
                    <div style="font-size: 14px;">ເບີໂທ: ${order.phone}</div>
                    <div style="font-size: 14px;">ທີ່ຢູ່: ${order.address}</div>
                </div>

                <div style="margin-bottom: 20px;">
                    <h4 style="margin-bottom: 5px; border-bottom: 1px solid #e2e8f0; padding-bottom: 5px;">🛒 ລາຍການສິນຄ້າ:</h4>
                    ${itemsHTML}
                    <div style="text-align: right; font-weight: bold; font-size: 16px; margin-top: 10px; color: #b12704; border-top: 1px solid #e2e8f0; padding-top: 5px;">
                        ຍອດລວມ: ${order.total.toLocaleString()} ກີບ
                    </div>
                </div>
            </div>
            
            <div style="width: 100%; max-width: 450px; display: flex; gap: 10px; margin-top: 15px; box-sizing: border-box;">
                <button onclick="downloadReceiptImage('${order.orderId}')" style="background: #2563eb; color: white; border: none; padding: 12px; flex: 1; border-radius: 6px; font-weight: bold; cursor: pointer; font-size: 14px; display: flex; align-items: center; justify-content: center; gap: 5px;">
                    📥 ດາວໂຫຼດໃບບິນ
                </button>
                <button onclick="closeReceiptAndGoHome()" style="background: #1a252f; color: white; border: none; padding: 12px; flex: 1; border-radius: 6px; font-weight: bold; cursor: pointer; font-size: 14px;">
                    ✅ ກັບໜ້າທຳອິດ
                </button>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

function downloadReceiptImage(orderId) {
    const captureElement = document.getElementById('receipt-capture-area');
    if (!captureElement) {
        alert("ບໍ່ພົບຂໍ້ມູນໃບບິນ!");
        return;
    }

    html2canvas(captureElement, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#ffffff"
    }).then(canvas => {
        const imageURL = canvas.toDataURL('image/png');
        const downloadLink = document.createElement('a');
        downloadLink.href = imageURL;
        downloadLink.download = `Receipt-${orderId}.png`;

        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
    }).catch(error => {
        console.error("เกิดຂໍ້ຜິດພາດໃນການເຊັບຮູບ:", error);
        alert("ຂໍ້ອະໄພ, ບໍ່ສາມາດດາວໂຫຼດຮູບພາບໄດ້ໃນຂະນະນີ້. ກະລຸນາແຄັບໜ້າຈໍແທນເດີ້!");
    });
}

function closeReceiptAndGoHome() {
    const modal = document.getElementById('receiptModal');
    if (modal) modal.remove();
    window.location.href = "index.html";
}

// =========================================================================
// 🕒 5. ຟັງຊັນສະແດງປະຫວັດການສັ່ງຊື້ສຳລັບລູກຄ້າ (ເພີ່ມໃໝ່)
// =========================================================================
function renderOrderHistory() {
    const ordersListContainer = document.getElementById('orders-list');
    if (!ordersListContainer) return; // ຖ້າບໍ່ແມ່ນໜ້າ orders.html ແມ່ນໃຫ້ຂ້າມໄປ

    const orders = JSON.parse(localStorage.getItem('myshop_orders')) || [];

    if (orders.length === 0) {
        ordersListContainer.innerHTML = `
            <div class="no-orders" style="text-align: center; padding: 40px; color: #64748b; background: #f8fafc; border-radius: 12px;">
                <p style="font-size: 18px; margin-bottom: 10px;">ທ່ານຍັງບໍ່ມີປະຫວັດການສັ່ງຊື້ເທື່ອ 🛒</p>
                <a href="shop.html" style="color: #2563eb; text-decoration: underline;">ໄປເລືອກຊື້ສິນຄ້າເລີຍ</a>
            </div>
        `;
        return;
    }

    // ລຽງອໍເດີ້ຈາກໃໝ່ສຸດ ໄປຫາ ເກົ່າສຸດ (ເອົາອໍເດີ້ທີ່ເພິ່ງຊື້ມື້ນີ້ຂຶ້ນກ່ອນ)
    const reversedOrders = [...orders].reverse();

    ordersListContainer.innerHTML = reversedOrders.map(order => {
        const itemsHTML = order.items.map(item => `
            <div style="display: flex; justify-content: space-between; margin-bottom: 8px; font-size: 15px; color: #334155;">
                <span>• ${item.name} (x${item.quantity})</span>
                <span>${(item.price * item.quantity).toLocaleString()} ກີບ</span>
            </div>
        `).join('');

        return `
            <div class="order-card" style="background: white; border-radius: 12px; box-shadow: 0 2px 10px rgba(0,0,0,0.08); padding: 20px; margin-bottom: 20px; border-left: 5px solid #2563eb;">
                <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #f1f5f9; padding-bottom: 10px; margin-bottom: 15px;">
                    <div>
                        <span style="color: #2563eb; font-weight: bold;">🆔 ລະຫັດ: ${order.orderId}</span>
                        <div style="font-size: 12px; color: #64748b; margin-top: 4px;">👤 ຜູ້ຮັບ: ${order.name} | 📞 ${order.phone}</div>
                    </div>
                    <span style="color: #64748b; font-size: 14px;">📅 ວັນທີ: ${order.date}</span>
                </div>
                
                <div style="padding: 5px 0;">
                    ${itemsHTML}
                </div>
                
                <div style="text-align: right; font-weight: bold; font-size: 16px; color: #b12704; border-top: 1px dashed #e2e8f0; padding-top: 10px; margin-top: 10px;">
                    ຍອດລວມທັງໝົດ: ${order.total.toLocaleString()} ກີບ
                </div>
            </div>
        `;
    }).join('');
}

// =========================================================================
// 🚀 ເອີ້ນໃຊ້ງານຟັງຊັນ (ຕັ້ງຄ່າປ້ອງກັນ Race Condition)
// =========================================================================
function runShopApp() {
    updateCartCount();
    renderProducts();
    renderProductDetail();

    // ເອີ້ນໃຊ້ຟັງຊັນປະຫວັດການສັ່ງຊື້
    renderOrderHistory();

    if (document.getElementById('cart-table-body')) {
        renderCart();
    }

    if (document.getElementById('checkout-total')) {
        initCheckout();
        toggleQRCode();
    }
}

document.addEventListener("DOMContentLoaded", runShopApp);
window.addEventListener("load", runShopApp);

// =========================================================================
// 💡 BONUS: ຟັງຊັນສຳລັບດຶງຂໍ້ມູນອໍເດີ້ໄປສະແດງຜົນໃນໜ້າ Admin (ຫຼັງບ້ານ)
// =========================================================================
function loadOrdersForAdmin() {
    const orders = JSON.parse(localStorage.getItem('myshop_orders')) || [];
    console.log("=== ລາຍການຄຳສັ່ງຊື້ທັງໝົດໃນລະບົບ ===");
    console.log(orders);
    return orders;
}