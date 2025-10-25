import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";


let who = ['The dog', 'An alien', 'The president', 'My wife', 'My boss'];
let action = ['ate', 'peed', 'abducted', 'broke', 'burned', 'sold'];
let what = ['my homework', 'my phone', 'the car', 'my keys', 'the guitar'];
let when = ['before the apocalipsis', 'when I was sleeping', 'while I was exercising', 'during my lunch', 'during the war'];


const randomItem = arr => arr[Math.floor(Math.random() * arr.length)];

window.onload = function() {
  //write your code here
  //console.log("Hello Rigo from the console!");

  document.querySelector('#excuse').innerHTML = `${randomItem(who)} ${randomItem(action)} ${randomItem(what)} ${randomItem(when)}`;
};
