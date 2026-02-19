
//  Ways to print in java Script 

// const { createElement } = require("react");

// 1.alert("me")

// document.write(" This is documnet wriite ")

//  2.This is basically known as console API


/*console.warn("this is the warning")
console.error("this is an error")
console.log("Hello world", 4 + 6, "Another log");*/


// 3.Variables in java script

// What are variables in java script ???
//    ^   ^    ^      ^
// ANS : to store values 

var num1=34;
var num2=44;
// console.log(num1 + num2);

// 4.DATA TYPES 

// string
var str=" this is the sting ";
var str2='this is the string 2';

// Numbers
var num3=455;
var num4=456.789;

// object just like Dic in the python
var marks={
    kashif:89,
    muhammad:88,
    latif:77
}

// Booleans as well
var a=true;
var b=false;
// console.log(a,b);


// var und = undefined;
var und;
// console.log(und)

var n = null;
// console.log(n)

// there are 2 kinds types of data types  in JAVA SCRIPT
// 1. primituve types: undefined, null, numeber, string boolean, symbol
// 2. reference data type : Arrays, Objects 

// Arrays
var arr=[1,2,3,4,"Kashif",6]

// Operators  in java Script

// var a=34;
// var b=56;

// console.log(" The value of the sum =..", a+b)
// console.log(" The value of the Subtractions =..", a-b)
// console.log(" The value of the Multiply =..", a*b)
// console.log(" The value of the Divide =..", a/b)


// Assignments operators 
// var c=b;
// c=c+2;
// console.log(c);

// Comparison operators
var x=78;
var y=90;
// console.log(x<=y)
// console.log(x==y);
// console.log(x>=y);
// console.log (x!=y);

// logical operators 

// console.log(true && true);
// console.log(true && false);
// console.log(false && true);
// console.log (false && false);

// console.log(true || true);
// console.log(true || false);
// console.log(false || true);
// console.log (false || false);

// console.log(!true)
// console.log(!false)


// Functions in java Script

// Dry= Do not repeat

// function sum(a,b)
// {
//     return a+b
// }

// up=sum(3,2);
// console.log(up)
// function sum(a,b){
//     return a+b
// }

// d=sum(1,3);
// console.log(d)

// c=avg(2,3);

// console.log(c)

// conditionals 
// var age=16;
// if(age > 18)
// {
//     console.log(" you are greater then 18");
// }
// else{
//     console.log(" you are under the age of the 18 years old ..")
// }

// var age=13;
// if(age >=32)
// {
//     console.log(" You are greater then 30")
// }
// else if ( a>= 22)
// {
//     console.log(" your are greater then 20")
// }
// else if (a>8)
// {
//     console.log("you are grater then 15")
// }
// else 
// {
//     console.log (" ypu are the greatre then all or the smaller then all ")
// }

var arr=[1,2,3,4,5,6,7,8,9,10]
// for ( var i=0; i<arr.length; i++)
// {
//     console.log(arr[i])
// }

//  Another kind of the loop as just like the for loop
// arr.forEach(function(a)   
// {
//     console.log(a);
// })

// constent are also lying in the java script so that syntax s looks like this
// const ac=0;

// let j=0;
// while(j<arr.length){
//     console.log(arr[j]);
//     j++;
// }
// do{
//     console.log(arr[j]);
//     j++;
// }while(j< arr.length);

// for(let i=0; i<arr.length; i++)
// {
//     if(i==2)
//     {
//         // break;
//         continue;
//     }
//     console.log(arr[i])
// }


// we have some array methods as well

let marr=["fan","kashif",34,56,56.8,true];
// console.log(marr.length)

// marr.pop(); POP the last digit of the array
// console.log(marr)

// marr.push("Afiiii")
// marr.shift();
// marr.unshift("harry");  Basically this will move the element you want to add in the array at the first place or u can say that AT the first index
// let newarr=marr.unshift("HARRY");
// console.log(newarr)
// console.log(marr)
//  console.log(marr.toString());  it basically convert the whole array in the string 

// let jarr=[2,3,6,7,5,8,9,1,0,10]
// console.log(jarr.sort())  this wil sort an array 


// There are many methods of the string as just like Array

// let mystr="Hello my name is muhammad kashif kashif latif"
// console.log(mystr.length);
// console.log(mystr.toLowerCase())  Convert to lower case all the strings
// console.log(mystr.toUpperCase())  convert the string to the upper case letter case
// console.log(mystr.includes("muhammad")) willsee the word whether include in the the given string or not 
// console.log(mystr.indexOf("kashif"))    will the index of the word youhave given in the ()
// console.log(mystr.lastIndexOf("kashif")) will see he last index of the word if suppose they are repeated 
// console.log(mystr.slice(0,5))  will trip the number and start the numbers to prit according to te given index to the 2 nd given index 
// o=mystr.replace("kashif","Akash")
// console.log(o)


