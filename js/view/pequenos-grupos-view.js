export function renderizarPaginaPequenoGrupo(grupo, chaveGrupo, obterPastaPG, urlProjeto) {
    if (!grupo) return;

    document.title = `${grupo.nome} | Igreja Betesda Central`;
    document.getElementById("pg-nome").textContent = grupo.nome;
    document.getElementById("pg-categoria").textContent = grupo.categoria;
    document.getElementById("pg-descricao-header").textContent = grupo.descricao;
    document.getElementById("pg-descricao").textContent = grupo.descricao;
    document.getElementById("pg-lideres").textContent = grupo.lideres;

    const pasta = chaveGrupo === "filhasDoRei" ? "pg-filhas-do-rei" : obterPastaPG(chaveGrupo);
    const imagemPrincipal = document.getElementById("pg-foto-principal");
    imagemPrincipal.src = urlProjeto(`assets/images/pequenos-grupos/${pasta}/${grupo.fotos[0]}`);
    imagemPrincipal.alt = `Pequeno Grupo ${grupo.nome}`;

    const instagram = document.getElementById("pg-instagram");
    if (grupo.instagram) {
        instagram.href = `https://www.instagram.com/${grupo.instagram}/`;
        document.getElementById("pg-instagram-text").textContent = `@${grupo.instagram}`;
    } else {
        instagram.style.display = "none";
    }

    const galeria = document.getElementById("pg-galeria-container");
    galeria.replaceChildren();
    grupo.fotos.forEach((foto) => {
        const coluna = document.createElement("div");
        coluna.className = "col-6 col-md-4";
        const moldura = document.createElement("div");
        moldura.className = "pg-galeria-item";
        const imagem = document.createElement("img");
        imagem.src = urlProjeto(`assets/images/pequenos-grupos/${pasta}/${foto}`);
        imagem.alt = `Momento do Pequeno Grupo ${grupo.nome}`;
        moldura.append(imagem);
        coluna.append(moldura);
        galeria.append(coluna);
    });
}
