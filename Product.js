// Câu 1
console.log("Câu 1:");
function Product(id, name, price, quantity, category, isAvailable) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.quantity = quantity;
    this.category = category;
    this.isAvailable = isAvailable;
}

// Câu 2
console.log("Câu 2:");
var products = [
    new Product('1','Chuột Máy Tính',100000,10,'Accessories',true),
    new Product('2','Cô bé quàng khăn đỏ',24000,23,'Books',true),
    new Product('3','Thám tử lừng danh Conan',30000,0,'Books',false),
    new Product('4','Laptop Gaming',33000000,2,'Accessories',true),
    new Product('5','TV',1200000,3,'Accessories',false),
    new Product('6','Điện thoại IQOO Neo10',7100000,31,'Accessories',true)
]
console.log(products);

// Câu 3
console.log("Câu 3:");
var newProducts = products.map(p => ({
    name : p.name,
    price : p.price
}));
console.log(newProducts);

// Câu 4
console.log("Câu 4:");
var filterProducts = products.filter(p => p.quantity > 0);
console.log(filterProducts);

// Câu 5
console.log("Câu 5:");
var checkProducts = products.some(p => p.price > 30000000);
console.log(checkProducts);

// Câu 6
console.log("Câu 6:");
var checkSellProducts = products
    .filter(p => p.category === "Accessories")
    .every(p => p.isAvailable);
console.log(checkSellProducts);

// Câu 7
console.log("Câu 7:");
var result = products.reduce((sum,p) => {
    return sum+p.price*p.quantity;
},0);
console.log(result + " VNĐ");

// Câu 8
console.log("Câu 8:");

for (var p of products){
    const status = p.isAvailable ? "Đang bán" : "Ngừng bán";
    const infoProduct = `${p.name} - ${p.category} - ${status}`;
    console.log(infoProduct);
}


// Câu 9 
console.log("Câu 9:");
for (let key in products[0]){
    console.log(key + ": " + products[0][key]);
}

// Câu 10
console.log("Câu 10:");
var dsProducts = products.filter(p => p.isAvailable == true && p.quantity > 0)
    .map(p => p.name)
console.log(dsProducts);