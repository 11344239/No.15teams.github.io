// --- 資料中心 ---
let user = JSON.parse(localStorage.getItem('N_USER')) || null;
let coins = parseInt(localStorage.getItem('N_COIN')) || 0;
// 優惠券資料 (初始化給 3 張)
let coupons = JSON.parse(localStorage.getItem('N_COUPON')) || [
    {id: 'c1', name: '新戶免運券', type: 'ship'}, 
    {id: 'c2', name: '粉絲專屬券', type: 'ship'},
    {id: 'c3', name: '活動免運券', type: 'ship'}
];
let cards = JSON.parse(localStorage.getItem('N_CARD')) || [];
let wish = JSON.parse(localStorage.getItem('N_WISH')) || [];
let owned = JSON.parse(localStorage.getItem('N_OWNED')) || [];
let cart = JSON.parse(localStorage.getItem('N_CART')) || [];
let searchHistory = JSON.parse(localStorage.getItem('N_SEARCH_HIST')) || [];
let posts = JSON.parse(localStorage.getItem('N_POST')) || [
    {id: 1, user: "科技狂", text: "這款智能佛珠太強了！", img: "images/photo2.jpg", likes: 10, likedUsers: []}
];

// 預設商品資料 (包含新的描述與空的評論陣列)
// 我們會嘗試從 LocalStorage 讀取 'N_PRODUCTS' 以保存使用者的評論，如果沒有則使用預設值
const defaultProducts = [
    {id:101, name: "智能隱形眼鏡", price: 1500, img: "images/photo1.jpg", desc: "搭載微型 AR 顯示器，即時導航、翻譯與健康監測。採用生物相容性材質，全天候舒適配戴，讓您的視野與數位世界無縫接軌。", reviews: [{user:"科技狂", star:5, text:"看導航超方便！", date:"2025/12/30"}, {user:"路人甲", star:4, text:"戴起來很舒適，完全不乾澀。", date:"2026/01/02"}, {user:"研究生", star:5, text:"翻譯論文超快，省了很多時間。", date:"2026/01/06"}]},
    {id:102, name: "智能電子佛珠", price: 800, img: "images/photo2.jpg", desc: "結合傳統信仰與現代科技。自動計數、功德迴向雲端，並具備心率變異度分析，助您在冥想中達到真正的平靜。", reviews: [{user:"靜心者", star:5, text:"積功德神器！", date:"2026/01/01"}, {user:"阿彌陀佛", star:5, text:"電子木魚聲很療癒。", date:"2026/01/03"}, {user:"焦慮人", star:5, text:"真的很解壓，敲木魚的聲音很純粹。", date:"2026/01/05"}]},
    {id:103, name: "未來感應水杯", price: 600, img: "images/photo3.jpg", desc: "不只是水杯。能分析水質純淨度，並依據您的身體含水量提醒飲水。LED 環形燈顯示溫度，避免燙口。", reviews: [{user:"養生達人", star:4, text:"終於記得喝水了。", date:"2025/12/28"}, {user:"怕燙貓舌頭", star:5, text:"溫度顯示很準。", date:"2026/01/04"}, {user:"辦公室小資", star:5, text:"放在桌上很有質感，提醒喝水功能很貼心。", date:"2026/01/06"}]},
    {id:104, name: "超智能手環", price: 2200, img: "images/photo4.jpg", desc: "極致輕薄，卻擁有強大效能。全息投影介面，支援手勢操作。健康偵測精度達醫療等級，您的隨身健康管家。", reviews: [{user:"運動迷", star:5, text:"全息投影太帥了！", date:"2025/12/31"}, {user:"健康第一", star:4, text:"健康監測很準確。", date:"2026/01/05"}, {user:"極簡主義者", star:5, text:"沒有實體螢幕的設計深得我心。", date:"2026/01/07"}]},
    {id:105, name: "反重力滑板", price: 5600, img: "images/photo5.jpg", desc: "利用磁懸浮技術，實現離地 10 公分的滑行體驗。自動平衡系統讓新手也能輕鬆駕馭，城市通勤的未來選擇。", reviews: [{user:"滑板少年", star:5, text:"像是飛一樣的感覺！", date:"2026/01/02"}, {user:"上班族", star:5, text:"上班通勤超吸睛。", date:"2026/01/05"}, {user:"極限運動員", star:4, text:"懸浮感很真實，但需要一點時間適應平衡。", date:"2026/01/06"}]},
    {id:106, name: "AI 全息投影儀", price: 3400, img: "images/photo6.jpg", desc: "將您的客廳變成私人 IMAX 影院。無須布幕，空氣成像技術。內建 AI 助手，可與投影角色互動。", reviews: [{user:"電影迷", star:5, text:"畫質驚人，像真的一樣。", date:"2025/12/29"}, {user:"宅宅", star:5, text:"家裡變成電影院了。", date:"2026/01/01"}, {user:"室內設計師", star:5, text:"不佔空間，投影出的 AI 助手很聰明。", date:"2026/01/04"}]},
    {id:107, name: "腦波連結耳機", price: 8900, img: "images/photo7.jpg", desc: "讀取腦波選歌，無需動手或開口。亦可偵測專注度，自動播放白噪音助您進入心流狀態。", reviews: [{user:"音樂人", star:5, text:"讀心術是真的！想聽什麼就播什麼。", date:"2026/01/03"}, {user:"考生", star:4, text:"降噪效果一流。", date:"2026/01/04"}, {user:"冥想導師", star:5, text:"搭配白噪音功能，入定速度變快了。", date:"2026/01/07"}]},
    {id:108, name: "奈米清潔機器人", price: 1200, img: "images/photo8.jpg", desc: "微型清潔大軍，深入沙發縫隙與地毯深處。自動尋找灰塵與過敏原，清潔效率是傳統吸塵器的十倍。", reviews: [{user:"潔癖王", star:5, text:"沙發縫隙都清乾淨了。", date:"2025/12/30"}, {user:"懶人代表", star:5, text:"懶人救星。", date:"2026/01/02"}, {user:"貓奴", star:5, text:"吸貓毛效果驚人，而且不會卡住。", date:"2026/01/06"}]},
    {id:109, name: "量子儲存器", price: 4500, img: "images/photo9.jpg", desc: "手指大小，容量無限。採用量子糾纏傳輸，存取速度突破物理極限。資料永久保存，永不遺失。", reviews: [{user:"工程師", star:5, text:"傳輸速度快到嚇人。", date:"2026/01/01"}, {user:"攝影師", star:5, text:"容量真的用不完。", date:"2026/01/03"}, {user:"剪輯師", star:5, text:"4K 影片秒傳，工作效率提升超多。", date:"2026/01/05"}]},
    {id:110, name: "虛擬寵物蛋", price: 300, img: "images/photo10.jpg", desc: "復古外型，先進靈魂。AI 寵物具有獨特個性，隨您的互動而演化。支援 AR 模式，讓寵物跳出螢幕陪伴您。", reviews: [{user:"童心未泯", star:5, text:"我的寵物進化了，好可愛！", date:"2025/12/31"}, {user:"寂寞的人", star:4, text:"陪伴感滿分。", date:"2026/01/04"}, {user:"復古迷", star:5, text:"讓我想起小時候，但 AI 互動更有趣。", date:"2026/01/06"}]},
    {id:111, name: "自體發電背包", price: 2100, img: "images/photo11.jpg", desc: "利用行走時的動能轉化為電能。背著走一公里，即可為手機充滿 50% 電力。防水防盜，旅行首選。", reviews: [{user:"背包客", star:5, text:"出門再也不怕手機沒電。", date:"2026/01/02"}, {user:"潮男", star:4, text:"背包很輕，外型時尚。", date:"2026/01/05"}, {user:"登山客", star:5, text:"去深山不用帶行充了，走幾步就有電。", date:"2026/01/07"}]},
    {id:112, name: "極簡透明手機", price: 9900, img: "images/photo12.jpg", desc: "一塊純淨的透明玻璃，顯示時才浮現介面。隱私模式下從側面完全透明。回歸溝通本質，極致美學。", reviews: [{user:"設計師", star:5, text:"拿在手上像拿著一塊水晶，美翻。", date:"2025/12/29"}, {user:"注重隱私", star:5, text:"隱私模式很實用。", date:"2026/01/01"}, {user:"果粉轉會", star:5, text:"這種通透感是前所未有的體驗。", date:"2026/01/06"}]}
];

