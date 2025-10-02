document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#formProduto");
  const mensagem = document.querySelector("#produtoMessage");
  const tabela = document.querySelector("#tabelaProdutos tbody");

  buscarProdutos();

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const id = document.querySelector("#produtoId").value;
    const nome = document.querySelector("#nomeProduto").value.trim();
    const descricao = document.querySelector("#descProduto").value.trim();
    const preco = document.querySelector("#precoProduto").value;
    const quantidade = document.querySelector("#qtdeProduto").value;
    const categoria = document.querySelector("#categoriaProduto").value.trim();

    if (!nome || !preco || !quantidade) {
      mensagem.style.color = "red";
      mensagem.textContent = "Preencha os campos obrigatórios!";
      return;
    }

    try {
      if (id) {
        const res = await fetch(`http://192.168.1.115:3000/api/produtos/${id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ nome, descricao, preco, quantidade, categoria }),
        });

        if (res.ok) {
          mensagem.style.color = "green";
          mensagem.textContent = "Produto atualizado com sucesso!";
          form.reset();
          document.querySelector("#produtoId").value = "";
          document.querySelector("#btnCadastrar").textContent = "Cadastrar Produto";
          buscarProdutos();
        } else {
          const data = await res.json();
          mensagem.style.color = "red";
          mensagem.textContent = data.message || "Erro ao atualizar produto.";
        }
      } else {
        const res = await fetch("http://192.168.1.115:3000/api/produtos", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ nome, descricao, preco, quantidade, categoria }),
        });

        if (res.ok) {
          mensagem.style.color = "green";
          mensagem.textContent = "Produto cadastrado com sucesso!";
          form.reset();
          buscarProdutos();
        } else {
          const data = await res.json();
          mensagem.style.color = "red";
          mensagem.textContent = data.message || "Erro ao cadastrar produto.";
        }
      }
    } catch (err) {
      console.error(err);
      mensagem.style.color = "red";
      mensagem.textContent = "Erro de comunicação com o servidor.";
    }
  });

  async function buscarProdutos() {
    tabela.innerHTML = "<tr><td>Carregando...</td></tr>";

    try {
      const res = await fetch("http://192.168.1.115:3000/api/produtos");
      const produtos = await res.json();

      tabela.innerHTML = "";
      produtos.forEach((prod) => {
        const tr = document.createElement("tr");

        [prod.nome, prod.descricao || "", prod.preco, prod.quantidade, prod.categoria || ""].forEach((valor) => {
          const td = document.createElement("td");
          td.textContent = valor;
          tr.appendChild(td);
        });

        const tdAcoes = document.createElement("td");
        const btnEditar = document.createElement("button");
        btnEditar.textContent = "✏️ Editar";
        btnEditar.onclick = () => editarProduto(prod.id);

        const btnExcluir = document.createElement("button");
        btnExcluir.textContent = "🗑️ Excluir";
        btnExcluir.onclick = () => excluirProduto(prod.id);

        tdAcoes.appendChild(btnEditar);
        tdAcoes.appendChild(btnExcluir);
        tr.appendChild(tdAcoes);

        tabela.appendChild(tr);
      });
    } catch (err) {
      console.error(err);
      tabela.innerHTML = "<tr><td>Erro ao carregar produtos.</td></tr>";
    }
  }

  window.editarProduto = async function (id) {
    try {
      const res = await fetch("http://192.168.1.115:3000/api/produtos");
      const produtos = await res.json();
      const prod = produtos.find((p) => p.id === id);
      if (!prod) return alert("Produto não encontrado.");

      document.querySelector("#produtoId").value = prod.id;
      document.querySelector("#nomeProduto").value = prod.nome;
      document.querySelector("#descProduto").value = prod.descricao || "";
      document.querySelector("#precoProduto").value = prod.preco;
      document.querySelector("#qtdeProduto").value = prod.quantidade;
      document.querySelector("#categoriaProduto").value = prod.categoria || "";
      document.querySelector("#btnCadastrar").textContent = "Atualizar Produto";
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      console.error(err);
      alert("Erro ao carregar produto para edição.");
    }
  };

  window.excluirProduto = async function (id) {
    if (!confirm("Deseja realmente excluir este produto?")) return;
    try {
      const res = await fetch(`http://192.168.1.115:3000/api/produtos/${id}`, {
        method: "DELETE",
      });
      if (res.ok) buscarProdutos();
      else alert("Erro ao excluir produto.");
    } catch (err) {
      console.error(err);
      alert("Erro de comunicação com o servidor.");
    }
  };
});
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#formProduto");
  const mensagem = document.querySelector("#produtoMessage");
  const tabela = document.querySelector("#tabelaProdutos tbody");

  buscarProdutos();

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const id = document.querySelector("#produtoId").value;
    const nome = document.querySelector("#nomeProduto").value.trim();
    const descricao = document.querySelector("#descProduto").value.trim();
    const preco = document.querySelector("#precoProduto").value;
    const quantidade = document.querySelector("#qtdeProduto").value;
    const categoria = document.querySelector("#categoriaProduto").value.trim();

    if (!nome || !preco || !quantidade) {
      mensagem.style.color = "red";
      mensagem.textContent = "Preencha os campos obrigatórios!";
      return;
    }

    try {
      if (id) {
        const res = await fetch(`http://192.168.1.115:3000/api/produtos/${id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ nome, descricao, preco, quantidade, categoria }),
        });

        if (res.ok) {
          mensagem.style.color = "green";
          mensagem.textContent = "Produto atualizado com sucesso!";
          form.reset();
          document.querySelector("#produtoId").value = "";
          document.querySelector("#btnCadastrar").textContent = "Cadastrar Produto";
          buscarProdutos();
        } else {
          const data = await res.json();
          mensagem.style.color = "red";
          mensagem.textContent = data.message || "Erro ao atualizar produto.";
        }
      } else {
        const res = await fetch("http://192.168.1.115:3000/api/produtos", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ nome, descricao, preco, quantidade, categoria }),
        });

        if (res.ok) {
          mensagem.style.color = "green";
          mensagem.textContent = "Produto cadastrado com sucesso!";
          form.reset();
          buscarProdutos();
        } else {
          const data = await res.json();
          mensagem.style.color = "red";
          mensagem.textContent = data.message || "Erro ao cadastrar produto.";
        }
      }
    } catch (err) {
      console.error(err);
      mensagem.style.color = "red";
      mensagem.textContent = "Erro de comunicação com o servidor.";
    }
  });

  async function buscarProdutos() {
    tabela.innerHTML = "<tr><td>Carregando...</td></tr>";

    try {
      const res = await fetch("http://192.168.1.115:3000/api/produtos");
      const produtos = await res.json();

      tabela.innerHTML = "";
      produtos.forEach((prod) => {
        const tr = document.createElement("tr");

        [prod.nome, prod.descricao || "", prod.preco, prod.quantidade, prod.categoria || ""].forEach((valor) => {
          const td = document.createElement("td");
          td.textContent = valor;
          tr.appendChild(td);
        });

        const tdAcoes = document.createElement("td");
        const btnEditar = document.createElement("button");
        btnEditar.textContent = "✏️ Editar";
        btnEditar.onclick = () => editarProduto(prod.id);

        const btnExcluir = document.createElement("button");
        btnExcluir.textContent = "🗑️ Excluir";
        btnExcluir.onclick = () => excluirProduto(prod.id);

        tdAcoes.appendChild(btnEditar);
        tdAcoes.appendChild(btnExcluir);
        tr.appendChild(tdAcoes);

        tabela.appendChild(tr);
      });
    } catch (err) {
      console.error(err);
      tabela.innerHTML = "<tr><td>Erro ao carregar produtos.</td></tr>";
    }
  }

  window.editarProduto = async function (id) {
    try {
      const res = await fetch("http://192.168.1.115:3000/api/produtos");
      const produtos = await res.json();
      const prod = produtos.find((p) => p.id === id);
      if (!prod) return alert("Produto não encontrado.");

      document.querySelector("#produtoId").value = prod.id;
      document.querySelector("#nomeProduto").value = prod.nome;
      document.querySelector("#descProduto").value = prod.descricao || "";
      document.querySelector("#precoProduto").value = prod.preco;
      document.querySelector("#qtdeProduto").value = prod.quantidade;
      document.querySelector("#categoriaProduto").value = prod.categoria || "";
      document.querySelector("#btnCadastrar").textContent = "Atualizar Produto";
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      console.error(err);
      alert("Erro ao carregar produto para edição.");
    }
  };

  window.excluirProduto = async function (id) {
    if (!confirm("Deseja realmente excluir este produto?")) return;
    try {
      const res = await fetch(`http://192.168.1.115:3000/api/produtos/${id}`, {
        method: "DELETE",
      });
      if (res.ok) buscarProdutos();
      else alert("Erro ao excluir produto.");
    } catch (err) {
      console.error(err);
      alert("Erro de comunicação com o servidor.");
    }
  };
});