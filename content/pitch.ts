// Internal pitches (page /pitch, opened from the padlock in the footer). Prices and delivery come from
// content/web-formats.ts and content/plans.ts. Commission figures are NOT written here on purpose: Matías sets
// them with each person in writing before they start.
import { usd } from "@/lib/format";
import { DELIVERY } from "./web-formats";

export type SalesStep = { n: string; title: string; open: { label: string; href: string }; say: string[]; ask?: string };

export const SALES_INTRO =
  "Usá la landing como presentación: abrila en el celular o en la compu y recorrela de arriba a abajo mientras hablás. Cada paso dice qué abrir, qué contar y qué preguntarle al cliente. No leas: contalo con tus palabras.";

export const SALES_STEPS: SalesStep[] = [
  {
    n: "01",
    title: "Abrí la landing y dejá que la vea",
    open: { label: "Inicio", href: "/" },
    say: [
      "AVRA es Marketing & Tech para negocios reales: hacemos que la gente que ya te encuentra termine consultando, reservando o comprando.",
      "Lo que ves arriba no es una foto: es una landing que funciona. Elegís un horario, confirmás, y cada paso queda medido.",
    ],
    ask: "¿Hoy cuánta gente te escribe o reserva por mes, y por dónde llegan?",
  },
  {
    n: "02",
    title: "Mostrale el recorrido: de la pantalla al local",
    open: { label: "Recorrido", href: "/#recorrido" },
    say: [
      "Seguí el camino de un cliente: lo encuentra en el celular, llega al local, y todo ese trayecto se puede leer en datos.",
      "No vendemos \u201Cuna página linda\u201D: armamos el camino completo entre que alguien te ve y alguien te compra.",
    ],
  },
  {
    n: "03",
    title: "Contale el antes y el después",
    open: { label: "Del local vacío al local lleno", href: "/#historia" },
    say: [
      "Bajá despacio por esta sección: son cuatro pasos. Primero se ve cómo está el negocio hoy, después se ordena la web, la oferta y la adquisición con métricas claras, después se miden las consultas, y al final se ve cuánto trajo cada canal.",
      "Los números de este panel son una simulación para explicar el método. No los presentes como resultados de un cliente.",
    ],
    ask: "¿En cuál de estos cuatro pasos sentís que estás hoy?",
  },
  {
    n: "04",
    title: "Los tres servicios, uno por uno",
    open: { label: "Servicios", href: "/#servicios" },
    say: [
      "Digital Experience: la web o landing que trae clientes, no solo que se ve bien. Es la base de todo.",
      "Growth & Marketing: campañas medidas en consultas y ventas, no en likes. Estrategia, redes, contenido y anuncios.",
      "Vision Intelligence: es opcional y ya está en producción. Lee tu local en datos anónimos: tráfico, ocupación, filas, mapas de calor. No se identifica a nadie.",
    ],
    ask: "Si tuvieras que arreglar una sola cosa este mes, ¿cuál sería?",
  },
  {
    n: "05",
    title: "Los precios, sin vueltas",
    open: { label: "Inversión", href: "/#inversion" },
    say: [
      `Esencial: ${usd(550)}. Para empezar rápido con una landing o sitio de una página.`,
      `Crecimiento: ${usd(790)}. Es el que más se elige: solo ${usd(240)} más que Esencial.`,
      `Escala: desde ${usd(5500)} por proyecto, trimestral o más según el alcance. Es a medida.`,
      `${DELIVERY}. El pago de los sitios web es 50 % al empezar y 50 % al publicar.`,
      "El mantenimiento mensual es opcional y se acuerda aparte.",
    ],
    ask: "¿Cuál de las tres se parece más a lo que necesitás?",
  },
  {
    n: "06",
    title: "Mostrale ejemplos de estilos",
    open: { label: "Proyectos", href: "/#proyectos" },
    say: [
      "Elegí el rubro del cliente (café, restaurante, heladería, barbería) y mostrale los tres niveles: básica, con diseño y motion, premium.",
      "Aclará que son ejemplos de estilo para que visualice el resultado, no trabajos entregados por AVRA.",
    ],
  },
  {
    n: "07",
    title: "Explicá cómo trabajamos",
    open: { label: "Cómo trabajamos", href: "/#como-trabajamos" },
    say: [
      "Primero una charla, después se define el alcance, se diseña y se publica. Todo con fecha: máximo 2 semanas desde el kick-off.",
      "Matías, el fundador, atiende a cada cliente. Si el cliente quiere hablar con él antes de decidir, se agenda.",
    ],
  },
  {
    n: "08",
    title: "Cerrá con un paso chico",
    open: { label: "Hablemos", href: "/#hablemos" },
    say: [
      "No pidas la venta en frío. Pedí el siguiente paso: que complete el formulario corto o que le escriba a Matías por WhatsApp desde el mismo celular.",
      "Mandale el link de la landing por WhatsApp para que la vuelva a mirar con calma.",
    ],
  },
];

