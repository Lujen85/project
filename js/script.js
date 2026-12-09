// ==============================
// 1. 輪播圖片功能
// ==============================

// 取得 HTML 中 id="sushiCarousel" 的元素
const sushiCarousel = document.querySelector('#sushiCarousel');

// 建立 Bootstrap Carousel 輪播物件
if (sushiCarousel) {
    const carousel = new bootstrap.Carousel(sushiCarousel);

    sushiCarousel.addEventListener('mouseenter', function () {
        carousel.pause();
    });

    sushiCarousel.addEventListener('mouseleave', function () {
        carousel.cycle();
    });
}

// 監聽滑鼠移入事件
// 當滑鼠移到輪播圖片上時，暫停播放
sushiCarousel.addEventListener('mouseenter', function () {
    carousel.pause();
});

// 監聽滑鼠移出事件
// 當滑鼠離開輪播圖片時，繼續自動播放
sushiCarousel.addEventListener('mouseleave', function () {
    carousel.cycle();
});

// ==============================
// 2. 取得菜單分類元素
// ==============================

// 取得所有菜單分類按鈕
const categoryButtons = document.querySelectorAll('.category-btn');

// 取得所有菜單內容區塊
const menuCategories = document.querySelectorAll('.menu-category');

// 取得所有菜單分類標題
const categoryTitles = document.querySelectorAll('.menu-category-title');

// ==============================
// 3. 菜單分類切換功能
// ==============================

// 使用 forEach 逐一讀取每個分類按鈕
categoryButtons.forEach(function (button) {

    // 當使用者點擊分類按鈕時，執行裡面的程式
    button.addEventListener('click', function () {

        // 取得目前按鈕的 data-category 屬性值
        const category = button.dataset.category;

        // ------------------------------
        // 3-1. 切換按鈕顏色
        // ------------------------------

        // 逐一檢查所有分類按鈕
        categoryButtons.forEach(function (btn) {

            // 如果目前檢查的按鈕就是被點擊的按鈕
            if (btn === button) {

                // 移除原本的外框按鈕樣式
                btn.classList.remove('btn-outline-dark');

                // 加上深色按鈕樣式
                btn.classList.add('btn-dark');

            } else {

                // 其他按鈕移除深色樣式
                btn.classList.remove('btn-dark');

                // 其他按鈕恢復外框樣式
                btn.classList.add('btn-outline-dark');

            }

        });

        // ------------------------------
        // 3-2. 切換菜單內容
        // ------------------------------

        // 逐一檢查每個菜單內容區塊
        menuCategories.forEach(function (menu) {

            // 如果菜單的 id 和目前選擇的分類相同
            if (menu.id === category) {

                // 顯示這個菜單
                menu.style.display = 'flex';

            } else {

                // 隱藏其他菜單
                menu.style.display = 'none';

            }

        });

        // ------------------------------
        // 3-3. 切換菜單標題
        // ------------------------------

        // 逐一檢查每個菜單標題
        categoryTitles.forEach(function (title) {

            // 如果標題的 data-category 和目前選擇的分類相同
            if (title.dataset.category === category) {

                // 顯示目前分類的標題
                title.style.display = 'block';

            } else {

                // 隱藏其他分類的標題
                title.style.display = 'none';

            }

        });

    });

});

// 線上訂位功能

var reservationForm = document.querySelector('#reservation form');

var reservationMessage = document.querySelector('#reservationMessage');

// 取得訂位確認視窗
var reservationModal = new bootstrap.Modal(
    document.querySelector('#reservationModal')
);

reservationForm.addEventListener('submit', function (event) {

    // 阻止表單預設送出
    event.preventDefault();

    // 取得客人填寫的資料
    var userName = document.querySelector('#userName').value;
    var userPhone = document.querySelector('#userPhone').value;
    var userEmail = document.querySelector('#userEmail').value;
    var userDate = document.querySelector('#userDate').value;
    var userTime = document.querySelector('#userTime').value;
    var userPeople = document.querySelector('#userPeople').value;

    // 將資料放入確認視窗
    document.querySelector('#confirmName').textContent = userName;
    document.querySelector('#confirmPhone').textContent = userPhone;
    document.querySelector('#confirmEmail').textContent = userEmail;
    document.querySelector('#confirmDate').textContent = userDate;
    document.querySelector('#confirmTime').textContent = userTime;
    document.querySelector('#confirmPeople').textContent = userPeople + ' 位';

    // 顯示訂位確認視窗
    reservationModal.show();

});

// 關閉視窗後清空表單
document.querySelector('#reservationModal').addEventListener('hidden.bs.modal', function () {

    reservationMessage.textContent = '訂位成功！我們將盡快與您確認。';

    reservationForm.reset();

});