document.getElementById('formulario').addEventListener('submit', function (event) {
    event.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const idade = document.getElementById('idade').value;
    const rm = document.getElementById('rm').value.trim();

    const tbody = document.getElementById('listaAlunos');
    const linha = document.createElement('tr');

    linha.innerHTML = `<td>${nome}</td><td>${idade}</td><td>${rm}</td>`;
    tbody.appendChild(linha);

    this.reset();
    document.getElementById('nome').focus();
});