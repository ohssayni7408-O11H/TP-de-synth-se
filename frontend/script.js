const API = 'http://127.0.0.1:8000/api/livres';
const HEADERS = { 'Accept': 'application/json', 'Content-Type': 'application/json' };

let livres = [];
let formModal, deleteModal;
let idASupprimer = null;

document.addEventListener('DOMContentLoaded', () => {
  formModal = new bootstrap.Modal(document.getElementById('formModal'));
  deleteModal = new bootstrap.Modal(document.getElementById('deleteModal'));
  document.getElementById('livreForm').addEventListener('submit', saveLivre);
  loadLivres();
});

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function showMessage(type, text) {
  document.getElementById('message').innerHTML =
    `<div class="alert alert-${type} alert-dismissible fade show">${text}
       <button type="button" class="btn-close" data-bs-dismiss="alert"></button></div>`;
}

async function loadLivres() {
  try {
    const res = await fetch(API, { headers: HEADERS });
    const json = await res.json();
    livres = json.data;
    renderTable();
  } catch (e) {
    showMessage('danger', "Impossible de joindre l'API. Le serveur Laravel est-il lancé ?");
  }
}

function renderTable() {
  const body = document.getElementById('tableBody');
  if (livres.length === 0) {
    body.innerHTML = '<tr><td colspan="6" class="text-center">Aucun livre</td></tr>';
    return;
  }
  body.innerHTML = livres.map(l => `
    <tr>
      <td>${l.id}</td>
      <td>${escapeHtml(l.titre)}</td>
      <td>${escapeHtml(l.auteur)}</td>
      <td>${Number(l.prix).toFixed(2)}</td>
      <td>${l.quantite}</td>
      <td>
        <button class="btn btn-sm btn-warning" onclick="openEdit(${l.id})">Modifier</button>
        <button class="btn btn-sm btn-danger" onclick="askDelete(${l.id})">Supprimer</button>
      </td>
    </tr>`).join('');
}

function openAdd() {
  document.getElementById('formTitle').textContent = 'Ajouter un livre';
  document.getElementById('livreForm').reset();
  document.getElementById('livreId').value = '';
  document.getElementById('formAlert').innerHTML = '';
  formModal.show();
}

function openEdit(id) {
  const l = livres.find(x => x.id === id);
  document.getElementById('formTitle').textContent = 'Modifier le livre';
  document.getElementById('livreId').value = l.id;
  document.getElementById('titre').value = l.titre;
  document.getElementById('auteur').value = l.auteur;
  document.getElementById('prix').value = l.prix;
  document.getElementById('quantite').value = l.quantite;
  document.getElementById('formAlert').innerHTML = '';
  formModal.show();
}

async function saveLivre(event) {
  event.preventDefault();
  const id = document.getElementById('livreId').value;
  const data = {
    titre: document.getElementById('titre').value,
    auteur: document.getElementById('auteur').value,
    prix: document.getElementById('prix').value,
    quantite: document.getElementById('quantite').value
  };

  try {
    const res = await fetch(id ? `${API}/${id}` : API, {
      method: id ? 'PUT' : 'POST',
      headers: HEADERS,
      body: JSON.stringify(data)
    });
    const json = await res.json();

    if (res.status === 422) {
      const erreurs = Object.values(json.errors).flat().map(m => `<li>${m}</li>`).join('');
      document.getElementById('formAlert').innerHTML =
        `<div class="alert alert-danger"><ul class="mb-0">${erreurs}</ul></div>`;
      return;
    }
    if (!res.ok) {
      document.getElementById('formAlert').innerHTML =
        `<div class="alert alert-danger">${json.message || 'Erreur'}</div>`;
      return;
    }

    formModal.hide();
    showMessage('success', id ? 'Livre modifié avec succès.' : 'Livre ajouté avec succès.');
    loadLivres();
  } catch (e) {
    document.getElementById('formAlert').innerHTML =
      `<div class="alert alert-danger">Impossible de joindre l'API.</div>`;
  }
}

function askDelete(id) {
  const l = livres.find(x => x.id === id);
  idASupprimer = id;
  document.getElementById('deleteText').textContent =
    `Voulez-vous vraiment supprimer « ${l.titre} » ?`;
  deleteModal.show();
}

async function confirmDelete() {
  try {
    const res = await fetch(`${API}/${idASupprimer}`, { method: 'DELETE', headers: HEADERS });
    deleteModal.hide();
    if (res.status === 204) {
      showMessage('success', 'Livre supprimé avec succès.');
    } else if (res.status === 404) {
      showMessage('warning', 'Ce livre n\'existe plus.');
    } else {
      showMessage('danger', 'Erreur lors de la suppression.');
    }
    loadLivres();
  } catch (e) {
    deleteModal.hide();
    showMessage('danger', "Impossible de joindre l'API.");
  }
}