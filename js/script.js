/**
 * DOM取得
 */

const playArea = document.querySelector(".cardArea");
const findArea = document.querySelector(".findCardArea");
const findTotal = document.querySelector(".findTotal");
findTotal.innerText = "0";
const result = document.querySelector(".result");
result.innerText = "";


/**
 * ロード時に5種10枚のカードをランダムに配置
 */

// カウンタ変数
let omoteCounter = 0;
let counter1 = 0;
let counter2 = 0;
let counter3 = 0;
let counter4 = 0;
let counter5 = 0;
let counterCheck = false;

while (omoteCounter < 10) {
  // 1〜5までの数字をランダムで生成
  let num = Math.floor(Math.random() * 5) + 1;
  // 既に2回生成された数字ならcheckをtrueに
  if (num === 1) {
    if (counter1 >= 2) {
      counterCheck = true;
    } else {
      counter1 ++;
    }
  } else if (num === 2) {
    if (counter2 >= 2) {
      counterCheck = true;
    } else {
      counter2 ++;
    }
  } else if (num === 3) {
    if (counter3 >= 2) {
      counterCheck = true;
    } else {
      counter3 ++;
    }
  } else if (num === 4) {
    if (counter4 >= 2) {
      counterCheck = true;
    } else {
      counter4 ++;
    }
  } else if (num === 5) {
    if (counter5 >= 2) {
      counterCheck = true;
    } else {
      counter5 ++;
    }
  }
  // checkがtrueじゃなければ、カードのDOMを生成
  if (!counterCheck) {
    playArea.insertAdjacentHTML("beforeend", `<div class="card">
      <div class="ura"></div>
      <div class="omote cat${num}" data-dataid=${num}></div>
    </div>`);
    omoteCounter ++;
  }
  counterCheck = false;
}


/**
 * ユーザ操作
 */

// 生成したカードのDOMを取得（Nodelist）
const cards = document.querySelectorAll(".card");
// クリック対象
let click1 = "";
let click2 = "";
// 比較中チェック
let isChecking = false;
// 見つけた猫の合計
let findCounter = 0;

// リセット関数
const resetHit = () => {
  click1 = "";
  click2 = "";
  isChecking = false;
  result.innerText = "";
}
const resetMiss = () => {
  // クリックした表面の親DOM(Card)を取得
  const card1 = click1.parentElement;
  const card2 = click2.parentElement;
  // 親DOM(Card)からselectedクラスを除去
  card1.classList.remove("selected");
  // 子DOM(裏表)からreverseクラスを除去
  card1.children[0].classList.remove("reverse");
  card1.children[1].classList.remove("reverse");

  card2.classList.remove("selected");
  card2.children[0].classList.remove("reverse");
  card2.children[1].classList.remove("reverse");

  click1 = "";
  click2 = "";
  isChecking = false;
  result.innerText = "";
}

// クリックされたカードを比較する関数
const compare = () => {
  if (click1.dataset.dataid === click2.dataset.dataid) {
    // 表面の絵柄が同じ時
    findCounter ++;
    setTimeout(() => {
      // 1秒後に「当たり」と表示
      result.innerText = "当たり！";
      const findCounterS = String(findCounter);
      findTotal.innerText = `${findCounterS}`;

      // クリックした表面の親DOM(Card)にfindedクラスを付与
      // 透明になり、クリックイベントも無効化
      click1.parentElement.classList.add("finded");
      click2.parentElement.classList.add("finded");

      // findAreaにクリックされた表面のカードを生成(透明)
      findArea.insertAdjacentHTML("beforeend", `<div class="findCard cat${click1.dataset.dataid}"></div>`);
      // ブラウザが纏めてfadeInがついた状態で描画しまうかもしれないので、
      // requestAnimationFrameで指定して描画される直前にfadeInを付け、次のフレームでtransitionを実行する
      requestAnimationFrame(() => {
        findArea.lastChild.classList.add("fadeIn");
      });
    },1000);

    // 3秒後にリセット
    setTimeout(resetHit,3000);
    // 5匹見つけてたら「コンプリート」と表示
    setTimeout(() => {
      if (findCounter === 5) {
        result.innerText = "コンプリート！";
      }
    },3000);

  } else {
    // 表面の絵柄が違う時
    setTimeout(() => {
      // 1秒後に「ハズレ」と表示
      result.innerText = "ハズレ！";
    },1000);
    // 3秒後にリセット
    setTimeout(resetMiss,3000);
  };
};

// cardsにクリックイベントを設定
// NodeListなのでmapではなくforEachを使う
cards.forEach((card) => {
  card.addEventListener('click', (e) => {
    // 比較中にクリックされてもリターン
    if (isChecking) return;
    // selectedクラスを付与し、連打時のクリックイベントを無効化
    e.currentTarget.classList.add("selected");

    // カードがひっくり返るアニメーション
    // カード裏面にreverseクラスを付与
    const childUra = e.currentTarget.children[0];
    childUra.classList.add("reverse");
    // カード表面にreverseクラスを付与
    const childOmote = e.currentTarget.children[1];
    childOmote.classList.add("reverse");

    // クリック対象に表面を格納
    if (click1 === "") {
      click1 = childOmote;
    } else if (click2 === "") {
      click2 = childOmote;
    }
    // 2枚クリックされたら比較関数を実行
    if (click1 && click2) {
      isChecking = true;
      compare();
    }
  });
});

