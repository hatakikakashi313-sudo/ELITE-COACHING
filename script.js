// script.js

function handleInscription(event) {
    event.preventDefault(); // منع إعادة تحميل الصفحة

    const name = document.getElementById('name').value;
    const programme = document.getElementById('programme').value;

    if (name && programme) {
        alert(`Thank you, ${name}! We have received your registration for ${programme}. We will contact you soon.`);
        
        // إعادة تعيين النموذج
        event.target.reset();
    }
}