// 初始化商品 (合併 LocalStorage)
let products = JSON.parse(localStorage.getItem('N_PRODUCTS')) || defaultProducts;
// 確保舊資料也有 desc 欄位 (防呆)
products.forEach(p => {
    if(!p.desc) { 
        const def = defaultProducts.find(d => d.id === p.id);
        if(def) { p.desc = def.desc; p.reviews = p.reviews || []; }
    }
});

let currentPage = 1;
const itemsPerPage = 4;
const shippingFee = 60; // 定義運費
let currentDetailId = null; // 當前正在查看詳情的商品 ID
let currentRatingInput = 0; // 當前使用者選擇的星數

// [新增] 廣告輪播變數
let currentAdIndex = 0;
const adSlidesCount = 3; 
let adInterval;

// --- 新增：導覽頁關閉邏輯 ---
function closeIntro() {
    const intro = document.getElementById('intro-overlay');
    intro.classList.add('hidden'); // 啟動向上滑動動畫
    
    // 動畫結束後完全移除佔位，避免擋點擊
    setTimeout(() => { intro.style.display = 'none'; }, 600);
}

// --- 新增：開啟登入 Modal ---
function openLoginModal() {
    document.getElementById('login-overlay').style.display = 'flex';
    toggleSidebar(); // 關閉側邊欄
}

