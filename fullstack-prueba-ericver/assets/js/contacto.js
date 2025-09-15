// Script para validación del formulario de contacto
// Agregar este código al final del HTML o en un archivo JS separado

document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('form');
    const emailInput = document.getElementById('email');
    const nameInput = document.getElementById('name');
    const messageInput = document.getElementById('message');
    
    // Función para validar email con punto después del @
    function validateEmail(email) {
        // Regex que requiere punto después del @
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    // Función para mostrar mensaje de error
    function showError(input, message) {
        // Remover mensaje de error anterior si existe
        const existingError = input.parentNode.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }
        
        // Crear nuevo mensaje de error
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message text-danger mt-1';
        errorDiv.textContent = message;
        
        // Agregar clase de error al input
        input.classList.add('is-invalid');
        
        // Insertar mensaje después del input
        input.parentNode.appendChild(errorDiv);
    }
    
    // Función para limpiar errores
    function clearError(input) {
        const existingError = input.parentNode.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }
        input.classList.remove('is-invalid');
        input.classList.add('is-valid');
    }
    
    // Validación en tiempo real para el email
    emailInput.addEventListener('input', function() {
        const email = this.value.trim();
        if (email === '') {
            this.classList.remove('is-invalid', 'is-valid');
            const existingError = this.parentNode.querySelector('.error-message');
            if (existingError) existingError.remove();
        } else if (validateEmail(email)) {
            clearError(this);
        } else {
            showError(this, 'El email debe tener un punto después del @ (ejemplo: usuario@dominio.com)');
        }
    });
    
    // Función para mostrar popup de confirmación con estilo personalizado
function showSuccessPopup() {
    // Crear el popup con los colores de tu página
    const popup = document.createElement('div');
    popup.innerHTML = `
<div class="modal fade" id="successModal" tabindex="-1" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content" style="background: #5c007a;">
            <div class="modal-header" style="background: transparent; border-bottom: 1px solid #c015b1;">
                <h5 class="modal-title" style="color: #e2eded; font-weight: bold;">
                    <i class="fas fa-check-circle me-2" style="color: #00ff88;"></i>
                    ¡Mensaje Enviado Correctamente!
                </h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close" style="filter: invert(1);"></button>
            </div>
            <div class="modal-body text-center" style="padding: 30px;">
                <p style="color: #e2eded; font-size: 1.1rem; margin-bottom: 20px;">
                    Tu mensaje ha sido enviado exitosamente.
                </p>
                <p style="color: #c015b1; margin-bottom: 0; font-weight: 500;">
                    Te responderemos a la brevedad en tu email.
                </p>
            </div>
            <div class="modal-footer" style="background: transparent; border-top: 1px solid #c015b1; justify-content: center;">
                <button type="button" class="btn" data-bs-dismiss="modal" 
                    style="background: #c015b1; 
                           color: #e2eded; 
                           border: 1px solid #e2eded; 
                           padding: 10px 30px; 
                           border-radius: 0; 
                           font-weight: bold;">
                    ¡Perfecto!
                </button>
            </div>
        </div>
    </div>
</div>
        <style>
            @keyframes bounce {
                0%, 20%, 50%, 80%, 100% {
                    transform: translateY(0);
                }
                40% {
                    transform: translateY(-10px);
                }
                60% {
                    transform: translateY(-5px);
                }
            }
        </style>
    `;
    
    // Agregar al DOM
    document.body.appendChild(popup);
    
    // Mostrar el modal
    const modal = new bootstrap.Modal(document.getElementById('successModal'));
    modal.show();
    
    // Remover del DOM cuando se cierre
    document.getElementById('successModal').addEventListener('hidden.bs.modal', function() {
        popup.remove();
    });
}
    
    // Manejar envío del formulario
    form.addEventListener('submit', function(e) {
        e.preventDefault(); // Prevenir envío normal
        
        let isValid = true;
        
        // Validar nombre
        const name = nameInput.value.trim();
        if (name === '') {
            showError(nameInput, 'El nombre es obligatorio');
            isValid = false;
        } else if (name.length < 2) {
            showError(nameInput, 'El nombre debe tener al menos 2 caracteres');
            isValid = false;
        } else {
            clearError(nameInput);
        }
        
        // Validar email
        const email = emailInput.value.trim();
        if (email === '') {
            showError(emailInput, 'El email es obligatorio');
            isValid = false;
        } else if (!validateEmail(email)) {
            showError(emailInput, 'El email debe tener un punto después del @ (ejemplo: usuario@dominio.com)');
            isValid = false;
        } else {
            clearError(emailInput);
        }
        
        // Validar mensaje
        const message = messageInput.value.trim();
        if (message === '') {
            showError(messageInput, 'El mensaje es obligatorio');
            isValid = false;
        } else if (message.length < 10) {
            showError(messageInput, 'El mensaje debe tener al menos 10 caracteres');
            isValid = false;
        } else {
            clearError(messageInput);
        }
        
        // Si todo es válido, mostrar popup y limpiar formulario
        if (isValid) {
            showSuccessPopup();
            
            // Limpiar formulario
            form.reset();
            
            // Remover clases de validación
            [nameInput, emailInput, messageInput].forEach(input => {
                input.classList.remove('is-valid', 'is-invalid');
            });
            
            // Simular envío (aquí podrías hacer una llamada AJAX real)
            console.log('Formulario enviado:', { name, email, message });
        } else {
            // Scroll al primer error
            const firstError = form.querySelector('.is-invalid');
            if (firstError) {
                firstError.scrollIntoView({ 
                    behavior: 'smooth', 
                    block: 'center' 
                });
                firstError.focus();
            }
        }
    });
    
    // Limpiar errores cuando el usuario empiece a escribir
    [nameInput, messageInput].forEach(input => {
        input.addEventListener('input', function() {
            if (this.classList.contains('is-invalid')) {
                const value = this.value.trim();
                if ((this === nameInput && value.length >= 2) || 
                    (this === messageInput && value.length >= 10)) {
                    clearError(this);
                }
            }
        });
    });
});