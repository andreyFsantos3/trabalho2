const API = "http://localhost:8080";

async function listarUsuarios() {

    const resposta = await fetch(`${API}/usuarios`);

    const usuarios = await resposta.json();

    document.getElementById("resultado").innerHTML = `
        <h2>👤 Usuários</h2>

        ${usuarios.map(usuario => `
            <div>
                <strong>${usuario.nome}</strong>
                <p>${usuario.email}</p>
                <p>Departamento: ${usuario.departamento}</p>
            </div>
            <hr>
        `).join("")}
    `;
}


async function listarFerramentas() {

    const resposta = await fetch(`${API}/ferramentas`);

    const ferramentas = await resposta.json();

    document.getElementById("resultado").innerHTML = `
        <h2>🔧 Ferramentas</h2>

        ${ferramentas.map(ferramenta => `
            <div>
                <strong>${ferramenta.nome}</strong>
                <p>Categoria: ${ferramenta.categoria}</p>
                <p>Status: ${ferramenta.status}</p>
            </div>
            <hr>
        `).join("")}
    `;
}


async function listarEmprestimos() {

    const resposta = await fetch(`${API}/emprestimos`);

    const emprestimos = await resposta.json();

    document.getElementById("resultado").innerHTML = `
        <h2>📋 Empréstimos</h2>

        ${emprestimos.map(emprestimo => `
            <div>
                <strong>Empréstimo #${emprestimo.id}</strong>
                <p>Usuário: ${emprestimo.usuario_id}</p>
                <p>Ferramenta: ${emprestimo.ferramentas_id}</p>
                <p>Data do empréstimo: ${emprestimo.data_emprestimo}</p>
                <p>Data da devolução: ${emprestimo.data_devolucao}</p>
            </div>
            <hr>
        `).join("")}
    `;
}