window.onload = () => {
    // 這裡不再強制顯示登入牆，直接進入頁面
    updateUI();

    // 檢查簽到狀態
    checkSignStatus();
    renderFeed(); renderShop(); renderOwned(); renderWish(); renderCart(); renderSearchHistory();
    
    // [新增] 初始化廣告
    initAdBanner();
};

// --- [新增] 廣告輪播邏輯 ---
function initAdBanner() {
    goToAdSlide(0); // 初始顯示第一張
    startAdAutoPlay(); // 開始自動播放
}

function goToAdSlide(index) {
    // 處理索引循環
    if (index >= adSlidesCount) currentAdIndex = 0;
    else if (index < 0) currentAdIndex = adSlidesCount - 1;
    else currentAdIndex = index;

    // 移動軌道
    const track = document.getElementById('ad-track');
    track.style.transform = `translateX(-${currentAdIndex * 100}%)`;

    // 更新指示點狀態
    const dots = document.querySelectorAll('.ad-dot');
    dots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === currentAdIndex);
    });
}

function nextAdSlide() {
    goToAdSlide(currentAdIndex + 1);
}

function startAdAutoPlay() {
    stopAdAutoPlay(); // 清除舊的計時器
    adInterval = setInterval(nextAdSlide, 3000); // 每 3 秒切換一次
}

function stopAdAutoPlay() {
    clearInterval(adInterval);
}

function toggleView(view) {
    document.getElementById('view-login').style.display = view === 'register' ? 'none' : 'block';
    document.getElementById('view-register').style.display = view === 'register' ? 'block' : 'none';
}

function handleLogin() {
    const n = document.getElementById('login-name').value;
    const p = document.getElementById('login-phone').value;
    const addr = document.getElementById('login-address').value;
    if(!n || !p || !addr) return alert("所有欄位必填");
    if(!/^[\u4e00-\u9fa5·]+$/.test(n)) return alert("姓名限中文");
    if(!/^\d{10}$/.test(p)) return alert("電話須為10碼數字");
    if(!/^[\u4e00-\u9fa5]+$/.test(addr)) return alert("收件地址只能輸入中文");
    user = { name: n, phone: p, address: addr, isAuth: false };
    localStorage.setItem('N_USER', JSON.stringify(user));
    // 保存初始優惠券
    if(!localStorage.getItem('N_COUPON')) localStorage.setItem('N_COUPON', JSON.stringify(coupons));
    
    document.getElementById('login-overlay').style.display = 'none'; // 關閉 Modal
    updateUI();
    alert("登入成功！");
}

function handleSignUp() {
    const acc = document.getElementById('reg-account').value;
    const email = document.getElementById('reg-email').value;
    const phone = document.getElementById('reg-phone').value;
    const pass = document.getElementById('reg-pass').value;
    document.querySelectorAll('.error-msg').forEach(e => e.style.display = 'none');
    let isValid = true;
    if(!acc || !email || !phone || !pass) return alert("所有欄位必填");
    if(!/^[\u4e00-\u9fa5·]+$/.test(acc)) { document.getElementById('err-name').style.display = 'block'; document.getElementById('err-name').innerText = "格式錯誤：姓名限中文 (可含間隔號)"; isValid = false; }
    if(!/@gmail\.com$/i.test(email)) { document.getElementById('err-email').style.display = 'block'; document.getElementById('err-email').innerText = "格式錯誤：需為 @gmail.com"; isValid = false; }
    if(!/^\d{10}$/.test(phone)) { document.getElementById('err-phone').style.display = 'block'; document.getElementById('err-phone').innerText = "格式錯誤：需為 10 碼數字"; isValid = false; }
    if(pass.length < 8 || !/[a-zA-Z]/.test(pass) || !/[\u4e00-\u9fa5]/.test(pass)) { document.getElementById('err-pass').style.display = 'block'; document.getElementById('err-pass').innerText = "格式錯誤：需含中英文且至少8碼"; isValid = false; }
    if(!isValid) return;
    user = { name: acc, phone: phone, email: email, isAuth: false };
    localStorage.setItem('N_USER', JSON.stringify(user));
    // 保存初始優惠券
    if(!localStorage.getItem('N_COUPON')) localStorage.setItem('N_COUPON', JSON.stringify(coupons));

    document.getElementById('login-overlay').style.display = 'none'; // 關閉 Modal
    updateUI();
    alert("註冊成功！");
}

function logout() { localStorage.clear(); location.reload(); }

function updateUI() {
    // 根據是否登入，切換側邊欄顯示
    const guestMenu = document.getElementById('guest-menu');
    const userMenu = document.getElementById('user-menu');

    if (user) {
        document.getElementById('u-name').innerText = user.name;
        document.getElementById('u-phone').innerText = user.phone;
        document.getElementById('u-av').innerText = user.name[0];
        document.getElementById('coin-val').innerText = coins;
        
        guestMenu.style.display = 'none';
        userMenu.style.display = 'block';
    } else {
        document.getElementById('u-name').innerText = "訪客";
        document.getElementById('u-phone').innerText = "請先登入以享受完整服務";
        document.getElementById('u-av').innerText = "客";
        document.getElementById('coin-val').innerText = "0";

        guestMenu.style.display = 'block';
        userMenu.style.display = 'none';
    }
}

