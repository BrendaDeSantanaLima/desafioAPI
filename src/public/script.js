function atualizar() {
    const id = document.getElementById('id_usuario_atualizar').value;
    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const senha = document.getElementById('senha').value;

    fetch(`/atualizar/${id}`, {
            method:'PUT',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({nome,email,senha})
            }   
     )
    
    .then(res => res.json())
    .then(data => {window.location.href = data.redirect})
    .catch(err => {
        console.error(err);
        alert("Erro ao atualizar usuário");
        });
};

function deletar() {
    const id = document.getElementById('id_usuario_deletar').value;
  
    fetch(`/deletar/${id}`, {method:'DELETE'})
    
    .then(res => res.json())
    .then(data => {window.location.href = data.redirect})
    .catch(err => {
        console.error(err);
        alert("Erro ao deletar usuário");
        })
};
