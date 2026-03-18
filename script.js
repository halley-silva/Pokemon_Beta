function ativarArrastar(img) {

    let segurando = false
    let offsetX = 0
    let offsetY = 0

    // 🖱️ MOUSE (PC)
    img.addEventListener("mousedown", (e) => {
        segurando = true
        offsetX = e.clientX - img.offsetLeft
        offsetY = e.clientY - img.offsetTop
        img.style.cursor = "grabbing"
    })

    document.addEventListener("mouseup", () => {
        segurando = false
        img.style.cursor = "grab"
    })

    document.addEventListener("mousemove", (e) => {
        if (!segurando) return

        let x = e.clientX - offsetX
        let y = e.clientY - offsetY

        img.style.left = x + "px"
        img.style.top = y + "px"
    })


    // 📱 TOUCH (CELULAR)
    img.addEventListener("touchstart", (e) => {
        segurando = true
        const touch = e.touches[0]
        const rect = img.getBoundingClientRect()
        offsetX = touch.clientX - rect.left
        offsetY = touch.clientY - rect.top
    })

    document.addEventListener("touchend", () => {
        segurando = false
    })

    document.addEventListener("touchmove", (e) => {
        if (!segurando) return

        const touch = e.touches[0]
        let x = touch.clientX - offsetX
        let y = touch.clientY - offsetY

        img.style.left = x + "px"
        img.style.top = y + "px"
    })
}

function limparPokemons() {

    const container = document.getElementById("pikamon")
    const info = document.getElementById("informações")
    const botao = document.getElementById("limpar")

    container.innerHTML = ""
    info.innerHTML = ""

    botao.style.display = "none"
}


// 🔥 FUNÇÃO PRINCIPAL (NOME OU TIPO)
const verPokemon = async () => {

    const name = document.getElementById("buscador").value.toLowerCase();

    if (!name) {
        return alert("Sem conteudo")
    }

    try {

        // 🔍 tenta como nome
        const resposta = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`)

        if (resposta.ok) {
            const data = await resposta.json();

            // remove menu


            mostrarPokemon(data)
            return
        }

        // 🔥 tenta como tipo
        const respostaTipo = await fetch(`https://pokeapi.co/api/v2/type/${name}`)

        if (!respostaTipo.ok) {
            throw new Error("Não encontrado")
        }

        const dataTipo = await respostaTipo.json();

        mostrarListaPorTipo(dataTipo)

    } catch (error) {
        alert("Pokémon ou tipo não encontrado")
    }
}


// 🔥 MOSTRAR POKÉMON
function mostrarPokemon(data) {

    let container = document.getElementById("pikamon")

    if (container.children.length >= 4) {
        return alert("Limite de 4 pokémons atingido!")
    }

    const card = document.createElement("div");
    card.classList.add("card-iten")

    card.innerHTML = `
        <img src="${data.sprites.versions["generation-v"]["black-white"].animated.front_default}">
    `

    container.appendChild(card)

    const img = card.querySelector("img")

    const largura = window.innerWidth - 120
    const altura = window.innerHeight - 200

    const x = Math.max(0, Math.random() * largura);
    const y = Math.max(0, Math.random() * altura);

    img.style.position = "absolute"
    img.style.left = x + "px"
    img.style.top = y + "px"

    document.getElementById("limpar").style.display = "block" 
    
    document.getElementById("imagen_pokemon").style.display = "none"

    document.getElementById("h1_central").style.display = "none"

   
    


    ativarArrastar(img)

    ////////////////////////////////////////////////////////

    let informações = document.getElementById("informações");

    const card1 = document.createElement("div");
    card1.classList.add("dados")

    card1.innerHTML = `
        <p> Nome: ${data.name} </p>
        <p> ID: ${data.id} </p>
        <p> Peso: ${data.weight} KG</p>
    `

    informações.appendChild(card1);
}


// 🔥 MENU DE TIPOS (BONITO)
// 🔥 MENU DE TIPOS (CORRIGIDO)
function mostrarListaPorTipo(dataTipo) {

    const container = document.getElementById("informações")

    // Criamos um elemento div para o menu em vez de usar innerHTML direto no container
    const menuDiv = document.createElement("div");
    menuDiv.className = "menu-pokemon";
    menuDiv.innerHTML = `
            <h3>Escolha um Pokémon</h3>
            <div class="lista"></div>
    `;

    // Adicionamos o menu ao container sem apagar os outros
    container.appendChild(menuDiv);

    const listaDiv = menuDiv.querySelector(".lista")

    const lista = dataTipo.pokemon.slice(0, 13)

    lista.forEach(p => {

        const botao = document.createElement("button")
        botao.classList.add("item-pokemon")
        botao.textContent = p.pokemon.name

        botao.addEventListener("click", async () => {

            const resposta = await fetch(p.pokemon.url)
            const data = await resposta.json()

            // ✅ REMOVE APENAS ESTE MENU ESPECÍFICO
            menuDiv.remove()

            mostrarPokemon(data)
        })

        listaDiv.appendChild(botao)
    })
}