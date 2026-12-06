// 도전 과제

const url = "https://jsonplaceholder.typicode.com/todos/1";

async function main(url) {
  const response = await fetch(url);
  const jsRespons = await response.json();
  console.log(`title : ${jsRespons.title}, completed : ${jsRespons.completed}`);
}

main(url);
