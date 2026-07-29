
const menu = document.querySelector('.menu');
const nav = document.querySelector('.navlinks');
if(menu) menu.addEventListener('click',()=>nav.classList.toggle('open'));

const form = document.getElementById('consultationForm');
if(form){
  const numbers = {
    India:'919860243066',
    London:'447553359850',
    Ireland:'353894775244',
    USA:'447553359850'
  };
  function values(){
    const data = new FormData(form);
    return Object.fromEntries(data.entries());
  }
  document.getElementById('emailBtn').addEventListener('click',()=>{
    if(!form.reportValidity()) return;
    const d=values();
    const subject=encodeURIComponent(`Consultation enquiry — ${d.name} — ${d.location}`);
    const body=encodeURIComponent(
`Name: ${d.name}
Phone: ${d.phone}
Email: ${d.email}
Preferred office: ${d.location}
Preferred contact: ${d.method}
Preferred date/time: ${d.datetime}

Legal matter:
${d.message}`
    );
    window.location.href=`mailto:larslegalassociates@gmail.com?subject=${subject}&body=${body}`;
  });
  document.getElementById('waBtn').addEventListener('click',()=>{
    if(!form.reportValidity()) return;
    const d=values();
    const text=encodeURIComponent(
`Hello LARS Legal Associates,
I would like to request a consultation.

Name: ${d.name}
Phone: ${d.phone}
Email: ${d.email}
Preferred office: ${d.location}
Preferred contact: ${d.method}
Preferred date/time: ${d.datetime}

Legal matter:
${d.message}`
    );
    window.open(`https://wa.me/${numbers[d.location]}?text=${text}`,'_blank','noopener');
  });
}
