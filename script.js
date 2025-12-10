const form = document.getElementById('formAviso');
const lista = document.getElementById('lista');

form?.addEventListener('submit', (event) => {
  event.preventDefault();

  const titulo = document.getElementById('titulo').value;
  const descricao = document.getElementById('descricao').value;
  const data = document.getElementById('data').value;
  const destinatario = document.getElementById('destinatario').value;

  const li = document.createElement('li');
  li.innerHTML = `
    <strong>${titulo}</strong><br>
    ${descricao}<br>
    <small><b>Data:</b> ${data}</small><br>
    <small><b>Destinatário:</b> ${destinatario}</small>
  `;

  lista.appendChild(li);

  form.reset();
});
