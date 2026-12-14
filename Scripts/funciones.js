const EmailJS_Public_Key = 'cH1KfrEJgPn4xRr5a';
const EmailJS_Service_ID = 'service_bkeqan5';
const EmailJS_Template_ID = 'template_8fk7nbi';

emailjs.init({
    publicKey: EmailJS_Public_Key,
    limitRate: { throttle: 10000 }
});

function guardarMensaje(form){
    const datos = new FormData(form);
    return{
        name: datos.get('name').trim(),
        email: datos.get('email').trim(),
        subject: datos.get('subject').trim(),
        message: datos.get('message').trim(),
        time:    new Date().toLocaleString('es-AR')
    }
}

function mostrarEstado(texto, esError = false){
    const estado = document.getElementById('estado-form');
    estado.textContent = texto;
    estado.classList.toggle('error', esError);
}

async function enviarMensaje(evento){
    evento.preventDefault(); 

    const form = evento.currentTarget;
    const boton = form.querySelector('button');
    const datos = guardarMensaje(form);

    boton.disabled = true;
    mostrarEstado('Enviando...');

    try{
        await emailjs.send(EmailJS_Service_ID, EmailJS_Template_ID, datos);
        form.reset();
        mostrarEstado('¡Mensaje enviado! Te respondo a la brevedad');
    }
    catch(error){
        console.error('Error al enviar', error);
    }
    finally{
        boton.disabled = false;
    }
}

const formContacto = document.getElementById('form-contacto');

if(formContacto){                                
    formContacto.addEventListener('submit', enviarMensaje);
}