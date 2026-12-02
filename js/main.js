import { inicializarPaginaPequenoGrupo, inicializarLightboxPequenosGrupos } from "./controller/pequenos-grupos-controller.js";
import { inicializarDetalheEvento, inicializarListaEventos } from "./controller/eventos-controller.js";
import { inicializarGaleriaMinisterios, inicializarMenu } from "./controller/interface-controller.js";

const raizProjeto = new URL("../", import.meta.url);
const urlProjeto = (caminho) => new URL(caminho, raizProjeto).href;

inicializarPaginaPequenoGrupo(urlProjeto);
inicializarLightboxPequenosGrupos();
inicializarDetalheEvento(urlProjeto);
inicializarListaEventos(urlProjeto);
inicializarMenu();
inicializarGaleriaMinisterios();
