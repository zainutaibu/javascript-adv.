// const zcit=["mumbai","kolkata","chennai","lucknow"];
// const zarr=[20,30,40,50,60];
// zcit.forEach(function cit(val)
// {
//     console.log(val.toUpperCase());
// }
// );
// let g=0;
// zarr.forEach((val)=>
// {
//     if(val>g)
//     {
//         g=val;
//     }
//     console.log(val);
// }
// );
// console.log("greater value is",g);

const zarr1=[9,7,1,2,8];
// zarr1.forEach(
//     (val) =>
//     {
//         console.log(val*val);
//     }
// );

// const z=zarr1.map(
//     (val,idx)=>
//     {
//         // console.log(val,idx); 
//         return val;
//     }
// );

// console.log(z);


// const z=zarr1.reduce(
//     (prev,cur)=>
//     {
//         return prev+cur;
//     }
// );
// console.log(z);


const z=zarr1.filter(
    (val)=>
    {
        return val % 2 === 0;
    }
);
console.log(z);