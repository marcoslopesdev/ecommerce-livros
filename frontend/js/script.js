const botaoChat = document.querySelector('.chatbot-toggle');
const janelaChat = document.querySelector('.chatbot-janela');

botaoChat.addEventListener('click', function() {
    if (janelaChat.style.display === 'block') {
        janelaChat.style.display = 'none';
    } else {
        janelaChat.style.display = 'block';
    }
});