// --- 商店 & 分頁 (修改：點擊圖片開啟詳情) ---
function saveSearch(term) {
    if(!term.trim()) return;
    searchHistory = searchHistory.filter(t => t !== term);
    searchHistory.unshift(term);
    if(searchHistory.length > 10) searchHistory.pop();
    localStorage.setItem('N_SEARCH_HIST', JSON.stringify(searchHistory));
    renderSearchHistory();
}
function renderSearchHistory() {
    const box = document.getElementById('search-history-box');
    if(searchHistory.length === 0) { box.style.display = 'none'; return; }
    box.style.display = 'block';
    let html = searchHistory.map(term => `<span class="history-tag" onclick="applySearch('${term}')">${term}</span>`).join('');
    html += `<span class="clear-history" onclick="clearSearchHistory()">清除紀錄</span>`;
    box.innerHTML = html;
}
function applySearch(term) { document.getElementById('shopSearch').value = term; resetPageAndSearch(); }
function clearSearchHistory() { if(confirm('確定清除？')) { searchHistory = []; localStorage.removeItem('N_SEARCH_HIST'); renderSearchHistory(); } }
function resetPageAndSearch() { currentPage = 1; renderShop(); }
function changePage(delta) { currentPage += delta; renderShop(); }

function renderShop() {
    const q = document.getElementById('shopSearch').value.toLowerCase();
    const list = document.getElementById('shop-list');
    const filtered = products.filter(p => p.name.toLowerCase().includes(q));
    const totalPages = Math.ceil(filtered.length / itemsPerPage);
    if (currentPage < 1) currentPage = 1;
    if (currentPage > totalPages && totalPages > 0) currentPage = totalPages;
    const start = (currentPage - 1) * itemsPerPage;
    const pageItems = filtered.slice(start, start + itemsPerPage);
    if(filtered.length === 0) { list.innerHTML = "<p style='width:200%; text-align:center; color:#999;'>找不到商品</p>"; document.getElementById('pagination-ui').style.display = 'none'; return; }
    list.innerHTML = pageItems.map(p => `
        <div class="product-card">
            <img src="${p.img}" class="product-img" onclick="openProductDetail(${p.id})">
            <div class="product-info"><h4 style="margin:0;">${p.name}</h4><div style="color:#000;font-weight:bold;font-size:1.1em;margin-top:5px;">$${p.price}</div><div style="font-size:0.8em; color:#999; margin-top:5px;">★ ${calculateAvgRating(p)}</div><div style="display:flex;gap:5px; margin-top:10px;"><button class="btn-buy" style="background:#fff;border:1px solid #ccc;color:#000;flex:1;" onclick="addToWish(${p.id})">♥</button><button class="btn-buy" style="flex:3;" onclick="addToCart(${p.id})">加入購物車</button></div></div>
        </div>`).join('');
    document.getElementById('pagination-ui').style.display = 'flex';
    document.getElementById('page-indicator').innerText = ` ${currentPage} / ${totalPages || 1} `;
    document.getElementById('btn-prev').disabled = (currentPage === 1);
    document.getElementById('btn-next').disabled = (currentPage === totalPages || totalPages === 0);
}

// --- 商品詳細頁與評論邏輯 (新功能) ---
function openProductDetail(id) {
    const p = products.find(item => item.id === id);
    if(!p) return;
    
    currentDetailId = id;
    document.getElementById('pd-img').src = p.img;
    document.getElementById('pd-title').innerText = p.name;
    document.getElementById('pd-price').innerText = `$${p.price}`;
    document.getElementById('pd-desc').innerText = p.desc || "暫無詳細說明。";
    
    // 重置評分輸入
    currentRatingInput = 0;
    document.getElementById('review-text').value = "";
    updateStarUI();
    
    renderReviews(p);
    openModal('m-product-detail');
}

function handleDetailAction(type) {
    if(type === 'cart') { addToCart(currentDetailId); closeModal('m-product-detail'); }
    if(type === 'wish') { 
        addToWish(currentDetailId);
        // 不自動關閉，讓使用者可以看到 alert
    }
}

// 計算平均分
function calculateAvgRating(p) {
    if(!p.reviews || p.reviews.length === 0) return "0.0";
    const sum = p.reviews.reduce((acc, r) => acc + r.star, 0);
    return (sum / p.reviews.length).toFixed(1);
}

