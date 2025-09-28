
AOS.init();
document.addEventListener('DOMContentLoaded',()=>{
  const contactForm=document.getElementById('contactForm');
  if(contactForm){ contactForm.addEventListener('submit',e=>{ e.preventDefault(); alert('Mesajınız alındı!'); contactForm.reset(); }); }
  const paymentForm=document.getElementById('paymentForm');
  if(paymentForm){ paymentForm.addEventListener('submit',e=>{ e.preventDefault(); var modal=new bootstrap.Modal(document.getElementById('thanksModal')); modal.show(); paymentForm.reset(); }); }
});
