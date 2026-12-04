// 문제 2  수량 버튼과 글자 수 세기

// **수량 버튼 (`click` 이벤트)**

// 1. 가격 `PRICE = 4500`과 수량 `qty = 0`을 선언하세요. 수량은 바뀌므로 `let`을 씁니다.

const PRICE = 4500;
let qty = 0;

// 2. 화면의 수량(`#qty`)과 합계(`#total`)를 바꾸는 `render()` 함수를 만드세요.
// 합계는 `toLocaleString("ko-KR")`로 쉼표를 넣어 `9,000원`처럼 표시합니다.

// 3. `+` 버튼을 누르면 수량을 1 늘리고 `render()`를 호출한 뒤,
// 콘솔에 `event.target.id`와 수량을 출력하세요.

// 4. `-` 버튼도 같은 방식으로 만드세요.
// 단, **수량이 0이면 아무것도 하지 않고** `return`합니다.
// 이때는 콘솔에도 출력하지 않습니다.

const qtycount = document.querySelector("#qty");
const plusbtn = document.querySelector("#plus");
const minusbtn = document.querySelector("#minus");
const totalcnt = document.querySelector("#total");

function render(qty, PRICE) {
  qtycount.textContent = qty;
  totalcnt.textContent = `${PRICE * qty.toLocaleString("ko-KR")}원`;
}

plusbtn.addEventListener("click", () => {
  qty++;
  render(qty, PRICE);
});

minusbtn.addEventListener("click", () => {
  if (qty <= 0) return; // 어디다 적어야 오류 안나는지 몰라서 헤매다가 gpt의 도움을 받음, qty-- 앞
  qty--;
  render(qty, PRICE);
});

// **요청사항 글자 수 (`input` 이벤트)**

// 1. 요청사항을 입력할 때마다 `#req-len`에 `현재 글자 수/30`을 표시하세요.
// 2. 글자 수가 **25 이상**이면 `#req-len`에 `warn` 클래스를 붙이고, 25 미만이면 떼세요.
// **힌트:** `classList.toggle("warn", 조건)`은 조건이 `true`면 클래스를 붙이고 `false`면 뗍니다.

const req = document.querySelector("#request");
const reqlength = document.querySelector("#req-len");

req.addEventListener("input", (event) => {
  reqlength.textContent = `${event.target.value.length}/30`;
  reqlength.classList.toggle("warn", event.target.value.length >= 25);
});
