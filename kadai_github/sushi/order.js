// 注文フォームの要素を取得
const orderForm = document.getElementById('order-form');
// 数量入力フィールドのコレクションを取得
const quantityInputs = document.querySelectorAll('.quantity');
// 合計金額を表示する要素を取得
const totalAmountSpan = document.getElementById('total-amount');
// 新しく追加した注文確定ボタンを取得
const confirmButton = document.getElementById('confirm-button');

//  注文の合計金額を計算し、表示を更新する関数
function calculateTotal() {
    let total = 0; 

    quantityInputs.forEach(input => {
        const price = parseInt(input.getAttribute('data-price'));
        const quantity = parseInt(input.value) || 0; 
        
        if (quantity < 0) {
            input.value = 0; 
            return;
        }

        total += price * quantity;
    });

    totalAmountSpan.textContent = total.toLocaleString(); 
    return total; // 合計金額を返すように変更
}

// 注文内容を集計し、ポップアップで表示する関数
 
function confirmOrder() {
    const finalTotal = calculateTotal(); // 最終合計金額を取得

    let orderDetails = "🍣 ご注文内容 🍣\n\n";
    let hasOrder = false; // 注文があるかどうかのフラグ

    // 注文されたアイテムを集計
    quantityInputs.forEach(input => {
        const quantity = parseInt(input.value) || 0;
        
        if (quantity > 0) {
            const name = input.getAttribute('data-name'); 
            orderDetails += `${name}: ${quantity} 貫\n`;
            hasOrder = true;
        }
    });

    if (!hasOrder) {
        alert("注文する寿司の数量を入力してください。");
        return;
    }

    orderDetails += `\n----------------------\n`;
    orderDetails += `合計金額: ${finalTotal.toLocaleString()} 円\n`;
    orderDetails += `\nご注文ありがとうございます！`;

    // 注文内容をポップアップで表示
    alert(orderDetails);
}


// ページ読み込み時に一度合計を計算
calculateTotal();

// すべての数量入力フィールドにイベントリスナーを設定 
quantityInputs.forEach(input => {
    input.addEventListener('input', calculateTotal);
});

// 注文確定ボタンにイベントリスナーを設定
confirmButton.addEventListener('click', confirmOrder);