// 渲染評論列表
function renderReviews(p) {
    document.getElementById('pd-review-count').innerText = p.reviews ? p.reviews.length : 0;
    document.getElementById('pd-avg-rating').innerText = `★ ${calculateAvgRating(p)}`;
    
    const list = document.getElementById('pd-review-list');
    if(!p.reviews || p.reviews.length === 0) {
        list.innerHTML = "<p style='color:#999; padding:20px; text-align:center;'>目前尚無評論，成為第一個評論的人吧！</p>";
    } else {
        // 新的在上面
        const sorted = [...p.reviews].reverse();
        list.innerHTML = sorted.map(r => `
            <div class="review-item">
                <div class="review-user"><span>${r.user}</span> <span class="review-stars">${"★".repeat(r.star)}${"☆".repeat(5-r.star)}</span></div>
                <div class="review-text">${r.text}</div>
                <div class="review-date">${r.date}</div>
            </div>
        `).join('');
    }
}

// 設定輸入的星星 (互動功能)
function setStar(n) {
    currentRatingInput = n;
    updateStarUI();
}

function updateStarUI() {
    const stars = document.querySelectorAll('#input-stars span');
    stars.forEach((s, idx) => {
        if(idx < currentRatingInput) s.classList.add('active');
        else s.classList.remove('active');
    });
}

function submitReview() {
    if(!user) return alert("請先登入會員才能評論！");
    if(currentRatingInput === 0) return alert("請點擊星星給予評分");
    const text = document.getElementById('review-text').value;
    if(!text.trim()) return alert("請輸入評論內容");

    const p = products.find(i => i.id === currentDetailId);
    const newReview = {
        user: user.name,
        star: currentRatingInput,
        text: text,
        date: new Date().toLocaleDateString()
    };

    if(!p.reviews) p.reviews = [];
    p.reviews.push(newReview);
    
    // 保存至 LocalStorage
    localStorage.setItem('N_PRODUCTS', JSON.stringify(products));
    
    alert("評論已送出！");
    renderReviews(p); // 重新渲染評論區
    renderShop(); // 更新列表上的評分
    
    // 清空輸入
    document.getElementById('review-text').value = "";
    currentRatingInput = 0;
    updateStarUI();
}

// --- 購物車與結帳邏輯 ---
function addToCart(id) {
    const p = products.find(i => i.id === id);
    const item = cart.find(i => i.id === id);
    if(item) { item.qty++; } else { cart.push({...p, qty: 1}); }
    localStorage.setItem('N_CART', JSON.stringify(cart));
    alert(`已將 ${p.name} 加入購物車`); renderCart();
}
function renderCart() {
    const container = document.getElementById('cart-items');
    let total = 0;
    if(cart.length === 0) { container.innerHTML = "<p style='text-align:center;color:gray; padding:20px;'>購物車是空的</p>"; } 
    else {
        container.innerHTML = cart.map(item => {
            total += item.price * item.qty;
            return `<div class="cart-item"><img src="${item.img}" class="cart-img"><div style="flex:1;"><div style="font-weight:bold;">${item.name}</div><div style="color:#666;">$${item.price}</div><div class="qty-control"><button class="qty-btn" onclick="adjustQty(${item.id}, -1)">-</button><span>${item.qty}</span><button class="qty-btn" onclick="adjustQty(${item.id}, 1)">+</button></div></div></div>`;
        }).join('');
    }
    document.getElementById('cart-total').innerText = total;
}
function adjustQty(id, change) {
    const item = cart.find(i => i.id === id);
    if(item) { item.qty += change; if(item.qty <= 0) cart = cart.filter(i => i.id !== id); localStorage.setItem('N_CART', JSON.stringify(cart)); renderCart(); }
}

// --- 新版結帳流程 ---
function preCheckout() {
    if(cart.length === 0) return alert("購物車是空的！");

    // [修改] 結帳前檢查登入狀態
    if (!user) {
        alert("結帳前請先登入或註冊會員！");
        openLoginModal(); // 開啟登入框
        return;
    }

    openCheckoutModal();
}

function openCheckoutModal() {
    // 1. 填入收件人
    document.getElementById('chk-name').innerText = user.name;
    document.getElementById('chk-phone').innerText = user.phone;
    document.getElementById('chk-addr').innerText = user.address;
    
    // 2. 填入商品清單
    const list = document.getElementById('checkout-list');
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    
    list.innerHTML = cart.map(item => {
        return `<div class="checkout-item"><span>${item.name} <small>x${item.qty}</small></span><span>$${item.price * item.qty}</span></div>`;
    }).join('');

    // 3. 準備付款方式
    const select = document.getElementById('pay-method');
    select.innerHTML = '<option value="cod">貨到付款</option>';
    if(cards.length > 0) {
        cards.forEach((c, idx) => {
            let num = typeof c === 'string' ? c : c.number;
            const opt = document.createElement('option');
            opt.value = "card-" + idx;
            opt.innerText = `信用卡 (尾號${num.slice(-4)})`;
            select.appendChild(opt);
        });
        const mgmt = document.createElement('option');
        mgmt.value = "card-setup";
        mgmt.innerText = "管理信用卡...";
        select.appendChild(mgmt);
    } else {
        const add = document.createElement('option');
        add.value = "card-setup";
        add.innerText = "新增信用卡";
        select.appendChild(add);
    }

    // 4. 準備優惠券
    const couponSelect = document.getElementById('use-coupon');
    couponSelect.innerHTML = '<option value="none">不使用</option>';
    if(coupons.length > 0) {
        coupons.forEach((c, index) => {
            const opt = document.createElement('option');
            opt.value = index; // 用 index 當 value 方便查找
            opt.innerText = `🎫 ${c.name}`;
            couponSelect.appendChild(opt);
        });
    } else {
        const opt = document.createElement('option');
        opt.innerText = "無可用優惠券";
        opt.disabled = true;
        couponSelect.appendChild(opt);
    }

    // 5. 初始化 Nice幣
    document.getElementById('checkout-coin-bal').innerText = coins;
    document.getElementById('use-coins').value = 0;
    document.getElementById('use-coins').max = coins;

    // 6. 計算初始金額
    updateCheckoutTotal();

    // 開啟 Modal
    openModal('m-checkout');
}

