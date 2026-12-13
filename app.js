const title=document.querySelectorAll('h1')
const text=document.querySelectorAll('.text')
const hi=document.querySelector('#h1')


//innerText, innerHTML, textContent
title[1].innerHTML="<i>My students<i/>"

text[0].style.color="red"
text[0].style.backgroundColor="grey"
text[0].innerHTML="I m a new text Hello"
console.log(text[0]);

