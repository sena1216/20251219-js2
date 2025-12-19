document.addEventListener('DOMContentLoaded', () => {
    // 全てのスライド要素を取得
    const slides = document.querySelectorAll('.slide');
    let currentIndex = 0;
    const displayTime = 4000; // 次の画像に切り替わるまでの時間（4秒）

    function changeSlide() {
        // 現在の画像から active クラスを消す
        slides[currentIndex].classList.remove('active');

        // 次の画像の番号を計算（最後の次は最初に戻る）
        currentIndex = (currentIndex + 1) % slides.length;

        // 次の画像に active クラスをつける
        slides[currentIndex].classList.add('active');
    }

    // 指定した時間ごとに changeSlide 関数を繰り返す
    setInterval(changeSlide, displayTime);
});