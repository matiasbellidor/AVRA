// Questions from AVRA's commercial proposal (1/12/2026): real objections, not template FAQ.
import { usd } from "@/lib/format";

const NBSP = String.fromCharCode(160); // keeps "50 %" on one line

export const FAQ = [
  {
    q: "¿Qué hace AVRA exactamente?",
    a: "Hacemos sitios corporativos, landing pages y crecimiento en redes, y a todo le sumamos medición con datos y KPIs: consultas, ventas y costo por cliente. Si tenés un local físico, también podemos medir de forma anónima cómo lo usa la gente.",
  },
  {
    q: "¿Tengo que contratar los tres servicios?",
    a: "No. Digital Experience es la base. Growth & Marketing y Vision Intelligence se suman solo si te sirven.",
  },
  {
    q: "¿Cuánto tarda la web?",
    a: "Entrega en un máximo de 2 semanas desde el kick-off, siempre que nos pases los materiales y apruebes el diseño en 48 h.",
  },
  {
    q: "¿Por qué los precios son “desde”?",
    a: "Porque Growth & Marketing y Vision Intelligence cambian según cuántas redes manejás, cuántas piezas por mes, cuánta pauta y cuántos locales. Te damos un número cerrado después del diagnóstico.",
  },
  {
    q: "¿Cómo se paga si estoy en pesos?",
    a: `Los precios están en dólares y se pagan en pesos al tipo de cambio del día de pago. Proyectos: 50${NBSP}% al inicio y 50${NBSP}% al lanzamiento.`,
  },
  {
    q: "¿La web va a ser mía?",
    a: "Sí. Código, diseño y dominio quedan a tu nombre al completar el pago.",
  },
  {
    q: "¿Puedo editar los contenidos yo?",
    a: "Sí. En los planes Negocio e Integral dejamos un panel simple y una capacitación breve.",
  },
  {
    q: "¿La pauta publicitaria está incluida?",
    a: "No. Nuestro fee cubre la gestión; la inversión en anuncios la pagás directo a Meta o Google.",
  },
  {
    q: "¿Cómo miden si funcionó?",
    a: "Fijamos objetivos con tus datos actuales en el diagnóstico (consultas, reservas, turnos, costo por cliente) y reportamos contra esos números.",
  },
  {
    q: "¿Vision Intelligence reconoce a las personas?",
    a: "No. Detecta siluetas y cuenta de forma anónima. No hay reconocimiento facial, no se identifica a nadie y no guardamos imágenes de personas: solo métricas agregadas como ocupación, filas o tiempos de espera.",
  },
  {
    q: "¿Es legal medir a los clientes con cámaras?",
    a: `El sistema se diseña para no tratar datos que identifiquen a personas y se acompaña con cartelería informativa en el local. El marco aplicable se valida con asesoramiento legal en cada caso, antes de instalar.`,
  },
  {
    q: "¿Necesito cámaras nuevas?",
    a: "Depende de las que tengas. Lo definimos en la visita al local: si sirven, se usan; si no, te decimos qué hace falta antes de cotizar.",
  },
  {
    q: "¿Qué pasa después del lanzamiento?",
    a: `Podés seguir con mantenimiento mensual (${usd(45)} a ${usd(70)}), sumar Growth & Marketing o quedarte con la web funcionando sin abono.`,
  },
  {
    q: "¿Trabajan en todo el país?",
    a: `Sí, en toda Argentina. Digital Experience y Growth & Marketing funcionan en remoto; Vision Intelligence requiere una visita al local.`,
  },
];
