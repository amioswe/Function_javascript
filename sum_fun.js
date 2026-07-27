function number(array){

console.log('Array of number:',array);

let sum=0;

for(const add of array){

    sum=sum + add;

}

return sum;

}
 const arr=[12,43,54,64,88];
const result=number(arr)
console.log('The  final result of',result);