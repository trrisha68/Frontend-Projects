let mode=document.querySelector("i");
let currmode="light";
console.log(mode);

mode.addEventListener('click',()=> {
  if (currmode=='light'){
    currmode="dark";
    document.querySelector("body").style.backgroundColor="black";
    // document.getElementById("list").style.backgroundColor="pink";
  }
  else{
    currmode="light";
    document.querySelector("body").style.backgroundColor="white";
  }
  console.log(currmode);
})