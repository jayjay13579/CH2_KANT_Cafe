// 문제 4. 주문 데이터 안전하게 다루기

// 4-1. try, catch, finally

// `try / catch / finally`

// 1. 문자열을 받아 `JSON.parse()`로 객체로 변환하는 `parseOrder(text)` 함수를 만드세요.
//     - 성공하면 변환된 객체를 반환합니다.
//     - 실패하면 `catch`에서 `"주문 읽기 실패:"`와 `error.name`을 출력하고
//     `null`을 반환합니다.
//     - 성공하든 실패하든 `finally`에서 `"주문 데이터 확인 끝"`을 출력합니다.
// 2. 다음 두 문자열을 `parseOrder()` 함수에 전달하고 결과를 각각
// `order1`, `order2`에 저장하세요.

function parseOrder(str) {
  try {
    return JSON.parse(str);
  } catch (error) {
    console.log(`주문 읽기 실패: ${error.name}`);
    return null;
  } finally {
    console.log("주문 데이터 확인 끝");
  }
}

const text1 = '{"menu":"카페라떼","qty":2,"customer":{"name":"김칸트"}}';
const text2 = "{menu: 카페라떼}";

const order1 = parseOrder(text1);
const order2 = parseOrder(text2);

// 4-2. 옵셔널 체이닝과 널 병합

console.log(order1?.customer?.name ?? "비회원");
console.log(order1?.customer?.phone ?? "연락처 없음");
console.log(order2?.menu ?? "주문 없음");

// 4-3. throw new error

function usePoint(point, price) {
  if (price > point) throw new Error("포인트가 부족합니다.");
  else {
    console.log(`남은 포인트 : ${point - price}P`);
    return point - price;
  }
}

try {
  usePoint(10000, 4500);
} catch (error) {
  console.log(`결제 실패: ${error.message}`);
}

try {
  usePoint(5500, 9000);
} catch (error) {
  console.log(`결제 실패: ${error.message}`);
}
