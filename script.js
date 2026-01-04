const petalsGroup = document.getElementById("petals");
const COUNT = 14;

for(let i=0;i<COUNT;i++){
  const petal = document.createElementNS("http://www.w3.org/2000/svg","path");
  petal.setAttribute("d",
    "M0 -15 C35 -90 45 -160 0 -220 C-45 -160 -35 -90 0 -15"
  );
  petal.setAttribute("fill","url(#petalGrad)");
  petal.setAttribute("filter","url(#glow)");
  petal.style.transformOrigin = "center bottom";
  petal.style.transform = `rotate(${i*(360/COUNT)}deg) scaleY(0)`;
  petalsGroup.appendChild(petal);

  setTimeout(()=>{
    petal.animate([
      {transform:`rotate(${i*(360/COUNT)}deg) scaleY(0)`},
      {transform:`rotate(${i*(360/COUNT)}deg) scaleY(1)`}
    ],{
      duration:1400,
      easing:"cubic-bezier(.22,.61,.36,1)",
      fill:"forwards"
    });
  }, i*120);
}

/* nefes efekti */
let s=1,d=1;
setInterval(()=>{
  s+=d*0.0015;
  if(s>1.03||s<0.97)d*=-1;
  document.getElementById("flower").style.transform=`scale(${s})`;
},40);
