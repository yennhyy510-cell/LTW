const arr=[5,7,8,9,4,713,29]
const a1=['To an An','Dao Hoa','Hua Van','Phan Dang','Do Ha']
console.log(arr);
function isPrime(n){
    if(n<2){
        return false;
    }
    for(let i=2;i<=Math.sqrt(n);i++){
        if(n%i===0){
            return false;
        }
}
    return true;
}
let st=' Cac so nguyen to:';
for(let i of arr){
    if(isPrime(i)){
        st+=i+' ';
    }
}
console.log(st);
st=' Nguyen to';
//Cach 2
for(let i=0;i<a1.length;i++){
    if(isPrime(arr[i])){
        st+=arr[i]+' ';
    }
}
console.log(st);
arr.forEach(function(v,i){
    console.log(`vi tri: ${i} gia tri: ${v}`);
});
console.log('-------------------');
st='Nguyen to';
arr.forEach(function(v){
    if(isPrime(v)){
        st+=v+' ';
    }
});
console.log(st);
const a=[56,34,3,5,8,20]
let b= a.filter(n => n>=10 && n<=40);
console.log(b);