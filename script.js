function goToPage(n){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.getElementById('page'+n).classList.add('active');
  if(n===2) startCuteness();
}

function startCuteness(){
  let i=0;
  let interval=setInterval(()=>{
    i++;
    percent.innerText=i+"%";
    bar.style.width=(i/130*100)+"%";

    if(i>=130){
      clearInterval(interval);
      status.innerText="⚠ Warning: Too Cute To Handle";
      setTimeout(()=>goToPage(3),2000);
    }
  },30);
}

function reveal(el){
  el.innerHTML = el.querySelector('span').innerText;
}

function openLetter(){
  const text = 
`I just wanted to tell you something...

You really are special in a way that's hard to explain.

There's a softness in the way you talk,
a sweetness in the way you smile,
and something genuine about you
that just feels good to be around.

You don’t try to be anything extra.
You are just you,
and that’s what makes you so lovely.`;

  let i=0;
  letterText.innerText="";
  let typing=setInterval(()=>{
    letterText.innerText += text.charAt(i);
    i++;
    if(i>=text.length){
      clearInterval(typing);
      moreBtn.style.display="inline-block";
    }
  },40);
}