export const OBJECTIONS: { q: string; a: string }[] = [
  { q: "\u201CEs caro\u201D", a: `Mostrale que Esencial arranca en ${usd(550)} y que Crecimiento son solo ${usd(240)} más. Preguntale cuánto vale para él un cliente nuevo por mes.` },
  { q: "\u201CYa tengo una página\u201D", a: "Abrila juntos y mirá si carga rápido en el celular, si tiene un solo botón claro y si mide algo. Si falla en eso, ahí está la oportunidad." },
  { q: "\u201CNo tengo tiempo\u201D", a: `${DELIVERY}. Nosotros hacemos el trabajo; a él le pedimos fotos, textos básicos y alguna reunión corta.` },
  { q: "\u201C¿Tienen clientes de mi rubro?\u201D", a: "No inventes casos. Decí la verdad: es un estudio nuevo, y por eso Matías atiende cada proyecto en persona. Mostrale los ejemplos de estilo de su rubro." },
  { q: "\u201CLo pienso\u201D", a: "Preguntale qué le falta para decidir y agendá una fecha concreta para volver a hablar. Dejale el link de la landing." },
];

export const SALES_RULES = [
  "Nunca prometas resultados ni cifras que no estén en la landing. Si no sabés algo, decí \u201Clo consulto con Matías\u201D.",
  "No presentes los ejemplos de estilo ni los números del panel como trabajos de clientes de AVRA.",
  "No ofrezcas descuentos ni precios nuevos: los precios son los de la landing.",
];

export const HR_HERO = {
  title: "Te necesito para conseguir clientes. Es a comisión y a tu ritmo.",
  lead:
    "Soy Matías, fundador de AVRA. Empecé este proyecto hace un tiempo y funciona, pero yo solo no llego a prospectar a todos los negocios que podrían necesitarlo. Busco a alguien que me dé una mano.",
};

export const HR_BLOCKS: { title: string; body: string[] }[] = [
  {
    title: "La verdad, primero",
    body: [
      "AVRA es un estudio chico y reciente. No tiene una cartera enorme de clientes ni una oficina. Tiene un servicio concreto, precios claros, una landing que lo explica y un fundador que atiende a cada cliente.",
      "El cuello de botella soy yo: no doy abasto con la prospección. Por eso busco gente que quiera conseguir clientes y crecer conmigo, sabiendo en qué etapa estamos.",
    ],
  },
  {
    title: "Qué vendemos (en una frase)",
    body: [
      "Hacemos que los negocios reales (cafés, restaurantes, heladerías, barberías, comercios y más) conviertan a la gente que ya los encuentra en consultas, reservas y ventas: con una landing o sitio web, marketing medido y, si quieren, lectura de su local en datos.",
      `Los planes arrancan en ${usd(550)} (Esencial), ${usd(790)} (Crecimiento) y desde ${usd(5500)} por proyecto (Escala). ${DELIVERY}.`,
    ],
  },
  {
    title: "Qué harías vos",
    body: [
      "Prospectar: encontrar negocios que podrían necesitar una landing o marketing medido, por WhatsApp, redes, mail o en persona.",
      "Presentar: mostrar la landing de AVRA como presentación, con el guion de la pestaña \u201CPara vendedores\u201D.",
      "Pasarme el contacto interesado: yo hago la propuesta, el cierre y todo el trabajo. Vos no tenés que diseñar, programar ni entregar nada.",
    ],
  },
  {
    title: "Cómo se gana",
    body: [
      "Es 100 % a comisión. No hay sueldo fijo, no hay horarios y no hay cupo mínimo.",
      "Cobrás una comisión por cada cliente que cerremos gracias a vos. El porcentaje exacto, cuándo se paga y qué cuenta como \u201Ccliente tuyo\u201D lo dejamos por escrito antes de empezar, para que no haya sorpresas para ninguno.",
      "Si un cliente que trajiste sigue con mantenimiento o suma servicios, lo conversamos y lo ponemos en ese mismo acuerdo.",
    ],
  },
  {
    title: "Incentivos",
    body: [
      "Bonos por cerrar proyectos de mayor alcance (Escala).",
      "Un plus por traer clientes que se quedan con el servicio mensual.",
      "Más responsabilidad a medida que funcione: si vas bien, podés pasar de prospectar a coordinar a otros vendedores.",
      "Todo esto se confirma en el acuerdo escrito. No te prometo nada que no esté ahí.",
    ],
  },
  {
    title: "Tus tiempos son tuyos",
    body: [
      "Podés dedicarle unas horas por semana o más, mientras estudiás o trabajás en otra cosa. Nadie te mide horas: se mide lo que se cierra.",
      "Yo te acompaño: te paso los materiales, respondo tus dudas por WhatsApp y atiendo a los clientes que traigas.",
    ],
  },
  {
    title: "Qué tenés que traer",
    body: [
      "Ganas de hablar con dueños de negocios y de insistir con respeto.",
      "Ser honesto con lo que se promete. Es la única regla que no se negocia.",
      "No hace falta experiencia previa en ventas: te enseño el método y vas probando.",
    ],
  },
];

export const HR_STEPS = [
  "Me escribís por WhatsApp o mail y charlamos 20 minutos.",
  "Mirás la landing y la pestaña \u201CPara vendedores\u201D, y me decís si te cierra.",
  "Firmamos el acuerdo de comisión por escrito.",
  "Hacés tus primeros contactos y yo te acompaño en las primeras reuniones.",
];
