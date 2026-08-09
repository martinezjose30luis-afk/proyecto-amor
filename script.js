// Archivo preparado a partir del JavaScript enviado.
// IMPORTANTE: el código original recibido en el chat estaba cortado al final,
// por lo que esta versión contiene una interacción básica funcional para poder probar la página.
document.addEventListener('DOMContentLoaded',()=>{
 const yes=document.getElementById('yesBtn'), no=document.getElementById('noBtn'), q=document.getElementById('question-screen'), c=document.getElementById('climax-screen'), canvas=document.getElementById('c'), letter=document.getElementById('letter-overlay'), box=document.getElementById('letter-box'), env=document.getElementById('envelope-trigger'), close=document.getElementById('closeBtn'), text=document.getElementById('letter-text'), sig=document.getElementById('letter-signature'), music=document.getElementById('bgMusic');
 no.addEventListener('mouseenter',()=>{no.style.position='fixed';no.style.left=Math.max(10,Math.random()*(innerWidth-no.offsetWidth-20))+'px';no.style.top=Math.max(10,Math.random()*(innerHeight-no.offsetHeight-20))+'px';});
 no.addEventListener('touchstart',e=>{e.preventDefault();no.dispatchEvent(new Event('mouseenter'));});
 yes.addEventListener('click',()=>{music.play().catch(()=>{});q.style.display='none';c.classList.remove('hidden-state');canvas.classList.remove('hidden-state');env.style.transform='scale(1)';document.getElementById('love-bg-text').style.opacity='1';});
 env.addEventListener('click',()=>{letter.classList.remove('hidden-state');box.style.transform='scale(1)';text.textContent='You make my world brighter just by being in it. Every smile you share, every laugh we have, and every tiny moment with you is something I treasure. I am so incredibly lucky to have you in my life. ❤️';sig.style.opacity='1';});
 close.addEventListener('click',()=>{letter.classList.add('hidden-state');});
});
