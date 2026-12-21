const list = [
  {
    name: "Chinh",
    age: 19,
    class: "cntt04",
  },
  {
    name: "son",
    age: 19,
    class: "ktpm02",
  },
  {
    name: "hoang",
    age: 19,
    class: "attt01",
  },
  {
    name: "Thu",
    age: 19,
    class: "httt02",
  },
  {
    name: "Duong",
    age: 19,
    class: "httt02",
  },
];
console.log(list);
console.log("Bai 1");
const number = 0;
console.log(number);
if (number % 2 === 0 || number === 0) console.log("So Chan");
else console.log("So le");
console.log("Bai 2");
const numbers = 8;
console.log(numbers);
if (numbers >= 0 && numbers <= 10) console.log("Hop le");
else console.log("Khong Hop Le");
console.log("Bai 3");
const n = 10;
console.log(n);
let sum = 0;
for (let i = 1; i <= n; i++) {
  sum += i;
}
console.log("Tong bang " + sum);
console.log("Bai 4");
const bn = 8;
console.log(bn);
for (let i = 1; i <= 10; i++) {
  console.log(bn + " x " + i + " = " + bn * i);
}
console.log("Bai 5");
for (let i = 1; i <= 20; i++) {
  if (i % 3 === 0) continue;
  else if (i === 16) break;
  else console.log(i);
}
const suum = (a, b) => a * b;
const ngay = new Date();
console.log("Date: ", { ngay });
let numbersss = [1, 2, 3, 4, 5, 6, 7];
let numbernew = [...numbersss];
numbernew.pop();
console.log(numbernew);
console.log(numbersss);
numbernew.unshift(1, 2, 23, 4);
console.log(numbernew.join("xxxxxxxxxxxx"));
let numberss = [1, 2, 3, 4, 5];

numberss.forEach((item, index, arr) => {
  console.log(item);
  console.log(index);
  console.log(arr);
});
