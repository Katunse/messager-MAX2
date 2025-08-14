let currentContact = null;
const localMessagesKey = 'messages'; // Ключевое имя для локального хранилища

// Выбор контакта
function selectContact(contactElement) {
    document.querySelectorAll("#contacts-list li").forEach(li => li.classList.remove("active"));
    contactElement.classList.add("active");
    currentContact = contactElement.dataset.id;
    loadMessages(currentContact);
    updateHeader(contactElement.textContent);
}

// Загрузка сообщений текущего контакта
function loadMessages(contactId) {
    const storedMessages = JSON.parse(localStorage.getItem(localMessagesKey)) || {};
    const messagesForContact = storedMessages[contactId] || [];
    renderMessages(messagesForContact);
}

// Рендер существующих сообщений
function renderMessages(messages) {
    const chatWindow = document.getElementById('messages');
    chatWindow.innerHTML = '';
    messages.forEach((msg, idx) => {
        const div = document.createElement('div');
        div.className = msg.isOutgoing ? 'outgoing-message' : 'incoming-message';
        div.textContent = `${msg.sender}: ${msg.content}`;
        chatWindow.appendChild(div);
    });
    scrollToBottom();
}



// Отправка сообщения
document.getElementById('send-message-form').addEventListener('submit', event => {
    event.preventDefault();
    const newMessageInput = document.getElementById('new-message-input');
    const messageText = newMessageInput.value.trim();
    if (!currentContact || !messageText) return;

    const now = new Date();
    const newMessage = {
        sender: 'Me',
        content: messageText,
        timestamp: now.toLocaleString(),
        isOutgoing: true
    };

    saveAndRenderMessage(newMessage);
    newMessageInput.value = '';
});

// Сохранение сообщения и обновление чата
function saveAndRenderMessage(newMessage) {
    const storedMessages = JSON.parse(localStorage.getItem(localMessagesKey)) || {};
    const messagesForCurrentContact = storedMessages[currentContact] || [];
    messagesForCurrentContact.push(newMessage);
    storedMessages[currentContact] = messagesForCurrentContact;
    localStorage.setItem(localMessagesKey, JSON.stringify(storedMessages));
    renderMessages(messagesForCurrentContact);
    scrollToBottom();
}

// Обновление заголовка чата
function updateHeader(name) {
    document.getElementById('contact-name').innerText = name;
}

// Прокрутка окна сообщений вниз
function scrollToBottom() {
    const messagesDiv = document.getElementById('messages');
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

// Инициализация (выбор первого контакта)
window.onload = () => {
    const firstContact = document.querySelector("#contacts-list li");
    if(firstContact) selectContact(firstContact);
};