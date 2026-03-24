//DAVOMI
// isArray - uzatilgan parametrning arraymi yoki yo'qligini tekshiradi
const nums = [1,2,3,4,5,6,7,8,9,10]
console.log(Array.isArray(fruits)); //true
console.log(Array.isArray(nums)); //false

// forEach - arrayni har bir elementi ustida amal bajarish
fruits.forEach(el => {
    console.log(el.toUpperCase());
    
})
nums.forEach(el => {
    console.log(Math.pow(el,2));
    
})
//filter // boolean
nums.filter(el => console.log(el > 5))



const toq_sonlar = []
const juft_sonlar = []
nums.forEach(el => {
    if(el %  2 == 1) {
        toq_sonlar.push(el)
    } else {
        juft_sonlar.push(el)
    }
})
