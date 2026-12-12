// let student = [];
// console.log(student);
//question2
// let student= new Array();
// console.log(student);
//question3
// let student=["mubashir"];
// console.log(student);
//question4
// let numbers=[1,2,3,4,5];
// console.log(numbers);
//question5
// let boolean=[true,false];
// console.log(boolean);
//question6
// let mixed=[1,"mubashir",true];
// console.log(mixed);
// //question7
// let qualifications=["SSC","HSC","BCS","BS","BCOM","MS","M.Phil.","PhD"];
// console.log("Qualifications:" + qualifications);
// let student=["mubashir","ali","ahmed"];
// let score=[320,230,480];
// for(let i=0;i<student.length;i++){
//     document.write("score of" +student[i]+" is "+score[i]+" percentage is "+(score[i]/500*100)+"<br>");}
// let color=["red","green","blue"];
// document.write(color+"<br>");
// //add color in the starting
// let addColor=prompt("what color you want to add in the beginning");
// color.unshift(addColor);
// //add color in the end
// let addColor1=prompt("what color you want to add in the end");
// color.push(addColor1);
// document.write(color+"<br>");
// //add color in the beginning
// let addColor2=prompt("what color you want to add in the beginning");
// color.unshift(addColor2);
// document.write(color+"<br>");
// //add color in the beginning
// let addColor3=prompt("what color you want to add in the beginning");
// color.unshift(addColor3);
// document.write(color+"<br>");
// //delete first color
// color.shift();
// document.write(color+"<br>");
// let index=+prompt("at which index you want to add color");
// let colorName=prompt("which color you want to add");
// color.splice(index,0,colorName);
// document.write(color+"<br>");
// let index1=+prompt("at which index you want to delete color");
// let deleteColor=+prompt("how many color you want to delete");
// color.splice(index1,deleteColor);
// document.write(color+"<br>");
// //question10
// let score=[320,230,480,120];
// document.write("score of students:"+score+"<br>");
// score.sort();
// document.write("ordered score of students:"+score+"<br>");
//question11
// let cities=["karachi","lahore","islamabad","quetta","peshawar"];
// let selectedCities=cities.slice(2,4);
// document.write("cities list:"+cities+"<br>");
// document.write("selected cities list:"+selectedCities+"<br>");
// //question12
// let arr=["this","is","my","cat"];
// document.write("array:"+arr+"<br>");
// let str=arr.join(" ");
// document.write("string:"+str+"<br>");
// //question13
//  let devices=["keyboard","mouse","printer","monitor"];
//  document.write("devices<br>");
//  document.write(devices+"<br>");
//  for(let i=0;i<devices.length;i++){
//      document.write("out:"+"<br>"+devices[i]+"<br>");
//  }
// //question15
// let companies=["Apple","Samsung","Motorola","Nokia","Sony","Haier"];
// document.write("<select>");
// for(let i=0;i<companies.length;i++){
//     document.write("<option>"+companies[i]+"</option>");
// }
// document.write("</select>");
//question14
let devices=["keyboard","mouse","printer","monitor"];
document.write("devices<br>");
document.write(devices+"<br>");
for(let i=devices.length-1;i>=0;i--){
    document.write("out:"+"<br>"+devices[i]+"<br>");
}
