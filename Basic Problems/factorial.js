let n = 1;
if(n==0 || n==1){
    console.log(1);
}

let fact=1;
for(let i=1; i<=n; i++){
    fact*=i;
}
console.log(fact);