// chat en vivo .................

// Mostrar/Ocultar el selector de emojis
document.getElementById('emojiButton').addEventListener('click', () => {
    const emojiPicker = document.getElementById('emojiPicker');
    emojiPicker.style.display = emojiPicker.style.display === 'block' ? 'none' : 'block';
});

// Agregar emoji al campo de entrada
document.getElementById('emojiPicker').addEventListener('click', (e) => {
    if (e.target.tagName === 'SPAN') {
        const emoji = e.target.textContent;
        const chatInput = document.getElementById('chat-input');
        chatInput.value += emoji;
        chatInput.focus();
        document.getElementById('emojiPicker').style.display = 'none';
    }
});

// Cerrar el selector si se hace clic fuera
document.addEventListener('click', (e) => {
    const emojiPicker = document.getElementById('emojiPicker');
    if (!emojiPicker.contains(e.target) && e.target.id !== 'emojiButton') {
        emojiPicker.style.display = 'none';
    }
});

// Configuración de Firebase
const firebaseConfig = {
    apiKey: "AIzaSyATSV6O5u6Wr0wUOjkZfyP-Bkx_CPBl_Zk",
    authDomain: "comentarios-radio-9727e.firebaseapp.com",
    projectId: "comentarios-radio-9727e",
    storageBucket: "comentarios-radio-9727e.appspot.com",
    messagingSenderId: "746508664126",
    appId: "1:746508664126:web:a13f5ed7707310083b406f",
    measurementId: "G-E3KD1F6ZCM"
};

// Inicializa Firebase
firebase.initializeApp(firebaseConfig);

// Referencia a la colección de mensajes en Firestore
var chatRef = firebase.firestore().collection('chat');

// Agregar mensaje de bienvenida cuando se abre el chat
function addWelcomeMessage() {
    var chatMessages = document.getElementById('chat-messages');
    
    // Limpiar mensajes existentes (excepto los de bienvenida si ya existen)
    chatMessages.innerHTML = '';
    
    // Mensaje de bienvenida estilizado
    var welcomeElement = document.createElement('div');
    welcomeElement.className = 'chat-message';
    welcomeElement.innerHTML = `
        <div style="text-align: center; color: #ff0000; font-weight: bold; padding: 15px;">
            🎧 ¡BIENVENIDO AL CHAT EN VIVO! 🎧<br>
            <span style="font-size: 14px; color: #ffffff; margin-top: 10px; display: block;">
                Chatea con nosotros mientras escuchas Zorb FM
            </span>
        </div>
    `;
    chatMessages.appendChild(welcomeElement);
    
    // Mensaje de reglas/instrucciones
    var rulesElement = document.createElement('div');
    rulesElement.className = 'chat-message';
    rulesElement.innerHTML = `
        <div style="text-align: center; color: #cccccc; font-size: 12px; padding: 10px;">
            📢 Respeto a todos los participantes<br>
            🔥 Comparte tu música favorita<br>
            🎤 Pide tus canciones<br>
            💬 ¡Diviértete!
        </div>
    `;
    chatMessages.appendChild(rulesElement);
    
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Enviar un mensaje
function sendMessage() {
    var message = document.getElementById('chat-input').value;
    if (message.trim() !== "") {
        chatRef.add({
            "message": message,
            "timestamp": firebase.firestore.FieldValue.serverTimestamp()
        });
        document.getElementById('chat-input').value = '';
    }
}

// Mostrar mensajes en tiempo real
chatRef.orderBy('timestamp').onSnapshot(function(snapshot) {
    var chatMessages = document.getElementById('chat-messages');
    
    // Solo añadir mensajes de bienvenida si el chat está vacío (excepto los mensajes de bienvenida)
    var hasWelcomeMessage = chatMessages.innerHTML.includes('BIENVENIDO');
    var hasMessages = chatMessages.querySelectorAll('.chat-message:not(:first-child):not(:nth-child(2))').length > 0;
    
    snapshot.docChanges().forEach(function(change) {
        if (change.type === 'added') {
            var data = change.doc.data();
            var message = data.message;
            
            // No mostrar mensajes antiguos si acabamos de agregar los de bienvenida
            if (!hasMessages && !hasWelcomeMessage) {
                addWelcomeMessage();
                hasWelcomeMessage = true;
            }
            
            var messageElement = document.createElement('div');
            messageElement.className = 'chat-message';
            messageElement.innerHTML = `
                <div style="text-align: center;">${message}</div>
            `;
            
            // Agregar al final (después de los mensajes de bienvenida)
            chatMessages.appendChild(messageElement);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }
    });
});

// Enviar mensaje con Enter
document.getElementById('chat-input').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

// Cuando se abre el modal del chat, mostrar mensaje de bienvenida
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('chat-btn').addEventListener('click', function() {
        // Pequeño retraso para asegurar que el modal esté visible
        setTimeout(function() {
            var chatMessages = document.getElementById('chat-messages');
            // Solo agregar mensaje de bienvenida si no hay mensajes (excepto los de bienvenida)
            var hasMessages = chatMessages.querySelectorAll('.chat-message').length > 0;
            if (!hasMessages) {
                addWelcomeMessage();
            }
        }, 100);
    });
});