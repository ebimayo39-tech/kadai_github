/**
 * Sushi Order System
 * 
 */
const SushiApp = {
    // 状態管理
    state: {
        total: 0
    },

    // 初期化
    init() {
        this.cacheDOM();
        this.bindEvents();
        this.updateUI();
    },

    // 要素のキャッシュ
    cacheDOM() {
        this.form = document.getElementById('order-form');
        this.totalAmount = document.getElementById('total-amount');
        this.confirmBtn = document.getElementById('confirm-button');
        this.resetBtn = document.getElementById('reset-button');
        this.allInputs = document.querySelectorAll('.quantity');
    },

    // イベントのバインド
    bindEvents() {
        // イベントデリゲーション: フォーム全体のクリックを1か所で管理
        this.form.addEventListener('click', (e) => {
            const btn = e.target.closest('.btn-qty');
            if (btn) this.handleQtyClick(btn);
        });

        this.confirmBtn.addEventListener('click', () => this.submitOrder());
        this.resetBtn.addEventListener('click', () => this.resetOrder());
    },

    // 数量変更ロジック
    handleQtyClick(btn) {
        const input = btn.parentElement.querySelector('.quantity');
        let currentVal = parseInt(input.value) || 0;
        const type = btn.dataset.type;

        if (type === 'plus') {
            input.value = currentVal + 1;
        } else if (type === 'minus' && currentVal > 0) {
            input.value = currentVal - 1;
        }

        this.updateUI();
    },

    // 合計計算
    calculateTotal() {
        return Array.from(this.allInputs).reduce((sum, input) => {
            const price = parseInt(input.dataset.price) || 0;
            const qty = parseInt(input.value) || 0;
            return sum + (price * qty);
        }, 0);
    },

    // UIの更新
    updateUI() {
        const total = this.calculateTotal();
        this.totalAmount.textContent = total.toLocaleString();
        this.confirmBtn.disabled = (total === 0);

        // 金額更新時のアニメーション（一瞬光らせる等）
        this.totalAmount.style.transition = '0.1s';
        this.totalAmount.style.transform = 'scale(1.1)';
        setTimeout(() => this.totalAmount.style.transform = 'scale(1)', 100);
    },

    // 注文確定
    submitOrder() {
        const orderList = Array.from(this.allInputs)
            .filter(input => input.value > 0)
            .map(input => `${input.dataset.name} × ${input.value}貫`);

        const total = this.calculateTotal().toLocaleString();
        const confirmMsg = `【ご注文内容】\n${orderList.join('\n')}\n\n合計: ¥${total}\n\nこの内容で注文しますか？`;

        if (window.confirm(confirmMsg)) {
            alert("ありがとうございます！板前が握り始めました。");
            this.resetOrder();
        }
    },

    // リセット
    resetOrder() {
        if (this.calculateTotal() > 0 && !confirm("入力をリセットしてもよろしいですか？")) return;
        this.allInputs.forEach(input => input.value = 0);
        this.updateUI();
    }
};

// アプリ起動
document.addEventListener('DOMContentLoaded', () => SushiApp.init());