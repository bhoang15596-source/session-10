
let money = Number(prompt('Nhập số tiền'));
console.log('Giá trị là: ' +(money*25000 ));
let exchangedMoney = money*25000;
const VND = new Intl.NumberFormat ('vi-VN', {style: 'currency',
    currency: 'VND',
});
console.log('Việt Nam đồng: ' + VND.format( exchangedMoney));
