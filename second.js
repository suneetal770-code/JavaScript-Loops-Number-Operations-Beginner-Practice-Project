for ( a = 1; a <= 10; a++){
    console.log(a);
}

let c =0
for (b = 1; b <= 10; b++){
    c = b + c;
}
console.log(c)

let d = 10;
while (d >= 1){
    console.log(d);
    d--;
}

let e = 2;
while (e <= 20){
    console.log(e);
    e+=2;
}

let f = 1;
do{
    console.log(5*f);
    f++;
}
while(f <= 10)

let num = 1234;
let sum = 0;
do{
    let g = num % 10;
    sum = sum + g;
    num = Math.floor(num/10);
}
while(num > 0);
console.log(sum);