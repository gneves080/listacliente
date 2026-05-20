const API_URL = "https://crudcrud.com/api/2d13d18243ae46e48e08a9c6022a7662/clientes";

const form = document.getElementById("form");
const lista = document.getElementById("listaClientes");

// LISTAR CLIENTES
async function listarClientes() {
  const resposta = await fetch(API_URL);
  const dados = await resposta.json();

  lista.innerHTML = "";

  dados.forEach(cliente => {
    const li = document.createElement("li");

    li.innerHTML = `
      ${cliente.nome} - ${cliente.email}
      <button onclick="excluirCliente('${cliente._id}')">Excluir</button>
    `;

    lista.appendChild(li);
  });
}

// CADASTRAR CLIENTE
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const nome = document.getElementById("nome").value;
  const email = document.getElementById("email").value;

  await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ nome, email })
  });

  form.reset();
  listarClientes();
});

// EXCLUIR CLIENTE
async function excluirCliente(id) {
  await fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  });

  listarClientes();
}

// CARREGAR AO INICIAR
listarClientes();