// 統一計算結帳總金額
function updateCheckoutTotal() {
    // 取得小計
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    let finalShip = subtotal >= 3000 ? 0 : shippingFee;
    
    // 檢查優惠券
    const couponIdx = document.getElementById('use-coupon').value;
    if(couponIdx !== 'none') {
        const selectedCoupon = coupons[couponIdx];
        if(selectedCoupon && selectedCoupon.type === 'ship') {
            finalShip = 0; // 免運
        }
    }

    // 檢查 Nice幣
    const coinInput = document.getElementById('use-coins');
    let useC = parseInt(coinInput.value) || 0;
    if(useC < 0) useC = 0;
    if(useC > coins) useC = coins; // 不能超過持有量
    if(useC > subtotal) useC = subtotal; // 折抵不能超過商品金額 (運費通常不折)
    
    coinInput.value = useC; // 更新輸入框回合法值

    // 計算總額
    const total = subtotal + finalShip - useC;

    // 更新介面
    document.getElementById('bill-sub').innerText = subtotal;
    document.getElementById('bill-ship').innerText = finalShip;
    document.getElementById('display-ship-fee').innerText = finalShip;
    document.getElementById('display-ship-fee').style.color = finalShip === 0 ? '#999' : 'inherit';
    document.getElementById('bill-discount').innerText = useC;
    document.getElementById('bill-total').innerText = total;
}

function renderBill() {
    const method = document.getElementById('pay-method').value;
    if(method === 'card-setup') {
        closeModal('m-checkout');
        openModal('m-pay');
        document.getElementById('pay-method').value = 'cod';
        return;
    }
}

function submitOrder() {
    if(!document.getElementById('agree-policy').checked) return alert("請勾選同意隱私權政策");
    
    const total = document.getElementById('bill-total').innerText;
    const payMethod = document.getElementById('pay-method').value;
    const usedCoins = parseInt(document.getElementById('use-coins').value) || 0;
    const couponIdx = document.getElementById('use-coupon').value;

    if(payMethod === 'card-setup') return alert("請選擇有效的付款方式");
    
    const payText = payMethod === 'cod' ? "貨到付款" : "信用卡支付";

    // 模擬網路請求延遲
    const btn = document.querySelector('#m-checkout .btn-buy');
    btn.innerText = "處理中...";
    btn.disabled = true;

    setTimeout(() => {
        const date = new Date().toLocaleDateString();
        
        // 扣除 Nice幣
        if(usedCoins > 0) {
            coins -= usedCoins;
            localStorage.setItem('N_COIN', coins);
            document.getElementById('coin-val').innerText = coins;
        }

        // 扣除優惠券
        if(couponIdx !== 'none') {
            coupons.splice(couponIdx, 1);
            localStorage.setItem('N_COUPON', JSON.stringify(coupons));
        }

        // 將購物車商品轉入「我擁有的」
        cart.forEach(item => { 
            owned.push({ name: item.name, date: date, price: item.price, status: 'receive' }); 
        });
        localStorage.setItem('N_OWNED', JSON.stringify(owned));
        
        // 清空購物車
        cart = []; 
        localStorage.setItem('N_CART', JSON.stringify(cart));
        renderCart(); renderOwned();

        alert(`訂單提交成功！\n金額：$${total}\n(已折抵 ${usedCoins} Nice幣)\n方式：${payText}\n\n商品將盡快為您發貨。`);
        
        closeModal('m-checkout');
        btn.innerText = "提交訂單";
        btn.disabled = false;
        
        // 跳轉到個人頁面
        navTo('me', document.querySelector('.nav-item:last-child'));
    }, 1000);
}

