$(document).ready(function () {

  // 変数定義

  let startTime = null;   // 計測開始時刻
  let elapsedTime = 0;    // 経過時間（ミリ秒）
  let timerId = null;     // setInterval のID

  // 時間を表示用フォーマットに変換する関数
  // 引数：経過時間（ミリ秒）
  function formatTime(time) {
    const hours = Math.floor(time / 3600000);
    const minutes = Math.floor((time % 3600000) / 60000);
    const seconds = Math.floor((time % 60000) / 1000);
    const milliseconds = time % 1000;

    // 0埋めして表示を整える
    return (
      String(hours).padStart(2, '0') + ':' +
      String(minutes).padStart(2, '0') + ':' +
      String(seconds).padStart(2, '0') + ':' +
      String(milliseconds).padStart(3, '0')
    );
  }

  //  表示を更新する関数
  function updateDisplay(time) {
    $('.display').text(formatTime(time));
  }

  //  スタートボタン
  $('.start').on('click', function () {

    startTime = Date.now() - elapsedTime;

    timerId = setInterval(function () {
      elapsedTime = Date.now() - startTime;
      updateDisplay(elapsedTime);
    }, 10);

    // ボタン制御
    $('.start').prop('disabled', true);
    $('.stop').prop('disabled', false);
    $('.reset').prop('disabled', false);
  });

  // ストップボタン
  $('.stop').on('click', function () {

    clearInterval(timerId);

    $('.start').prop('disabled', false);
    $('.stop').prop('disabled', true);
  });

  // リセットボタン
  $('.reset').on('click', function () {

    clearInterval(timerId);
    elapsedTime = 0;
    updateDisplay(elapsedTime);

    $('.start').prop('disabled', false);
    $('.stop').prop('disabled', true);
    $('.reset').prop('disabled', true);
  });

});