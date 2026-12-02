export function renderizarEventoNaoEncontrado(container, urlProjeto) {
        container.innerHTML = `

            <section class="evento-nao-encontrado">

                <div class="container text-center">

                    <i class="bi bi-calendar-x"></i>

                    <h1>
                        Evento não encontrado
                    </h1>

                    <p>
                        Não foi possível encontrar as informações
                        deste evento.
                    </p>

                    <a
                        href="${urlProjeto("pages/eventos.html")}"
                        class="btn btn-betesda"
                    >
                        Voltar para eventos
                    </a>

                </div>

            </section>

        `;
}

export function renderizarDetalheEvento(container, evento, fotos, urlProjeto) {
    const caminhoBase = urlProjeto(`assets/images/eventos/${evento.pasta}/`);
        container.innerHTML = `

            <!-- HERO DO EVENTO -->

            <section class="evento-detalhe-hero">

                <div class="container">

                    <a
                        href="${urlProjeto("pages/eventos.html")}"
                        class="evento-voltar"
                    >

                        <i class="bi bi-arrow-left"></i>

                        Voltar para eventos

                    </a>


                    <div class="evento-detalhe-grid">

                        <div class="evento-detalhe-imagem">

                            <img
                                src="${caminhoBase}${evento.fotoPrincipal}"
                                alt="${evento.nome}"
                            >

                        </div>


                        <div class="evento-detalhe-info">

                            <span class="evento-detalhe-status">
                                Evento realizado
                            </span>


                            <h1>
                                ${evento.nome}
                            </h1>


                            <div class="evento-info-item">

                                <i class="bi bi-calendar3"></i>

                                <div>

                                    <strong>
                                        Data
                                    </strong>

                                    <span>
                                        ${evento.data}
                                    </span>

                                </div>

                            </div>


                            <div class="evento-info-item">

                                <i class="bi bi-geo-alt"></i>

                                <div>

                                    <strong>
                                        Local
                                    </strong>

                                    <span>
                                        ${evento.local}
                                    </span>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </section>



            <!-- SOBRE O EVENTO -->

            <section class="evento-detalhe-sobre py-5">

                <div class="container">

                    <div class="evento-texto">

                        <span class="section-kicker">
                            SOBRE O EVENTO
                        </span>


                        <h2>
                            ${evento.nome}
                        </h2>


                        <p>
                            ${evento.descricao}
                        </p>

                    </div>

                </div>

            </section>



            <!-- GALERIA -->

            <section class="evento-galeria py-5">

                <div class="container">

                    <div class="section-heading text-center mb-5">

                        <span class="section-kicker">
                            MOMENTOS
                        </span>


                        <h2>
                            Galeria do evento
                        </h2>


                        <p>
                            Relembre alguns dos momentos
                            especiais que vivemos juntos.
                        </p>

                    </div>


                    <div class="row g-3">

                        ${fotos.map((foto, indice) => `

                            <div
                                class="col-6 col-md-4 col-lg-3"
                            >

                                <button
                                    class="evento-galeria-item"
                                    data-evento-foto="${indice}"
                                >

                                    <img
                                        src="${caminhoBase}${foto}"
                                        alt="${evento.nome} - foto ${indice + 1}"
                                        loading="lazy"
                                    >

                                </button>

                            </div>

                        `).join("")}

                    </div>

                </div>

            </section>

        `;
}

export function renderizarCardEvento(evento, urlProjeto) {
    const caminho = urlProjeto(`assets/images/eventos/${evento.pasta}/${evento.fotoPrincipal}`);
    const card = document.createElement("div");
    card.className = "col-md-6 col-lg-4";
    card.innerHTML = `


            <article class="evento-card">

                <div class="evento-card-img">

                    <img
                        src="${caminho}"
                        alt="${evento.nome}"
                    >

                    <span class="evento-status realizado">
                        Realizado
                    </span>

                </div>


                <div class="evento-card-body">

                    <div class="evento-data">

                        <i class="bi bi-calendar3"></i>

                        ${evento.data}

                    </div>


                    <h3>
                        ${evento.nome}
                    </h3>


                    <p>
                        ${evento.descricao}
                    </p>


                    <div class="evento-local">

                        <i class="bi bi-geo-alt"></i>

                        ${evento.local}

                    </div>


                    <a
                        href="${urlProjeto(`pages/evento.html?id=${evento.id}`)}"
                        class="evento-btn"
                    >

                        Ver evento

                        <i class="bi bi-arrow-right"></i>

                    </a>

                </div>

            </article>
    `;
    return card;
}

export function renderizarListaEventos(eventosDaLista, container, urlProjeto) {
    if (!container) return;
    container.append(...eventosDaLista.map((evento) => renderizarCardEvento(evento, urlProjeto)));
}
