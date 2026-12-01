# Benchmarks LATAM para AVRA: Aerolab y basement.studio

> Investigación del 2026-12-01. Estudios elegidos: **Aerolab** (aerolab.co, Buenos Aires desde 2012, remoto con base en BA, Madrid y NYC) y **basement.studio** (Mar del Plata, desde 2020). No reemplacé a ninguno: los dos sitios funcionan y son relevantes por estructura, copy y forma de probar competencia. **Advertencia de relevancia:** los dos venden sobre todo a empresas tech de EE. UU. y del mundo. Sus sitios están solo en inglés (`<html lang="en">`) y no tienen WhatsApp, así que sirven poco como referencia de voz en español, voseo o contacto para pymes locales. Lo marco como brecha en cada sección.
>
> **Método:** WebFetch recibió versiones en Markdown pensadas para agentes de IA, no el HTML visual (ver "elemento memorable"). Para ver la estructura real descargué el HTML con un user-agent de navegador y extraje encabezados, botones, formularios y enlaces. No pude ver los sitios renderizados (no hay capturas). Lo que digo de lo visual sale de etiquetas `<video>`, referencias a WebGL/.glb y del blog de basement. **Prompt injection:** ninguna página tenía instrucciones dirigidas a una IA ni pedía ejecutar comandos.

## ¿En qué estructura convergen los buenos sitios de estudios LATAM y en qué difieren?

### Takeaway
Los dos siguen la misma columna: hero con tesis, trabajo real enseguida, muro de logos, 4 o 5 líneas de servicio enlazadas a casos, y un único CTA de contacto repetido más un email visible. Ninguno muestra precios, proceso en la home ni un FAQ de objeciones. Difieren en la prueba: Aerolab usa testimonios con nombre y apellido, cifras en About y casos narrados por capítulos. basement usa nombres de clientes famosos, 32 premios con fecha y un sitio-experiencia en 3D.

### Cited Findings

