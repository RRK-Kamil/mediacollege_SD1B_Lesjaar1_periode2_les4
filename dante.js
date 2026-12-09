console.log("hello world");
const title = document.getElementById("title");
const button = document.getElementById("button");
title.innerHTML ="hello world";
button.addEventlistener("click", function(){
alert("you clicked this button");
});

