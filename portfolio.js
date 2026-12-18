const navItems = document.querySelectorAll('#header-list li');

navItems.forEach(item => {
    item.style.cursor = 'pointer';
    
    item.addEventListener('click', () => {
        const targetClass = item.getAttribute('data-target');
        const targetSection = document.querySelector(`.${targetClass}`);
        
        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
});
const hireMebtn = document.getElementById('hire-me-btn');
if(hireMebtn){
    hireMebtn.style.cursor='pointer';
    hireMebtn.addEventListener('click', ()=>{
        const contactSection = document.querySelector('.contact-container');
        if(contactSection){
            contactSection.scrollIntoView({behavior: 'smooth'});
        }
    });
}