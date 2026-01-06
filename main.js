
/**
 * Валидирует поле имени
 * @param {string} name - Имя для валидации
 * @returns {boolean} - Результат валидации
 */
function validateName(name) {
    const MIN_NAME_LENGTH = 3;
    return name.trim().length >= MIN_NAME_LENGTH;
}

/**
 * Отправляет данные формы на сервер
 * @param {Object} formData - Данные формы
 * @returns {Promise} - Промис с ответом сервера
 */
async function submitFormData(formData) {
    try {
        const response = await fetch('/api/submit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        return await response.json();
    } catch (error) {
        console.error('Form submission failed:', error);
        throw error;
    }
}

/**
 * Обновляет статус на странице
 * @param {string} message - Сообщение для отображения
 * @param {string} type - Тип сообщения ('success' или 'error')
 */
function updateStatus(message, type = 'success') {
    const statusElement = document.querySelector('.status');
    statusElement.textContent = message;
    statusElement.className = `status status--${type}`;
}

async function handleFormSubmission(event) {
    event.preventDefault();
    
    const formData = {
        name: document.getElementById('name-field').value,
        email: document.getElementById('email-field').value
    };
    
    if (!validateName(formData.name)) {
        updateStatus('Name must be at least 3 characters', 'error');
        return;
    }
    
    updateStatus('Submitting...', 'info');
    
    try {
        const result = await submitFormData(formData);
        updateStatus('Successfully submitted!', 'success');
        console.log('Server response:', result);
    } catch (error) {
        updateStatus('Submission failed. Please try again.', 'error');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const submitButton = document.querySelector('.js-submit-btn');
    if (submitButton) {
        submitButton.addEventListener('click', handleFormSubmission);
    }
});