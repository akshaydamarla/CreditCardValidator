//logic
const submit = document.getElementById("submit");
const value = document.getElementById("inp");
const output = document.getElementById("output");
let a = new Array(16).fill(0);
let num,r,s=0,tot=0;

submit.onclick = function(){
    s=0,tot=0;
    num=Number(value.value);
    //console.log(num);
    for(let i=15;i>=0;i--){
    a[i]=parseInt(num%10);
    num=Math.floor(num / 10);
}

for(let i=0;i<15;i=i+2){
   let ad = a[i]*2;
   if(ad>9){
    while(ad>0){
        r=ad%10;
        s=s+r;
        ad=Math.floor(ad/10);
    }
    ad=s;
    s=0;
   }
   if(ad>9){
    while(ad>0){
        r=ad%10;
        s=s+r;
        ad=Math.floor(ad/10);
    }
    ad=s;
    s=0;
   }
   a[i]=ad;
}
console.log(a);
for(let i=0;i<16;i++){
tot+=a[i];
}
console.log(tot);
if(tot%10==0){
    output.textContent=`HOOORay 🥳! Valid Card!`
    output.style.color = "green";
    console.log("Valid Card!");
}else{
    output.textContent=`😅 Invalid Card!`
    console.log("Invalid Card!");
    output.style.color = "red";
}

}

