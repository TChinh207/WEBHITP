const products = [
  {
    id: 1,
    name: "Bàn phím cơ",
    price: 1200000,
    stock: 15,
    discountCode: "SALE10",
    isFeatured: true,
  },
  {
    id: 2,
    name: "Chuột không dây",
    price: 450000,
    stock: 0,
    discountCode: "",
    isFeatured: false,
  },
  {
    id: 3,
    name: "Tai nghe chụp tai",
    price: "850000",
    stock: 8,
    discountCode: null,
    isFeatured: true,
  },
  {
    id: 4,
    name: "Lót chuột cỡ lớn",
    price: 150000,
    stock: 25,
    discountCode: "0",
    isFeatured: false,
  },
  {
    id: 5,
    name: "Giá đỡ laptop",
    price: 320000,
    stock: -2,
    discountCode: undefined,
    isFeatured: false,
  },
];
console.log("1a");
for (let i = 0; i < 5; i++) {
  console.log(products[i].name + " " + products[i].price);
}
console.log("1b");
for (let i = 0; i < 5; i++) {
  if (products[i].isFeatured === true) console.log(products[i].name);
}
console.log("1c");
for (let i = 0; i < 5; i++) {
  if (products[i].discountCode != undefined) console.log(products[i].id);
}
console.log("2a");
for (let i = 0; i < 5; i++) {
  if (products[i].stock > 0) console.log(products[i].name + " Loi du lieu");
}
console.log("2b");
for (let i = 0; i < 5; i++) {
  if (products[i].stock == 0) console.log(products[i].name + " Da Het Hang");
}
console.log("2c");
for (let i = 0; i < 5; i++) {
  const isPircenumber = typeof products[i].price === "number";
  console.log("Cac kieu gia co kieu dung ${products[i].name}");
}
console.log("3a");
let sum = 0;
for (let i = 0; i < 5; i++) {
  if(products[i].stock > 0) sum += products[i].stock;
}
console.log(sum);
console.log("3b");
let allp = 0;
for (let i = 0; i < 5; i++) {
  if(products[i].stock > 0) allp += products[i].stock*Number(products[i].price);
}
console.log(allp);