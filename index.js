const form = document.getElementById("form");
const nome = document.getElementById("nome");
const desc = document.getElementById("desc");
const lista = document.getElementById("lista");

let playlists = [];

// CREATE
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const playlist = {
    id: Date.now(),
    nome: nome.value,
    desc: desc.value
  };
  playlists.push(playlist);
  salvarLocal();
  render();
  form.reset();
});

// READ + RENDER
function render() {
  lista.innerHTML = "";
  playlists.forEach(p => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <h3>${p.nome}</h3>
      <p>${p.desc}</p>
      <button onclick="editar(${p.id})">Editar</button>
      <button onclick="deletar(${p.id})">Excluir</button>
    `;
    lista.appendChild(card);
  });
}

// UPDATE
function editar(id) {
  const playlist = playlists.find(p => p.id === id);
  nome.value = playlist.nome;
  desc.value = playlist.desc;
  deletar(id); // remove a antiga, a nova será salva no submit
}

// DELETE
function deletar(id) {
  playlists = playlists.filter(p => p.id !== id);
  salvarLocal();
  render();
}

// LOCALSTORAGE
function salvarLocal() {
  localStorage.setItem("playlists", JSON.stringify(playlists));
}

function carregarLocal() {
  const data = localStorage.getItem("playlists");
  if (data) {
    playlists = JSON.parse(data);
    render();
  }
}

carregarLocal();
