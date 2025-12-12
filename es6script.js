// let arr = [ 3,4,5,6,7,8,9,1,2];
// console.log("maximum no.is", Math.max(...arr));
// console.log("minimum no.is", Math.min(...arr));

//  const arr1 = [1,2,3];
//  const arr2 = [4,5,7];
//  const arr3 = [...arr1,...arr2];
//  console.log(arr3);



//  function zai (b,c,d,...other){
//     console.log(other[1]);
//     return b+c+d
//  }
//  z =zai(3,6,9,7,4);
//  console.log("answer is",z);


//  function sum (...args) {
//     let sum = 0;
//     for (let ag of args)sum  += ag;
//     return sum;
//  }

//  let x= sum(7,9,5,8,2,4,10,23);
//  console.log("sum is",x);

// const person ={
//     firstname : "zainab",
//     lastname :"khan",
//     age : 28,
// };

// let id=Symbol('id');
// person[id]=6369;
// console.log(person[id]);

// let {firstname,age} = person;
// console.log(firstname + "age is",age);


// const fruits = ["apple","orange","banana","mango"];

// let[fruit1, fruit2] = fruits;
// console.log(fruit1,fruit2);



//Default argument

function zai(a,b=79)
{
    console.log(a+b);
}
zai(19);