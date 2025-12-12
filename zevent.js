// let bt1 = document.querySelector("#bt1")
// bt1.onclick = (evt) =>{
//     console.log(evt);
//     console.log(evt.type);
//     console.log(evt.target);
//     console.log(evt.clientY);
//     console.log(evt.clientX)
// let bt2 = document.querySelector("#bt2");
// bt2.onfocus = () =>
// {
//     console.log('thanks');
// }

// let d1 = document.querySelector("#div1");
// d1.onkeypress = () =>
// {
//     console.log("mouse is over the box");
// }
// let btn1 = document.querySelector("#bt1")
// btn1.addEventListener('click',(evt) =>{
//     console.log(evt);
//     console.log(evt.type);
//     console.log(evt.target);
// });

// let btn1 = document.querySelector("#bt1")
// btn1.addEventListener("click",() =>{
//  console.log( '1 time click');   
// });

// btn1.addEventListener("click",() =>{
//  console.log( '2 time click');   
// });
// btn1.addEventListener("click",() =>{
//  console.log( '3 time click');   
// });
// btn1.addEventListener("click",zb3);

// btn1.addEventListener("click",() =>{
//  console.log( '4 time click');   
// });

// btn1.removeEventListener("click",zb3);

// function toggleMode() {
//       const body = document.body;
//       const modeText = document.getElementById("modeText");
//       const button = document.querySelector("button");
//     }


// const student = {
//     fname: "zainab ali",
//     marks: 90,
//     printmarks: function (){
//         console.log("full name =", this.fname);
//     }
// };
// student.printmarks();
// let arr = ['apple','mango','pineapples'];



 const employee = {
    calctax() {
        console.log("tax rate is 10%");
    }
 };
 const zainab = {
    salary:50000,
 };
 zainab.__proto__=employee
