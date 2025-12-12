// const zcit=["mumbai","chennai","delhi","kolkata"];
// console.log(zcit);
// for(let i of zcit){
// console.log(i);}
// zcit.push("nasik","nagpur");
// console.log(zcit);
// zcit.pop("nagpur");
// console.log(zcit);
// // zcit.unshift("lucknow");
// zcit.shift("kolkata");
// console.log(zcit .toString())
// const zarr=[20,30,40,50,60];
// console.log(zarr);
// const arr1=[];
// arr1[0]=1;
// arr1[1]=2;
// // arr1[2]=3;
// console.log(arr1);

// const arr2=new Array(100,200,300);
// console.log(arr2);
// arr2[1]=80;
// console.log(arr2);
// const zcit=["mumbai","chennai","kolkata","delhi"];
// const mcit=zcit.slice(1,3);
// console.log(mcit);
// // console.log(zcit[0]);

// console.log(zcit[zcit.length -1]);

// function abc()
// {
//     console.log("function called");
//     xyz();
// }
// abc();
// function xyz(){
//     console.log("function calling other function");
// }


function abc()
{
    console.log(" 1st function called");
    let a=10;
    let b=20;
    xyz(a,b);
}
function xyz(x,y)
{
    console.log("2nd function");
    let z=x+y;
    dispa(z);
}
function dispa(c)
{
    console.log("answer is ",c);
}
abc();
