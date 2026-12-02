import { eventos, galeriasEventos } from "../model/eventos-model.js";
import {
    renderizarDetalheEvento,
    renderizarEventoNaoEncontrado,
    renderizarListaEventos
} from "../view/eventos-view.js";

export function inicializarDetalheEvento(urlProjeto) {
    const container = document.getElementById("evento-container");
    if (!container) return;

    const idEvento = new URLSearchParams(window.location.search).get("id");
    const evento = eventos.find((item) => item.id === idEvento);
    if (!evento) {
        renderizarEventoNaoEncontrado(container, urlProjeto);
        return;
    }

    const fotos = galeriasEventos[evento.id] || [];
    const caminhoBase = urlProjeto(`assets/images/eventos/${evento.pasta}/`);
    renderizarDetalheEvento(container, evento, fotos, urlProjeto);
    inicializarLightboxEvento(evento, fotos, caminhoBase);
}

function inicializarLightboxEvento(evento, fotos, caminhoBase) {
    if (!fotos.length) return;
        const lightbox =
            document.getElementById("evento-lightbox");

        const imagemLightbox =
            document.getElementById("evento-lightbox-imagem");

        const contador =
            document.getElementById("evento-lightbox-contador");

        const fechar =
            document.getElementById("evento-lightbox-fechar");

        const anterior =
            document.getElementById("evento-lightbox-anterior");

        const proxima =
            document.getElementById("evento-lightbox-proxima");


        let fotoAtual = 0;


        function mostrarFoto(indice) {

            fotoAtual = indice;


            imagemLightbox.src =
                caminhoBase + fotos[fotoAtual];


            imagemLightbox.alt =
                `${evento.nome} - foto ${fotoAtual + 1}`;


            contador.textContent =
                `${fotoAtual + 1} / ${fotos.length}`;


            lightbox.classList.add("ativo");

            document.body.style.overflow = "hidden";

        }


        function fecharLightbox() {

            lightbox.classList.remove("ativo");

            document.body.style.overflow = "";

        }


        function fotoAnterior() {

            fotoAtual--;

            if (fotoAtual < 0) {
                fotoAtual = fotos.length - 1;
            }

            mostrarFoto(fotoAtual);

        }


        function fotoProxima() {

            fotoAtual++;

            if (fotoAtual >= fotos.length) {
                fotoAtual = 0;
            }

            mostrarFoto(fotoAtual);

        }


        document
            .querySelectorAll(".evento-galeria-item")
            .forEach(botao => {

                botao.addEventListener(
                    "click",
                    () => {

                        const indice =
                            Number(
                                botao.dataset.eventoFoto
                            );

                        mostrarFoto(indice);

                    }
                );

            });


        fechar.addEventListener(
            "click",
            fecharLightbox
        );


        anterior.addEventListener(
            "click",
            fotoAnterior
        );


        proxima.addEventListener(
            "click",
            fotoProxima
        );


        lightbox.addEventListener(
            "click",
            eventoClique => {

                if (
                    eventoClique.target === lightbox
                ) {

                    fecharLightbox();

                }

            }
        );


        document.addEventListener(
            "keydown",
            eventoTeclado => {

                if (
                    !lightbox.classList.contains("ativo")
                ) {
                    return;
                }


                if (eventoTeclado.key === "Escape") {

                    fecharLightbox();

                }


                if (eventoTeclado.key === "ArrowLeft") {

                    fotoAnterior();

                }


                if (eventoTeclado.key === "ArrowRight") {

                    fotoProxima();

                }

            }
        );
}

export function inicializarListaEventos(urlProjeto) {
    const containerRealizados = document.getElementById("eventos-realizados-container");
    if (!containerRealizados) return;
    const realizados = eventos.filter((evento) => evento.status === "realizado");
    renderizarListaEventos(realizados, containerRealizados, urlProjeto);
}
