// Enviar requisição para criar produto
document.getElementById('createForm').addEventListener('submit', async function(e) {
    e.preventDefault();

    const nome = document.getElementById('nome').value;
    const preco = document.getElementById('preco').value;

    try {
        const response = await fetch('/api/produtos', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ nome, preco })
        });

        if (response.ok) {
            alert('Produto criado com sucesso!');
            document.getElementById('createForm').reset();
            loadProducts();
        } else {
            alert('Erro ao criar produto.');
        }
    } catch (error) {
        alert('Erro de comunicação com o servidor.');
    }
});

// Carregar produtos da API
document.getElementById('fetchProductsBtn').addEventListener('click', loadProducts);

async function loadProducts() {
    const response = await fetch('/api/produtos');
    const produtos = await response.json();
    const tbody = document.getElementById('produtosTableBody');

    tbody.innerHTML = ''; // Limpa a tabela antes de preencher

    produtos.forEach(produto => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${produto.id}</td>
            <td>${produto.nome}</td>
            <td>${produto.preco}</td>
            <td class="actions">
                <button onclick="deleteProduct(${produto.id})">Excluir</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Enviar requisição para atualizar produto
document.getElementById('updateForm').addEventListener('submit', async function(e) {
    e.preventDefault();

    const id = document.getElementById('updateId').value;
    const nome = document.getElementById('updateNome').value;
    const preco = document.getElementById('updatePreco').value;

    try {
        const response = await fetch(`/api/produtos/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ nome, preco })
        });

        if (response.ok) {
            alert('Produto atualizado com sucesso!');
            document.getElementById('updateForm').reset();
            loadProducts();
        } else {
            alert('Erro ao atualizar produto.');
        }
    } catch (error) {
        alert('Erro de comunicação com o servidor.');
    }
});

// Enviar requisição para excluir produto
async function deleteProduct(id) {
    try {
        const response = await fetch(`/api/produtos/${id}`, {
            method: 'DELETE'
        });

        if (response.ok) {
            alert('Produto excluído com sucesso!');
            loadProducts();
        } else {
            alert('Erro ao excluir produto.');
        }
    } catch (error) {
        alert('Erro de comunicação com o servidor.');
    }
}