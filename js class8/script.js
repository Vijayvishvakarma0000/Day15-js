// this keyword-
// lexical context wrapping ? me bhi this keyw word ki help se bhi me pur i proeert ko access kar sakt ahu 
// Shallow copy
// Deep copy

// this  keyword byy default window object ko refer karta he 
// console.log(this);
// function getUser (){
//     console.log(this);  //  this second case2
// }
// getUser();

// new getUser();   // this is 3rd case  its output is {} empty object

// let obj={
//     age:23,
//     fname:"rampyare",
//     data: function(){
//         console.log(this)
//     }

    
// }
// obj.data();


// let obj={
//     age:23,
//     fname:"rampyare",
//     data: function(){
//         console.log(this);
      
//         } 
// }
// obj.data();

// const arrow =()=>{       //  yaha par hamesh arrow function me window object hi show karega 

//     console.log(this)
// }
// arrow();


// let obj={
//     age:23,
//     fname:"rampyare",
//     data: function(){
//        function data1()  // is walae case me bhi mujhe windwo milega 
// {
//     console.log(this)
// }     
//  data1();
// }
     
//         } 

// obj.data();


//(1)
// Normal case 
// console.log(this);                         (1)isme Window object show karega 
//(2)
// 'use strict'                               // jab ham use strict ka use karte he tab us case me undefined show karega
// function test() {
//   console.log(this);                     //  (2)Normal function ke case me bhi ye window object hi dega 
// }
// test();
//(3)
// object method 

// const obj = {
//   name: "Vijay",
//   show: function() {
//     console.log(this);                   // is case me ye onject ko show karega 
//   }
// };
// obj.show();

// (4)  Arrow Function inside Object

// const obj = {
//   name: "Vijay",
//   show: () => {
//     console.log(this);                  // is case me bhi window hi show karega 
//   }
// };
// obj.show();

//(5)  Constructor Function (new ke sath)

// function Car(model) {
//   this.model = model;
//   console.log(this);                    // ye cunstructor vala case he is case me ye only usi object ko refer karega jis obj ke sath new key word ka use kiya gaya he 
// }
// new Car("Toyota");


// (Shallow copy):-  1. equal method 2. assign() 3. spread(...opt)
 





//(Deep copy):-
// original object is different and different , if you make changes in duplicate object do not reflect changes in orignla object 
// orignla and duplicate object dono alag alag bante he ak dusre ka koi lena dena nahi apas me agar duplicate me changes karoge to orignal me koi changes nahi hoga 
// 

// (Edge Cases1)
// 1st passs the empty obj in the object.assign() method 

// let object2 = object.assign({}, object1)

// yaha par process ye ho rhi he ki jo men object he uska jo addresss he memory ke andar vo kabhi bhi smme nahi rahega jo bhi uske nested obj ke andar jo  bhi obj he unka address same hota he iske liye unki value change ho jati he 
//  For example let object2.userName ="yyyy";obj2 ke andar root level vala object alag address me he esse originla object ka userName change nahi hoga 
// let object2.city.pincode=452011; object2 ke andar nested level vale object same address vala he  jo original object me bhi change hoga
//  or nested vale me bhi change hoga kyo ki  memory m e inka address same he   

// (Edge cases2)
 const object2= {...object1};//usingg spread 
 object2.age=26;
 object2.city.pincode






 // object ke uppar assign method me empty object pass karte he ya aap spread operator ka use karke ak object kee property ko dusre object mem copy karte he us case me original object ke root vale level me
 //  koi changes nahi honge but nested vale object me 