// let mydate= new Date();
// console.log(mydate.getTime());
// console.log(mydate.getDate());
// console.log(mydate.getFullYear());
// console.log(mydate.getHours());
// console.log(mydate.getMinutes());
// console.log(mydate.getMilliseconds());
// console.log(mydate.getDay());

// Now we wiill talk about the DOM manipulation it basically stands for the document Object model

// let am=document.getElementById('click');
// console.log(am)
// let lam=document.getElementsByClassName('container');
// console.log(lam)
// lam[0].style.background="blue";
// lam[0].classList.add("bg")
// lam[0].classList.add("text-success")
// console.log(lam.innerHTML);
// console.log(lam.innerText);

// console.log(lam[0].innerHTML);
// console.log(lam[0].innerText);

// tn=document.getElementsByTagName('div');
// console.log(tn);
// createdelement=document.createElement('p');
// createdelement.innerText="this is the created paragraph";
// tn[0].appendChild(createdelement);

// createdElement2=document.createElement('b'); 
// createdElement2.innerText="this is the created paragraph in the bold format"; 
// tn[0].replaceChild(createdElement2, createdelement)  
// removechild(element);  

// discription
// this will create another elment in the field 
// insertion of the text
// it will replace the child
// will remove the all the elements 

// there are many kinds of the domain as well n the DOM like property
// document.scripts
// document.domain
// document.URL
// document.title
// document.links
// document.images

// Selecting using query selection
// se=document.querySelector('.container')
// console.log(se)   will return and give the query of the current slected from the HTML

// fse=document.querySelectorAll('.container')
// console.log(fse)   it wil return all the selector


function clicked(){
    console.log("the button was clicked ")
    console.log(EventCounts)  
}


// discription
// According to this function will be liked to HTML file as will
// run when the click me will be clicked it will be displayed the 
// the as the mouse cursur was clicked()

// window.onload=function (){
//     console.log('the dcument was loaded successfully')
// }

// Now Events in java Script

// firstcontainer.addEventListener('click', function(){  
//     document.querySelectorAll('.container')[1].innerHTML="<b> we have been bold on the clicked </b>" 
//     console.log("click on the div container");
// })

// firstcontainer.addEventListener('mouseover', function()
// {
//     console.log(' dragging on the f***g Mouse')
// })

// firstcontainer.addEventListener('mouseout', function()
// {
//     console.log('Mouse bahar aa gia')
// })

// let prehtml=document.querySelectorAll('.container')[1].innerHTML;
// firstcontainer.addEventListener('mouseup', function()
// {
//     document.querySelectorAll('.container')[1].innerHTML=prehtml;
//     console.log('Mouse up and clicked on the f*** container brother ... ')
// })

// firstcontainer.addEventListener('mousedown', function()
// {
//     document.querySelectorAll('.container')[1].innerHTML="<b> we have been clicked </b>"
//     console.log('Mouse down and clicked on the f*** container brother ... ')
//     console.log("mouse have been clicked on the container..")
// })

// discription
// the opertaion thatis happenin in the web like
// clicking something 
// or dragging the mouse cursur 

// 8.setTimeout and setInterval
// logkro=()=>{
//     document.querySelectorAll('.container')[1].innerHTML="<b> set time out interval is this </b>"
//     console.log(" I am your log")
// }

// setTimeout(logkro,2000);
// setInterval(logkro,1000) for continous repition we use set intervals
// clr=setInterval(logkro,2000) 

// (use clearInterval(clr) give the set in terval in the section /clearTimeout to cancel setInterval/settings)
// basicaally for the stop of the set interval

// 9.Arrow function

// The defait way fru writing the function si this 
//  1. function summ(a,b){
//     return a+b;
//     }

// But we can also write the function in this way as well that
// 2.summ =(a,b) =>{
//     return a+b;
// }


// 10. Local storage
// localStorage.setItem('name','setItems')
// localStorage
// localStorage.setItem('kashif','portfolio')
// localStorage.clear();
// localStorage.getItem('name')
// localStorage.removeItem('name');


// 11. JSON (java script open notation) wel it is used for data transport it is the main common thing use in all languages
// obj={name:"harry",length:1,a:{"kashif":4}}
// jso=JSON.stringify(obj);
// console.log(jso)
// console.log(typeof(jso))

// pared=JSON.parse(`{"name":"harry","length":1,"a":{"kashif":4}}`)
// console.log(pared);

// tempelates literals

//  a=34;
// console.log(`the number is =${a}`)