// --- 訂單列表顯示邏輯 ---
function openOrderList(type) {
    if(!user) return alert("請先登入會員");

    let title = "";
    let content = "";
    if(type === 'ship') {
        title = "待發貨商品";
        content = "<p style='text-align:center; padding:20px; color:gray;'>目前沒有待發貨的商品<br>(系統已自動快速發貨)</p>";
    } else if (type === 'receive') {
        title = "待收貨商品";
        const list = owned.filter(i => !i.status || i.status === 'receive');
        if(list.length === 0) content = "<p style='text-align:center; color:gray;'>無待收貨商品</p>";
        else content = list.map(i => `<div class="order-row"><div>${i.name} <small style="color:gray;">${i.date}</small></div><div class="order-status status-receive">運送中</div><button onclick="confirmReceive('${i.name}')" style="border:1px solid #000; background:white; font-size:0.7em; padding:4px 8px; cursor:pointer;">確認收貨</button></div>`).join('');
    } else if (type === 'review') {
        title = "待評價商品";
        const list = owned.filter(i => i.status === 'done');
        if(list.length === 0) content = "<p style='text-align:center; color:gray;'>無待評價商品 (請先確認收貨)</p>";
        else content = list.map(i => `<div class="order-row"><div>${i.name}</div><button onclick="alert('評價功能開發中...')" style="border:1px solid #000; color:#000; background:white; font-size:0.7em; padding:2px 8px;">去評價</button></div>`).join('');
    }
    document.getElementById('order-title').innerText = title;
    document.getElementById('order-list-content').innerHTML = content;
    openModal('m-orders');
}

function confirmReceive(name) {
    const item = owned.find(i => i.name === name && i.status === 'receive');
    if(item) {
        item.status = 'done';
        localStorage.setItem('N_OWNED', JSON.stringify(owned));
        alert("已確認收貨！");
        openOrderList('receive');
    }
}

// --- 發文功能 ---
function createPost() { 
    const txt = document.getElementById('post-input').value;
    const imgUrl = document.getElementById('post-img').value;
    const fileInput = document.getElementById('post-file');
    
    if(!txt) return alert("請輸入貼文內容");
    // 未登入也可發文，或這裡加檢查 user ? ...
    const userName = user ? user.name : "訪客";

    const finishPost = (imgSrc) => {
        const p = { id: Date.now(), user: userName, text: txt, img: imgSrc, likes: 0, likedUsers: [] };
        posts.unshift(p);
        localStorage.setItem('N_POST', JSON.stringify(posts));
        document.getElementById('post-input').value = "";
        document.getElementById('post-img').value = "";
        fileInput.value = "";
        renderFeed();
    };

    if (fileInput.files && fileInput.files[0]) {
        const reader = new FileReader();
        reader.onload = function(e) { finishPost(e.target.result); };
        reader.readAsDataURL(fileInput.files[0]);
    } else {
        finishPost(imgUrl || null);
    }
}