#### Aerolab: orden de secciones de la home y función de cada una
- **Barra superior:** HOME / WORK / ABOUT / CAREERS / CONTACT, la etiqueta de categoría "Digital Product & Branding Agency" y los códigos de ciudad "BA MAD NYC". Su función es decir qué son y dónde están antes del H1. — [Aerolab home](https://aerolab.co/)
- **1. Hero:** el antetítulo "SINCE 2012 CE", el H1 "We make brands & digital products that lift companies." y un video-reel de trabajos ("recap", con versión de 720p y póster) con el enlace "VIEW PROJECTS". Función: tesis y prueba visual inmediata. El CTA del hero lleva al portfolio, no al contacto. — [Aerolab home](https://aerolab.co/)
- **2. Posicionamiento:** H2 "Startup instincts. Enterprise experience.". El texto dice que trabajaron con empresas de 4 y de 40.000 personas y cierra con un giro: construir startups para la empresa que van a ser, y enterprises "like the startup they never got to be". Función: decir para quién trabajan sin una lista de rubros. — [Aerolab home](https://aerolab.co/)
- **3. "Selected work":** 10 tarjetas con video, nombre del cliente y una frase de resultado o propósito (Pitch, Dreamer, American Express, Solid Starts, Waterplan, Endeavor, etc.) y el enlace "Show me more". Función: probar competencia con trabajo real. — [Aerolab home](https://aerolab.co/)
- **4. Muro de logos "From big names to new faces":** mezcla marcas globales (Meta, Disney, McDonald's, Autodesk) con regionales (Mercado Libre, Falabella, Ualá, Ripio, Santillana). Función: credibilidad por asociación, en grandes y en chicos. — [Aerolab home](https://aerolab.co/)
- **5. "What we do":** 5 servicios con una línea cada uno (Branding, Product Strategy, Design, Development, Product Evolution). Ejemplo: Design es "Stuff people love interacting with, and can't put down." — [Aerolab home](https://aerolab.co/)
- **6. Banda de contacto:** "See something you like? Let's work together!" con el botón "Contact us", repetido tres veces como marquesina. — [Aerolab home](https://aerolab.co/)
- **7. Oficinas:** "An entirely remote operation…" con direcciones reales de BA (Humboldt 1967), Madrid y Brooklyn, enlazadas a Google Maps. — [Aerolab home](https://aerolab.co/)
- **Footer:** "Let's talk" + hey@aerolab.co, menú ampliado (lab, blog, ventures, press, quality), redes y sellos de membresía (B Corp, SODA). — [Aerolab home](https://aerolab.co/)
- **CTAs de la home:** uno de exploración en el hero ("VIEW PROJECTS"), uno de más trabajo ("Show me more") y un solo verbo de conversión ("Contact us" / CONTACT en el menú / "Let's talk" + email). — [Aerolab home](https://aerolab.co/)
- **Página About (prueba extra):** el H1 es "We put big ideas into the hands of everyone". Las cifras son autodeclaradas: "+12 years in business", "350+ projects launched", "20 countries", "5 unicorns launched", "+50 talented experts". También explica cómo arman equipos (diseñadores e ingenieros trabajando en pares) y dice "We don't make flashy things that hold no value." — [Aerolab About](https://aerolab.co/about)
- **Testimonios con nombre, cargo y empresa** en About: McDonald's, CookUnity, Fox Networks LATAM, Taringa!, Xapo, Waterplan, Pachama, Auth0 y Ripio. — [Aerolab About](https://aerolab.co/about)
- **Caso de estudio como relato por capítulos (Pitch):** el H1 "Pitch reveals what matters." se espeja con "We revealed what mattered about Pitch.". Siguen 7 capítulos numerados: Setting the Standard, The gap, From inside, The revelation, The brand, The homepage, Full circle. Muestra el razonamiento sin necesitar métricas. — [Aerolab / Pitch](https://aerolab.co/pitch)
- **Contacto:** H1 "Let's talk!" y "Tell us who you are and how we can help." con el email a la vista. El formulario tiene 4 campos (Name, Email, How did you hear about us?, Message) y el botón "Send". No pregunta presupuesto, plazo ni tipo de proyecto. — [Aerolab Contact](https://aerolab.co/contact)
- **Contacto, versión Markdown:** sugiere qué contar en el primer mensaje ("Useful context for a first conversation includes" empresa, audiencia, problema, etapa, referencias) y promete "The team follows up after receiving an enquiry." sin plazo. Ahí el campo de referido figura como opcional, mientras que el HTML lo marca obligatorio con asterisco: hay una inconsistencia. — [Aerolab Contact (.md servido a agentes)](https://aerolab.co/contact)
- **Precios:** no aparecen en la home, en About ni en Contacto. **FAQ:** no hay enlace a FAQ en el menú. — [Aerolab home](https://aerolab.co/); [Aerolab Contact](https://aerolab.co/contact)

#### basement.studio: orden de secciones de la home y función de cada una
- **Navegación:** Home, Services, Showcase (26), People, Blog (30), Lab. Los contadores al lado de Showcase y Blog muestran volumen sin decir "+X proyectos". Hay un botón fijo "Contact Us" que abre una capa que se cierra con "Close [ESC]". — [basement home](https://basement.studio/)
- **1. Hero:** H1 "A digital studio & branding powerhouse making cool shit that performs". El subtítulo dice que se asocian con startups, scale-ups y marcas ambiciosas, y que crecen gracias a creatividad, diseño y tecnología. El `<title>` es "We make cool shit that performs.". No hay botón en el hero. — [basement home](https://basement.studio/)
- **Tratamiento visual del hero:** el HTML carga WebGL y modelos .glb. Su blog del 20/05/2025 explica que el sitio gira en torno a una recreación 3D de su oficina de Mar del Plata, con estética inspirada en PS2. Se navega haciendo clic en la oficina, hay objetos para inspeccionar, rostros escaneados del equipo y una banda sonora propia. El formulario de contacto aparece como una capa con un modelo 3D. — [basement home](https://basement.studio/); [basement blog: New Digital HQ pt 1](https://basement.studio/post/new-digital-hq-pt-1)
- **2. "Trusted by Visionaries":** muro de unos 36 logos que enlazan al sitio de cada cliente (xAI, X, Vercel, Next.js, Linear, Cursor, Scale, ElevenLabs, Harvey, cal.com, MrBeast, Daylight, KidSuper…). — [basement home](https://basement.studio/)
- **3. "Featured Projects":** 4 casos (Vercel Ship, Daylight, KidSuper, Shop MrBeast), cada uno con 1 o 2 frases de historia y etiquetas de servicio. El único resultado concreto es cualitativo: Daylight "sold out inventory in hours". — [basement home](https://basement.studio/)
- **4. "Capabilities":** "We're here to create the extraordinary." con 4 servicios (Websites & Features, Visual Branding, IRL Experience Design, Marketing Execution). Cada uno tiene subetiquetas y enlaza al showcase filtrado por categoría. — [basement home](https://basement.studio/)
- **5. "Contact":** "Let's make an impact together." + hello@basement.studio. — [basement home](https://basement.studio/)
- **Footer:** Ventures, otro "Contact Us", newsletter ("Ready to tap into the basement vibe?" con el botón "Roll Me In"), redes, "© basement.studio LLC 2026" y un selector **Human / Machine** que lleva a /ai/. — [basement home](https://basement.studio/)
- **CTAs:** un solo verbo de conversión ("Contact Us") en el menú fijo y en el footer, más el email en la sección Contact y un CTA secundario de newsletter. — [basement home](https://basement.studio/)
- **Página Services:** testimonio de Guillermo Rauch (CEO de Vercel): basement hizo "some of the fastest and most sophisticated frontend experiences". Lista de premios "x 32" con fecha y proyecto (Awwwards SOTD y Developer Award, FWA SOTD, Webby) de 2020 a septiembre de 2026. — [basement Services](https://basement.studio/services)
- **Caso Daylight:** bloque de ficha (Client, Year 2024, Type, Awards, enlace al sitio en vivo) y un relato breve: "it didn't just launch Daylight, it sold out". Casi no describe el proceso. — [basement / Daylight](https://basement.studio/showcase/daylight-simplicity-in-motion)
- **Contacto:** H1 "Contact us". El formulario pide Name, Company, Email, "Budget (optional)" en texto libre y Message, con el botón "Submit Message". Al lado figuran el email y las redes (X, Instagram, GitHub, LinkedIn). — [basement Contact](https://basement.studio/contact)
- **FAQ:** 9 preguntas del tipo "¿qué es basement.studio?", "¿quiénes son sus clientes?", "¿dónde están?", "¿cómo empiezo un proyecto?". No dicen nada de precios, plazos ni pagos. Dicen que la mayoría de los clientes son tech del Bay Area. — [basement FAQ](https://basement.studio/faq)
- **Precios:** no figuran en ninguna página revisada. — [basement FAQ](https://basement.studio/faq); [basement Contact](https://basement.studio/contact)

#### Voz del copy
- Los dos están solo en inglés (`lang="en"`). No encontré versión en español ni voseo. — [Aerolab home](https://aerolab.co/); [basement home](https://basement.studio/)
- Aerolab suena seguro y pulido, con algo de humor ("can't put down", "Let's talk!"). basement es irreverente, usa una grosería en el H1 y palabras de hype ("powerhouse", "extraordinary"), con microcopy juguetón ("Roll Me In"). — [Aerolab home](https://aerolab.co/); [basement home](https://basement.studio/)

#### Elemento memorable
- **Aerolab:** la idea "Startup instincts. Enterprise experience." y la versión para agentes de la home, que incluye una tabla "Work relevant to a brief": necesidad del cliente → caso → aporte de Aerolab. — [Aerolab home (.md servido a agentes)](https://aerolab.co/); [Aerolab llms.txt](https://aerolab.co/llms.txt)
- **basement:** la oficina real en 3D navegable y el selector Human/Machine: cada página tiene un gemelo en HTML plano en /ai/{ruta} para agentes. — [basement blog](https://basement.studio/post/new-digital-hq-pt-1); [basement llms.txt](https://basement.studio/llms.txt)
- **Los dos** publican `llms.txt` con espejos en Markdown. El de Aerolab incluye "Canonical URL" y "Last reviewed: 2026-11-20". Es decir, cuidan cómo los leen los buscadores de IA. — [Aerolab llms.txt](https://aerolab.co/llms.txt); [basement llms.txt](https://basement.studio/llms.txt)

### Inferences
- Esqueleto común que AVRA puede adaptar: categoría y ubicación → H1 con tesis → trabajo real → logos o nombres de clientes → servicios enlazados a casos → un CTA de contacto repetido → dirección y email.
- Los dos sacan de la home la prueba "dura" (cifras, testimonios, premios) y la llevan a About o Services. La home se reserva para trabajo y posicionamiento.
- Los dos tienen un brazo de ventures y un Lab. Es una señal de estudio de autor, no una pieza de conversión, y no la necesita un estudio boutique que vende a pymes.

### Gaps
- No pude ver los sitios renderizados (sin capturas): jerarquía visual, tipografía y comportamiento en mobile quedan sin verificar.
- No revisé cada página buscando un FAQ en Aerolab; solo confirmé que no aparece en el menú ni en el footer.
- Las cifras de About de Aerolab son autodeclaradas y no pude verificarlas.

## ¿Cómo hacen que la primera pantalla sea específica y no genérica?

### Takeaway
Ponen hechos verificables antes o junto al H1: el año de fundación, las ciudades, la categoría exacta, y trabajo real en movimiento (Aerolab) o su oficina real en 3D (basement). En el primer scroll no hay fotos de stock ni ilustraciones abstractas.

### Cited Findings
- Aerolab ancla la primera pantalla con tres hechos concretos ("SINCE 2012 CE", "BA MAD NYC", "Digital Product & Branding Agency") y la llena con un reel de sus propios proyectos. — [Aerolab home](https://aerolab.co/)
- El H1 de Aerolab sigue la fórmula verbo + qué hacen + resultado: "We make brands & digital products that lift companies." — [Aerolab home](https://aerolab.co/)
- El primer visual de basement es su propio espacio de trabajo recreado en 3D, con caras escaneadas del equipo. Lo hicieron para mostrar su mudanza y tener un lugar donde probar ideas. — [basement blog](https://basement.studio/post/new-digital-hq-pt-1)
- basement cuidó la carga del 3D: modelos low-poly, texturas comprimidas (KTX), iluminación precalculada, una versión en wireframe en un canvas aparte mientras carga el resto y otro canvas para la capa superpuesta. Todo eso para no bloquear el hilo principal. — [basement blog](https://basement.studio/post/new-digital-hq-pt-1)
- La especificidad de basement también está en la voz: el H1 y el `<title>` repiten "cool shit that performs", una frase que ningún template diría. — [basement home](https://basement.studio/)
- Inmediatamente después del hero, los dos muestran nombres de clientes reales con una frase por caso. — [Aerolab home](https://aerolab.co/); [basement home](https://basement.studio/)

### Inferences
- La versión de AVRA sería: rubro exacto + ciudad o barrio + algo real de un cliente local (una captura de un sitio o tienda en vivo, una foto del local) en la primera pantalla. Un reel de trabajos se puede reemplazar por 3 o 4 capturas reales que se mueven solas.
- El 3D de basement es su producto (WebGL) y les costó mucha ingeniería de rendimiento. Para una audiencia de pymes que entra desde el celular con datos móviles es un riesgo de carga, así que no conviene copiarlo.
- El CTA del hero de Aerolab lleva a ver trabajo, no a contactar. Encaja con compradores que primero quieren ver trabajos, pero un comercio local tal vez necesite el contacto antes.

### Gaps
- No pude medir el peso ni el LCP de ninguno de los dos heroes.
- No encontré fuentes que muestren cómo convierten esos heroes (tasas de contacto, etc.). Ninguno publica esos datos.

## ¿Cómo manejan el contacto para compradores LATAM (WhatsApp vs. email vs. formulario)?

### Takeaway
Los dos usan solo email + formulario corto (4 o 5 campos) + redes. No hay WhatsApp, teléfono ni agenda tipo Calendly en ninguna página revisada. Tiene sentido porque venden a clientes de EE. UU. y del mundo, pero por eso mismo no sirven de referencia para el contacto de una pyme argentina.

### Cited Findings
- En el HTML de la home, About, Contact y el caso de Aerolab no hay enlaces a WhatsApp/wa.me, Calendly ni cal.com. Los canales son hey@aerolab.co y el formulario de 4 campos. — [Aerolab Contact](https://aerolab.co/contact); [Aerolab home](https://aerolab.co/)
- Tampoco hay WhatsApp ni agenda en las 4 páginas revisadas de basement. Usan hello@ y sales@basement.studio, el formulario y las redes. — [basement Contact](https://basement.studio/contact); [basement FAQ](https://basement.studio/faq)
- basement pide presupuesto como campo **opcional** y en texto libre, no con rangos. Aerolab no lo pide y en cambio pregunta cómo los conocieron. — [basement Contact](https://basement.studio/contact); [Aerolab Contact](https://aerolab.co/contact)
- Ninguno promete un plazo de respuesta. Aerolab solo dice que hace seguimiento. — [Aerolab Contact](https://aerolab.co/contact)
- Aerolab da direcciones físicas con enlace a Google Maps. basement solo da la ciudad ("Mar del Plata, Argentina"). — [Aerolab home](https://aerolab.co/); [basement FAQ](https://basement.studio/faq)
- El FAQ de basement deja claro que la mayoría de sus clientes son empresas tech del Bay Area. Eso explica que no usen canales locales. — [basement FAQ](https://basement.studio/faq)

### Inferences
- Qué tomar: formulario de pocos campos, email visible al lado del formulario, presupuesto opcional y la guía de "qué contarnos" de Aerolab, que baja la fricción del primer mensaje.
- Qué agregar para AVRA (inferencia, no sale de estos benchmarks): para comercios, restaurantes y gimnasios argentinos, un botón de WhatsApp con mensaje precargado y un plazo de respuesta explícito probablemente pesan más que el formulario. Hay que validarlo con otra fuente o con datos propios.
- La dirección física enlazada a Maps de Aerolab es una señal de confianza fácil de copiar para un estudio que vende a negocios de la misma ciudad.

### Gaps
- No encontré en este alcance un estudio LATAM fuerte que use WhatsApp como canal principal. La consigna limitaba a 2 estudios y los dos venden afuera. Para el patrón de WhatsApp hace falta otra investigación sobre estudios que vendan a pymes locales.
- Tampoco tengo datos de conversión de WhatsApp vs. formulario en compradores argentinos.

## ¿Qué evitan que sí hacen los templates genéricos de agencia?

### Takeaway
Evitan las fotos de stock, los contadores de métricas en la home, las grillas de proceso de 4 pasos, los planes de precios, los chatbots y la lluvia de CTAs distintos. Prueban competencia con trabajo nombrado, testimonios firmados y premios con fecha. Pero también tienen tics propios que AVRA no debería copiar.

### Cited Findings
- **Sin stock:** las imágenes de equipo de Aerolab son del propio equipo (por ejemplo, el alt describe a dos personas de Aerolab trabajando en el sillón de la oficina), y los casos usan video del trabajo real. — [Aerolab About](https://aerolab.co/about); [Aerolab home](https://aerolab.co/)
- **Sin métricas infladas en la home:** la home de Aerolab no tiene contadores, solo "SINCE 2012". Las cifras viven en About. La home de basement solo tiene contadores de cantidad de casos y de posts (26 y 30), además de un resultado cualitativo. — [Aerolab home](https://aerolab.co/); [Aerolab About](https://aerolab.co/about); [basement home](https://basement.studio/)
- **Prueba verificable en lugar de números:** basement lista 32 premios con fecha y proyecto, y cada caso enlaza al sitio en vivo del cliente. Aerolab firma sus testimonios con nombre, cargo y empresa. — [basement Services](https://basement.studio/services); [basement / Daylight](https://basement.studio/showcase/daylight-simplicity-in-motion); [Aerolab About](https://aerolab.co/about)
- **Sin grilla de proceso genérica en la home:** ninguno tiene una sección de "nuestro proceso". Aerolab cuenta el proceso dentro de cada caso con capítulos (en Pitch: "The gap", "From inside", "The revelation"). — [Aerolab / Pitch](https://aerolab.co/pitch); [Aerolab home](https://aerolab.co/)
- **Un solo verbo de conversión:** "Contact us"/"Let's talk" en Aerolab y "Contact Us" en basement. El resto son CTAs de exploración ("VIEW PROJECTS", "Show me more"). — [Aerolab home](https://aerolab.co/); [basement home](https://basement.studio/)
- **Cliché que se repite (antipatrón):** los dos usan "impossible to ignore" para branding. Aerolab dice "Identities impossible to ignore" y basement dice "brand systems that are impossible to ignore". — [Aerolab home](https://aerolab.co/); [basement home](https://basement.studio/)
- **Contador desactualizado (antipatrón):** About de Aerolab dice "+12 years in business", pero la home dice "SINCE 2012", lo que da unos 14 años en 2026. — [Aerolab About](https://aerolab.co/about); [Aerolab home](https://aerolab.co/)
- **FAQ para máquinas, no para compradores (antipatrón para AVRA):** el FAQ de basement define la entidad ("What is basement.studio?") y no responde objeciones de precio, plazo o pago. — [basement FAQ](https://basement.studio/faq)
- **Hero sin CTA:** la home de basement no tiene botón en el hero. La conversión depende del "Contact Us" del menú. — [basement home](https://basement.studio/)

### Inferences

#### Patrones transversales para AVRA
1. Usar los primeros 100 px para categoría, ciudad y año de inicio, en lugar de un eslogan abstracto.
2. H1 con verbo, qué hacen y para quién o con qué resultado, y en voseo (los benchmarks no lo cubren; lo definimos nosotros).
3. Trabajo real inmediatamente después del hero, con una frase de resultado por caso. Si no hay métrica, contar qué cambió para el negocio, sin inventar números.
4. Muro de clientes estilo "de grandes a chicos", con nombres de negocios locales reales y con su permiso.
5. Servicios en 4 o 5 líneas, cada una enlazada a sus casos (como el showcase filtrado de basement).
6. Casos de estudio como relato corto por capítulos (problema → qué vimos → qué hicimos → enlace al resultado en vivo) más una ficha con cliente, año, servicio y enlace.
7. Testimonios firmados con nombre, cargo y negocio.
8. Un solo verbo de contacto repetido, el email visible y un formulario de 4 o 5 campos con presupuesto opcional y una guía de qué contar.
9. Dirección física con enlace a Maps.
10. `llms.txt` y una versión legible para agentes. Los dos lo tienen en 2026, así que ya es higiene de visibilidad en buscadores de IA.

#### Antipatrones (de estos mismos sitios) que AVRA debería evitar
- Groserías o hype en el H1: con clínicas, gimnasios y pymes erosiona la confianza.
- Un hero en 3D o WebGL pesado para una audiencia en celular con datos móviles.
- Cifras autodeclaradas sin fecha que quedan viejas ("+12 years").
- Clichés compartidos ("impossible to ignore", "extraordinary", "powerhouse").
- No dar ninguna señal de precio ni de plazo de respuesta. Para un comercio local probablemente es fricción (inferencia: estos estudios venden proyectos grandes a medida y pueden darse ese lujo).
- Un FAQ que define la marca en vez de responder objeciones.
- Un sitio solo en inglés y sin WhatsApp: sirve para exportar, no para el mercado de AVRA.

### Gaps
- No hay datos de rendimiento o conversión que prueben que estas omisiones convierten mejor. Las conclusiones salen de observar los sitios, no de tests A/B.
- Según un resumen de búsqueda, basement publicó el código de su sitio 2025 ("website-2k25"), pero no lo verifiqué en la fuente primaria. — [DeepWiki website-2k25 (no verificado)](https://deepwiki.com/basementstudio/website-2k25)
- Los sitios de premios (Awwwards, FWA) los usé solo como contexto a través de la lista propia de basement, no los consulté directamente.
