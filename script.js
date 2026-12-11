const pages = ["home","scan","profile","history","notifications"];
function showPage(name){
  if(!pages.includes(name)) return;
  document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id===`page-${name}`));
  document.querySelectorAll(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.page===name));
  window.scrollTo({top:0,behavior:"smooth"});
}
document.querySelectorAll("[data-page]").forEach(btn=>btn.addEventListener("click",()=>showPage(btn.dataset.page)));
const telegramUrl="https://t.me/Txaesan";
["openTelegram","openTelegram2","profileTelegram"].forEach(id=>{
  const el=document.getElementById(id);
  if(el) el.addEventListener("click",()=>window.open(telegramUrl,"_blank","noopener"));
});
const copyBtn=document.getElementById("copyLink");
if(copyBtn) copyBtn.addEventListener("click",async()=>{
  const feedback=document.getElementById("copyFeedback");
  try{await navigator.clipboard.writeText(telegramUrl);feedback.textContent="Tautan Telegram berhasil disalin! ♡";}
  catch(e){feedback.textContent="Salin tautan ini: "+telegramUrl;}
});
const backdrop=document.getElementById("modalBackdrop");
function closeModal(){backdrop.classList.remove("show");backdrop.setAttribute("aria-hidden","true");}
document.querySelectorAll('[data-modal="vaccine"]').forEach(btn=>btn.addEventListener("click",()=>{backdrop.classList.add("show");backdrop.setAttribute("aria-hidden","false");}));
document.getElementById("closeModal").addEventListener("click",closeModal);
document.getElementById("doneModal").addEventListener("click",closeModal);
backdrop.addEventListener("click",e=>{if(e.target===backdrop)closeModal();});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal();});
