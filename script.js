let omoteCounter = 0;
let counter1 = 0;
let counter2 = 0;
let counter3 = 0;
let counter4 = 0;
let counter5 = 0;
let counterCheck = false;
const element = "";

// const catsList = ["キジトラ","ポイントカラー","ふわふわ猫","はちわれ","三毛猫"]

const playArea = document.querySelector(".cardArea");
const getArea = document.querySelector(".getCardArea");
const getP = document.querySelector(".getP");

while (omoteCounter < 10) {
  let num = Math.floor(Math.random() * 5) + 1;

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

  if (!counterCheck) {
    playArea.insertAdjacentHTML("beforeend", `<div class="card">
                    <div class="ura"></div>
                    <div class="omote cat${num}" data-dataid=${num}></div>
            </div>`);
    omoteCounter ++;
  }
  
  counterCheck = false;
}

let click1 = "";
let click2 = "";
let isChecking = false;
let counter = 0;

// const getTotal = document.querySelector(".getTotal");
// getTotal.innerText = String(counter);

const result = document.querySelector(".result");
result.innerText = "";

const cards = document.querySelectorAll(".card");


const compare = () => {
    if (click1.dataset.dataid === click2.dataset.dataid) {
        counter ++;

        setTimeout(() => {
            result.innerText = "当たり！";
            const counterS = String(counter);
            getP.innerText = `みつけた猫：${counterS}匹`;
            click1.parentElement.classList.add("getOK");
            click2.parentElement.classList.add("getOK");
            getArea.insertAdjacentHTML("beforeend", `<div class="getCards cat${click1.dataset.dataid}"></div>`);
            // コンテンツ設定とfadeIn付与をブラウザが同時にしてしまうかもしれないので、requestAnimationFrameで指定して、ブラウザーの次の再描画が実行される前にアニメーション関数が呼び出されることを要求する。  
            requestAnimationFrame(() => {
                getArea.lastChild.classList.add("fadeIn");
            });
        },1000);

        setTimeout(reset1,3000);

        setTimeout(() => {
            if (counter === 5) {
                result.innerText = "コンプリート！";
            }
        },3000);

    } else {
        setTimeout(() => {
            result.innerText = "ハズレ！";
        },1000);
        setTimeout(reset2,3000);
    };
};

const reset1 = () => {
    click1 = "";
    click2 = "";
    isChecking = false;
    result.innerText = "";
}

const reset2 = () => {
    const card1 = click1.parentElement;
    const card2 = click2.parentElement;

    card1.classList.remove("selected");
    card1.children[0].classList.remove("reverse"); // ura
    card1.children[1].classList.remove("reverse"); // omote

    card2.classList.remove("selected");
    card2.children[0].classList.remove("reverse");
    card2.children[1].classList.remove("reverse");

    click1 = "";
    click2 = "";
    isChecking = false;
    result.innerText = "";
}


// cardsはNodeListなのでmapではなくforEachを使う
cards.forEach((card) => {
    card.addEventListener('click', (e) => {

        if (isChecking) return;

        e.currentTarget.classList.add("selected");

        const childUra = e.currentTarget.children[0];
        childUra.classList.add("reverse");
        // childUra.classList.add("selected");
        const childOmote = e.currentTarget.children[1];
        childOmote.classList.add("reverse");
        // childOmote.classList.add("selected");


        if (click1 === "") {
            click1 = childOmote;
        } else if (click2 === "") {
            click2 = childOmote;
        }
        console.log(card);

        if (click1 && click2) {
            isChecking = true;
            compare();
        }
    });
});

