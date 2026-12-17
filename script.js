function func(first){
    let result = first
    
    function sum(number){
        result += number

        return sum
    }
    
    sum[Symbol.toPrimitive] = () => result
    return sum
    
}

console.log(`${func(1)(3)(5)}`)
console.log(func(1)(3)(5) + 1)
console.log(func(1)(3)(5) / 2)
console.log(func(1)(3)(5) * 0)

const str = "one.two.three.four.five";

const arr = str.split(".")
const result = {};
let current = result;

for (let i = 0; i < arr.length; i++) {
    current[arr[i]] = {}
    current = current[arr[i]] 

}

console.log(result);