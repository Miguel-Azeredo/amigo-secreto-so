let amigos = [];

function adicionar() {
    const nomeAmigoInput = document.getElementById('nome-amigo');
    const listaAmigos = document.getElementById('lista-amigos');
    
    const nomeAmigo = nomeAmigoInput.value.trim();

    if (nomeAmigo === '') {
        alert("Por favor, insira um nome válido.");
        return; 
    }

    if (amigos.includes(nomeAmigo)) {
        alert("Este nome já foi adicionado. Por favor, insira um nome diferente.");
        nomeAmigoInput.value = ''; 
        return;
    }

    amigos.push(nomeAmigo);
    
    listaAmigos.innerHTML += `<li>${nomeAmigo}</li>`;
    
    nomeAmigoInput.value = '';
    nomeAmigoInput.focus(); 
}

function sortear() {
    const resultado = document.getElementById('resultado');

    if (amigos.length < 2) {
        alert("Adicione pelo menos 2 amigos para realizar o sorteio!");
        return; // Interrompe a função
    }

    const indiceSorteado = Math.floor(Math.random() * amigos.length);
    
    const amigoSecreto = amigos[indiceSorteado];
    
    resultado.innerHTML = `<p>O amigo secreto é: <strong>${amigoSecreto}</strong>!</p>`;
}