function likePost(id) {
    const p = posts.find(item => item.id === id);
    const uPhone = user ? user.phone : "guest";
    if(p.likedUsers.includes(uPhone)) { p.likes--; p.likedUsers = p.likedUsers.filter(u=>u!==uPhone); } 
    else { p.likes++; p.likedUsers.push(uPhone); }
    localStorage.setItem('N_POST', JSON.stringify(posts));
    renderFeed();
}
function renderFeed() {
    const uPhone = user ? user.phone : "guest";
    document.getElementById('feed-list').innerHTML = posts.map(p => {
        const isL = p.likedUsers.includes(uPhone);
        return `<div class="card"><div style="padding:20px;font-weight:bold;color:#000;">@${p.user}</div><div style="padding:0 20px 15px 20px;">${p.text}</div>${p.img?`<img src="${p.img}" class="post-img">`:''}<div class="post-action"><span onclick="likePost(${p.id})" class="${isL?'liked':''}">${isL?'♥':'♡'} ${p.likes}</span></div></div>`;
    }).join('');
}
function renderOwned() { document.getElementById('owned-count').innerText = `${owned.length} >`; document.getElementById('owned-list-box').innerHTML = owned.map(p => `<div style="font-size:0.9em; padding:10px 0; border-bottom:1px dashed #eee;">📦 ${p.name} <small style="color:gray; float:right;">${p.date}</small></div>`).join('') || "尚無購入商品"; }
function addToWish(id) { const p = products.find(i => i.id === id); if(!wish.find(i => i.id === id)) { wish.push(p); localStorage.setItem('N_WISH', JSON.stringify(wish)); renderWish(); alert("已加入願望清單"); } }
function renderWish() { document.getElementById('wish-count').innerText = `${wish.length} >`; document.getElementById('wish-list-box').innerHTML = wish.map(p => `<div style="font-size:0.9em; padding:10px 0; border-bottom:1px dashed #eee; display:flex; justify-content:space-between;"><span>${p.name}</span><span style="color:#000; font-weight:bold; cursor:pointer;" onclick="addToCart(${p.id})">+ 購物車</span></div>`).join('') || "目前沒有想要的商品"; }
function renderCards() { document.getElementById('card-list').innerHTML = cards.map((c, i) => { let d = typeof c === 'string' ? { number: c, expiry: 'N/A', cvv: '***' } : c; return `<div class="bank-card"><div style="display:flex; justify-content:space-between;"><small>NICE BANK</small><small>${d.expiry}</small></div><div style="margin:20px 0;font-size:1.4em; letter-spacing:2px;">**** **** **** ${d.number.slice(-4)}</div><div style="display:flex;gap:10px;justify-content:flex-end;"><button onclick="delCard(${i})" style="border:none; background:transparent; color:white; font-size:0.8em; text-decoration:underline;">刪除</button></div></div>`; }).join('') || "無卡片"; }
function saveCard() {
    const num = document.getElementById('new-card').value; const exp = document.getElementById('new-expiry').value; const cvv = document.getElementById('new-cvv').value;
    if(num.length < 16) return alert("卡號需為 16 碼");
    if(!/^\d{4}$/.test(exp)) return alert("期限格式錯誤");
    const im = parseInt(exp.substring(0, 2)), iy = parseInt(exp.substring(2, 4)), now = new Date(), cy = now.getFullYear() % 100, cm = now.getMonth() + 1;
    if (im < 1 || im > 12) return alert("月份錯誤");
    if (iy < cy || (iy === cy && im < cm)) return alert("卡片已過期");
    if(!/^\d{3}$/.test(cvv)) return alert("安全碼需為 3 碼");
    cards.push({number:num, expiry:exp, cvv:cvv}); localStorage.setItem('N_CARD', JSON.stringify(cards)); renderCards();
}
function delCard(i) { cards.splice(i,1); localStorage.setItem('N_CARD', JSON.stringify(cards)); renderCards(); }
function navTo(page, el) {
    document.querySelectorAll('section').forEach(s => s.classList.remove('active'));
    document.getElementById('page-' + page).classList.add('active');
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    el.classList.add('active');
    document.getElementById('header-label').innerText = el.innerText.trim();
    document.getElementById('search-bar-ui').style.display = (page === 'shop') ? 'block' : 'none';
    if(page === 'shop') { document.getElementById('search-history-box').style.display = searchHistory.length ? 'block' : 'none'; }
    if(page === 'cart') renderCart();
}
function toggleSidebar() { document.getElementById('sidebar').classList.toggle('active'); document.getElementById('mask').style.display = document.getElementById('sidebar').classList.contains('active') ? 'block' : 'none'; }
function openModal(id) { 
    document.getElementById(id).classList.add('active'); 
    if(id==='m-pay') renderCards(); 
    toggleSidebar(); 
    document.getElementById('sidebar').classList.remove('active');
    document.getElementById('mask').style.display = 'none';
}
function closeModal(id) { document.getElementById(id).classList.remove('active'); }
function toggleList(id) { const el = document.getElementById(id); el.style.display = el.style.display === 'none' ? 'block' : 'none'; }

// --- 簽到邏輯修正 ---
function checkSignStatus() {
    if(!user) return; // 沒登入不處理簽到按鈕

    const today = new Date().toDateString(); 
    const lastSign = localStorage.getItem('N_LAST_SIGN');
    const btn = document.getElementById('sign-btn');
    
    if (lastSign === today) {
        btn.innerText = "已簽到";
        btn.style.opacity = "0.5";
        btn.disabled = true;
    } else {
        btn.innerText = "簽到";
        btn.style.opacity = "1";
        btn.disabled = false;
    }
}

function sign() { 
    if(!user) return alert("請先登入才能簽到！");

    const today = new Date().toDateString();
    coins += 10; 
    localStorage.setItem('N_COIN', coins); 
    localStorage.setItem('N_LAST_SIGN', today); // 紀錄今天日期
    
    document.getElementById('coin-val').innerText = coins; 
    
    checkSignStatus(); // 更新按鈕狀態
    alert("簽到成功！獲得 10 Nice幣");
}

function realNameVerify() { 
    const n = prompt("輸入真實姓名"); const id = prompt("輸入身分證字號"); 
    if(!n || !id) return;
    if(!/^[\u4e00-\u9fa5·]+$/.test(n)) return alert("姓名格式錯誤");
    if(!/^[A-Z]\d{9}$/i.test(id)) return alert("身分證格式錯誤"); 
    user.isAuth = true; alert("認證成功"); 
}
function updateCharCount(el) { document.getElementById('char-count').innerText = el.value.length; }
function submitReport() { const type = document.getElementById('report-type').value; const text = document.getElementById('report-text').value; if(!text.trim()) return alert("請填寫詳細說明"); alert(`投訴已送出！\n類型：${type}\n內容：${text}`); closeModal('m-report'); }
function submitFeed() { if(!document.getElementById('feed-content').value.trim()) return alert("內容不能為空"); alert("提交成功"); closeModal('m-feed'); }

// --- 圖片檢視器功能 ---
function openPhoto(src) {
    document.getElementById('viewer-img').src = src;
    document.getElementById('photo-viewer').classList.add('active');
}
function closePhoto() {
    document.getElementById('photo-viewer').classList.remove('active');
}