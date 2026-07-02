let clientes = [];

let editando = -1;

function salvar(){

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;

    if(nome=="" || email==""){
        alert("Preencha todos os campos.");
        return;
    }

    if(editando==-1){

        clientes.push({
            nome,
            email
        });

    }else{

        clientes[editando].nome = nome;
        clientes[editando].email = email;
        editando = -1;

    }

    limpar();
    listar();

}

function listar(){

    const tabela = document.getElementById("tabela");

    tabela.innerHTML="";

    clientes.forEach((cliente,index)=>{

        tabela.innerHTML += `
        <tr>

            <td>${cliente.nome}</td>

            <td>${cliente.email}</td>

            <td>

                <button class="editar" onclick="editar(${index})">
                    Editar
                </button>

                <button class="excluir" onclick="excluir(${index})">
                    Excluir
                </button>

            </td>

        </tr>
        `;

    });

}

function editar(index){

    document.getElementById("nome").value = clientes[index].nome;

    document.getElementById("email").value = clientes[index].email;

    editando = index;

}

function excluir(index){

    clientes.splice(index,1);

    listar();

}

function limpar(){

    document.getElementById("nome").value="";

    document.getElementById("email").value="";

}