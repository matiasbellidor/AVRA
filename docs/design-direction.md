# Dirección de diseño: rediseño de AVRA

Fase 1 del rediseño (rama `redesign/avra`, 2026-12-01). Este documento se aprueba antes de tocar código. Lo que dice acá manda sobre la implementación de las fases 2 a 4.

> **Actualización (2026-12-01, noche).** Matías volvió a pasar el prompt maestro del sitio con "continuá con el trabajo", y ese prompt es la fuente principal. Resuelve las preguntas de la sección 14 así: (1) se queda el recorrido de 5 escenas (opción A), ahora en modo sin costo, Stage A: capas 2.5D y costuras con zoom continuo atadas al scroll; (2) el formulario se queda (§6 y §9 del prompt); (5) el criterio es Lighthouse móvil ≥ 75 en rendimiento y ≥ 90 en el resto; (6) Satoshi, con IBM Plex Mono solo para datos e IDs. El prompt también pide la palabra en itálica del titular, los servicios numerados, el proceso con números romanos y el monograma arrastrable (referencia Gestelt), así que esas propuestas de las secciones 2.2 y 6 quedan sin efecto. Siguen abiertas: (3) el nombre visible, (4) "Recomendado para empezar" y el reloj del header (el prompt lo nombra como referencia de Mila Stone; el pedido del rediseño decía sacarlo).

## 1. En cinco líneas

- **Un solo elemento memorable:** el camino de un cliente, del celular a la puerta del local, dibujado como una pila isométrica de tres capas que se abre cuando la tocás. Cada capa es un servicio. Todo lo demás queda quieto y sobrio.
- **El menta deja de ser decoración:** se usa solo para ese camino y para la acción principal. Si algo es menta, es parte del recorrido de un cliente o es el botón que lo empieza.
- **Tres actos de color, no secciones alternadas:** historia en noche (hero, servicios, Vision), decisión en crema (precios, proceso, objeciones) y contacto en noche.
- **Copy con cifras reales y objeciones reales:** precios desde USD 550, web en dos semanas, preguntas escritas como las haría un dueño de negocio, y un bloque "Lo que hacemos y lo que no" para las cámaras.
- **Menos JavaScript:** sin Motion en el header, sin reloj, sin fundidos por sección y sin el motor de scroll si se aprueba la opción B. El rendimiento hoy se pierde casi entero en tiempo de bloqueo.

## 2. Diagnóstico del sitio actual

### 2.1 Lo que ya funciona y se conserva
- Rutas, precios reales, copy en voseo, placeholders visibles en `content/placeholders.ts`, el enlace "Saltar al contenido", las leyendas de la Ley 25.326 y las cabeceras de seguridad.
- QA existente: 60 interacciones, axe sin violaciones y responsive de 320 a 1440 px. Se reutiliza en la Fase 4.
- El lenguaje isométrico de las escenas (`scripts/scenes.mjs`). Es propio, viene del tema (calle, local, plano) y es la base del elemento memorable.

### 2.2 Señales de diseño genérico que hay hoy
Comparado con la lista de la skill `frontend-design` y con antislop:

| Señal | Dónde | Qué se hace |
|---|---|---|
| Una palabra del titular en otro color e itálica | "Del clic al *cliente.*", "Tres servicios, *un mismo objetivo.*", "Tres formas *de empezar.*" | Titulares de un solo color. La fuerza la dan el tamaño y el corte de línea. |
| Etiqueta en mayúsculas espaciadas sobre cada título | "MARKETING & TECH PARA NEGOCIOS REALES", "SERVICIOS", "PLANES" con raya | Se eliminan. Si el título ya dice qué es la sección, no lleva etiqueta. |
| Metadatos unidos con punto medio | "LECTURA · SIMULACIÓN", "SIMULACIÓN · DATOS ILUSTRATIVOS" | Frases normales: "Datos simulados". |
| Monoespaciada para etiquetas chicas | IBM Plex Mono en contadores, reloj y tablero | Se saca la familia. Los números van en Satoshi. |
| Captura de producto hecha con barras grises | Teléfono del hero con renglones esqueleto | Se reemplaza por la pila, que muestra cosas reconocibles: una web, una vereda, un plano. |
| Tarjetas iguales con el mismo radio | Segmentos, servicios, planes | Listas y tablas donde el contenido es una lista o una comparación. Tarjeta solo donde agrupa algo que se toca. |
| Chips con borde para todo | Servicios dentro de cada segmento | Texto corrido. |
| "Recomendado para empezar" | Plan Negocio | No figura en la propuesta comercial ni en el brief. Se saca salvo que lo confirmes. |
| Numeración 01/02/03 en servicios | `SERVICE_LINKS` | Los servicios no son una secuencia. Números solo en el proceso, que sí lo es. |
| Fundido hacia arriba en cada bloque | `data-reveal` en casi todas las secciones | Se elimina. Una sola entrada orquestada en el hero. |
| Reloj "Argentina HH:MM ART" | Header | Se elimina (Fase 2). |
| Huecos vacíos entre secciones | Después de segmentos y de Vision | Ritmo de espaciado con tres medidas, no un `padding` fijo por sección. |

### 2.3 Rendimiento (detalle en `docs/baseline.md`)
- Lighthouse móvil con la CPU 4× por defecto: rendimiento de 62 a 84 según la página. Con la calibración 2× que corresponde a esta PC: de 76 a 99. Accesibilidad, buenas prácticas y SEO en 100 (98 en `/planes`, por el orden de títulos).
- FCP, LCP y CLS ya están en verde. **Todo lo que falta se pierde en TBT** (de 630 a 3.000 ms).
- `/privacidad` tiene 191 elementos y bloquea 740 ms: el piso es el JavaScript que corre en todas las páginas. El chunk del header (Motion y reloj) pesa 41,5 KB comprimido.
- La home y Vision suman 2,7 a 3 s de trabajo sin atribuir, por los cientos de puntos SVG del mapa de calor.

## 3. Qué se toma de las referencias

Informe completo con citas: `docs/reports/Patrones web de estudios boutique.md`. Notas por sitio en `docs/research_notes/Patrones web de estudios boutique/`. Las capturas de las referencias quedaron fuera del repo, a propósito.

| Referencia | Lo que se toma | Lo que no se toma |
|---|---|---|
| awam.lat | Producto mostrado en escenas locales creíbles en lugar de ilustración. Menú con una línea de descripción por ítem, escrita como habla el dueño, y alguna entrada en forma de pregunta ("Tengo un local, ¿me sirve?"). Preguntas frecuentes armadas sobre objeciones, con "no" honestos. Precios a la vista con nota de moneda. Una línea de cierre que se repite en todas las páginas. Voseo, titulares de 5 a 8 palabras con punto final. | Números de maqueta sin rótulo, menú de 35 ítems, galería de capturas sin texto, "Recomendado" sin fundamento. Violeta, Mona Sans e Inter: nada de su paleta ni de su tipografía. |
| gestelt.dev | Titular en dos oraciones (premisa y giro). Profundidad con capas livianas (AVIF de pocos KB) y paralaje solo con mouse. Bandas en movimiento que se detienen con "reducir movimiento". Proceso numerado porque es una secuencia real. Un único elemento 3D, cargado solo en equipos que lo bancan. CTAs de 1 a 3 palabras. | La pantalla que bloquea con "Entrar" (unos 7 s hasta el titular), el sonido, seis familias tipográficas, la falta de precios, los CTAs que mandan a Instagram y el salto forzado al inicio. En el celular su titular partido por líneas pierde los espacios ("BREVE.LA"): al partir líneas hay que conservar los espacios reales. |
| Aerolab y basement.studio (LATAM) | Una tesis en el hero, trabajo real enseguida, un solo CTA de contacto repetido y el email a la vista. | Muros de logos, hype y groserías, héroes 3D pesados para gente que entra con datos móviles. Hoy AVRA no tiene logos ni casos que mostrar. |
| Designjoy y KSD (internacionales) | Producto con nombre de lo que recibís y alcance en unidades que se cuentan (páginas, días, rondas de cambios). Lo que tiene que aportar el cliente. Precio antes de las preguntas. Un solo texto de CTA repetido. Una promesa de oferta que se repite (Designjoy: pausar cuando quieras; KSD: de lunes a viernes). | "$" sin moneda, cobro con tarjeta como camino principal, contacto solo por mail o llamada, urgencia de descuento sin fecha real. |

**Conclusión del informe que adopto:** sin clientes ni testimonios, la prueba de AVRA es la precisión de la oferta. Qué se compra, cuánto cuesta (con moneda, IVA y tipo de cambio), cuándo llega, qué no incluye y quién está detrás. La promesa que se repite es la que AVRA ya cumple por escrito: **la web en dos semanas desde el kick-off**. Va en el hero, en cada plan y en las preguntas.

El informe tomó el recorrido de scroll-world como decisión ya tomada, porque así figuraba en la nota del proyecto. La opción B de la sección 5 lo cambia; si elegís la A, su tabla de bloques vale tal cual.

## 4. Tema, audiencia y trabajo principal

- **Tema:** un estudio que une las tres partes por las que pasa un cliente antes de comprar en un negocio real: la pantalla (web y redes), la calle (Maps, anuncios, cartel) y el local (cuánta gente entra y qué hace adentro).
- **Audiencia:** dueños y encargados de comercios, gastronomía, gimnasios, clínicas y pymes de Argentina. No son técnicos, miran desde el celular y escriben por WhatsApp.
- **Trabajo de la página:** que en 8 segundos se entienda qué hace AVRA y cuánto cuesta empezar, y que escribir sea fácil.
- **Vocabulario visual del tema:** vidrieras, veredas, el plano de un local visto desde arriba, el pin de Maps, el chat de WhatsApp, horarios de atención. De ahí sale el diseño, no de "tecnología" en abstracto.

## 5. El elemento memorable

### Opción B (recomendada): la pila del negocio
Una pieza isométrica en el hero con tres capas apiladas, dibujadas con el mismo sistema de proyección de las escenas actuales:

1. **Pantalla** (arriba): un celular con una web y un pin de Maps. Es Digital Experience.
2. **Calle** (medio): una vereda con la vidriera, el cartel y un anuncio. Es Growth & Marketing.
3. **Local** (abajo): el plano del local visto desde arriba, con puntos anónimos y zonas. Es Vision Intelligence.

**Cómo se comporta:**
- **Cerrada**, las tres capas forman un solo bloque, como un edificio.
- **Al entrar a la página** se abre una vez: las capas se separan y una línea menta baja desde el toque en el celular, cruza la vereda y entra por la puerta del local. Es "del clic al cliente" dibujado.
- **Debajo** hay un control de tres botones (Pantalla, Calle, Local). Elegir uno resalta su capa y cambia el texto de al lado: qué incluye, desde cuánto y un enlace al servicio.
- **Mouse, teclado y toque hacen lo mismo.** Las flechas se mueven entre botones, y tocar una capa equivale a elegir su botón.
- **Con "reducir movimiento"** se muestra abierta, con la línea ya dibujada y sin animación.

**Por qué es la mejor apuesta:**
- **Cuenta la historia en la primera pantalla.** Hoy hacen falta cinco pantallas de scroll fijado antes de ver servicios y precios.
- **Muestra lo que AVRA vende, no una metáfora.** Lo que se ve es una web, una vereda y un plano de local. Ningún otro estudio de webs vende el conteo en el local, así que esa capa ya diferencia.
- **Es liviana.** Tres imágenes AVIF/WebP de pocos KB y un SVG chico para la línea y los focos. Se va el motor de scroll, se van cinco escenas grandes y se van los 1.100 nodos del mapa de calor.
- **Toma la idea de la spec de Syntra (un objeto que se abre en capas con sentido) sin usar su código** (ver sección 10).
- **Las escenas actuales no se pierden:** pasan a ser la imagen de cabecera de cada página de servicio.

### Opción A: conservar el recorrido de scroll-world
- Se queda el recorrido de 5 escenas como único elemento memorable.
- El hero pasa a ser solo tipográfico, con titular, bajada y CTAs, sin teléfono esqueleto.
- Se optimiza el recorrido: el mapa de calor va rasterizado dentro del WebP y las escenas en AVIF.
- **Costo:** el mensaje llega recién en la cuarta pantalla en el celular, y la home sigue con el peso de rendimiento más alto. Con esta opción veo difícil llegar a 90 en la home.

## 6. Tokens

### 6.1 Color (6 valores, todos del brief de marca)

| Token | Hex | Rol | Contraste |
|---|---|---|---|
| `noche` | `#0B0F0D` | Fondo de los actos oscuros. Texto sobre crema. | Crema sobre noche 18,15:1 |
| `crema` | `#F8F8F6` | Texto sobre noche. Fondo del acto de decisión. | Noche sobre crema 18,15:1 |
| `menta` | `#00E676` | Solo el camino del cliente y la acción principal sobre noche. Nunca texto sobre crema (1,57:1). | Menta sobre noche 11,56:1; noche sobre menta 11,56:1 |
| `menta-honda` | `#007A3D` | Enlaces y acción principal sobre crema. | 5,13:1 sobre crema |
| `niebla` | `#A8B0AC` | Texto secundario sobre noche. | 8,70:1 |
| `grafito` | `#4A524E` | Texto secundario sobre crema. | 7,57:1 |

Las líneas divisorias son crema o noche con transparencia, no un color nuevo. El color de error del formulario (si se conserva el formulario) sigue el que ya existe y no entra en la paleta de marca.

### 6.2 Tipografía
Una sola familia: **Satoshi** (ya es la de la marca). Se saca IBM Plex Mono y la itálica de Satoshi, que solo servía para la palabra resaltada. Quedan 3 archivos: 400, 500 y 700.

| Rol | Peso | Tamaño (móvil → escritorio) | Interlineado | Espaciado |
|---|---|---|---|---|
| Titular de página (h1) | 700 | 44 → 96 px, `clamp()` según el ancho de la columna | 0,98 | −0,035 em |
| Título de sección (h2) | 700 | 32 → 56 px | 1,04 | −0,025 em |
| Subtítulo (h3) | 500 | 21 → 24 px | 1,2 | −0,01 em |
| Bajada | 400 | 18 → 21 px | 1,5 | 0 |
| Texto | 400 | 16 → 17 px | 1,6 | 0 |
| Detalle | 500 | 14 px | 1,45 | 0 |
| Precio | 700 | 40 → 56 px, cifras tabulares si la fuente las trae (se verifica en la Fase 3) | 1 | −0,02 em |

- Escala base 16 px con saltos de la escala clásica de Bringhurst (14, 16, 18, 21, 24, 36, 48, 72) y extremos fluidos.
- Siempre en minúscula de oración. Sin etiquetas en mayúsculas.
- Líneas de texto de 66 caracteres como máximo.
- El espaciado negativo solo va en tamaños de 32 px para arriba.

### 6.3 Espacio, radios y grilla
- **Ritmo de espaciado:** 8 / 16 / 24 / 40 / 64 / 104 px. Entre secciones se usa 104 o 64 según cuánto contenido tenga la sección, no siempre el mismo.
- **Radios:** 6 px en campos y botones de control, 999 px solo en el botón principal (es el único elemento redondo de la página) y 0 en imágenes y en la pila.
- **Grilla:** 12 columnas, ancho máximo de contenido 1280 px, márgenes de 20 / 32 / 56 px.
- **Alineación:** todo alineado a la izquierda. Nada centrado salvo el contenido del botón.
- **Toque:** mínimo 44 × 44 px.

## 7. Layout

**Concepto:** una columna de lectura a la izquierda y la pieza a la derecha en el hero; abajo, cada sección toma la forma de su contenido (lista, tablero, tabla, línea de tiempo, preguntas). La variación viene de la composición, no de alternar fondos.

### 7.1 Home, escritorio (1440 px)

```
┌───────────────────────────────────────────────────────────────────────────┐
│ ▲AVRA    Servicios ▾   Planes   Cómo trabajamos        [ Escribinos      ]│
│                                                        [ avra.digital... ]│
├──────────────────────────────────────────── NOCHE ────────────────────────┤
│                                                                           │
│  Del clic al cliente.                          ╱‾‾‾‾‾‾‾‾‾‾‾‾‾╲  Pantalla   │
│  Medimos todo                                 ╲_____________╱      ┊      │
│  el camino.                                    ╱‾‾‾‾‾‾‾‾‾‾‾‾‾╲  Calle  ┊   │
│                                               ╲_____________╱      ┊      │
│  Armamos tu web, movemos tus redes y           ╱‾‾‾‾‾‾‾‾‾‾‾‾‾╲  Local  ●   │
│  contamos cuánta gente entra a tu local.      ╲_____________╱             │
│                                                                           │
│  (●  Escribinos por WhatsApp )  Ver precios    [Pantalla][Calle][Local]   │
│  Webs desde USD 550, listas en dos semanas.    Tu web y tus redes...      │
│                                                desde USD 550 · Ver más    │
├───────────────────────────────────────────────────────────────────────────┤
│  cafeterías   gimnasios   clínicas   inmobiliarias   tiendas  ...  (II)   │  ← banda, con pausa
├───────────────────────────────────────────────────────────────────────────┤
│  Qué hacemos.                                                             │
│  ─────────────────────────────────────────────────────────────────────    │
│  Digital Experience     Landing o sitio, listo en 2 semanas.  desde 550   │
│  Growth & Marketing     Redes, contenido y campañas medidas.  a la carta  │
│  Vision Intelligence    Cuánta gente entra y cuándo.          plan Integ. │
├──────────────────────────────────────── NOCHE (sangrado) ─────────────────┤
│  Tu local, en números.           ┌──────────────────────────────────────┐ │
│  Lo que hacemos y lo que no:     │  tablero simulado (imagen + texto)   │ │
│  ✓ contamos personas             │  "Datos simulados"                   │ │
│  ✗ no identificamos a nadie      └──────────────────────────────────────┘ │
├──────────────────────────────────────────── CREMA ────────────────────────┤
│  Cuánto cuesta.                                                           │
│           Presencia        Negocio         Integral                       │
│  Precio   USD 550          USD 790         USD 9.500 + 2.200/mes          │
│  Incluye  ...              ...             ...                            │
│  Precios en dólares. Se pagan en pesos al tipo de cambio [TIPO_CAMBIO].   │
├───────────────────────────────────────────────────────────────────────────┤
│  Dos semanas, sin sorpresas.                                              │
│  1 Diagnóstico ── 2 Diseño ── 3 Desarrollo ── 4 Lanzamiento               │
├───────────────────────────────────────────────────────────────────────────┤
│  Lo que nos preguntan.        ¿Cuánto tarda la web?                 +     │
│                               ¿Qué tengo que mandarles?             +     │
├──────────────────────────────────────────── NOCHE ────────────────────────┤
│  Contanos qué vendés.                                                     │
│  avra.digital.studio@gmail.com  [Copiar]   [Escribir un mail]  WhatsApp   │
└───────────────────────────────────────────────────────────────────────────┘
```

### 7.2 Home, celular (390 px)

```
┌──────────────────────────┐
│ ▲AVRA                 ☰  │
├────────── NOCHE ─────────┤
│ Del clic al              │
│ cliente. Medimos         │
│ todo el camino.          │
│                          │
│ Armamos tu web, movemos  │
│ tus redes y contamos     │
│ cuánta gente entra.      │
│                          │
│ (● Escribinos por WA  )  │
│ Ver precios              │
│ Webs desde USD 550,      │
│ en dos semanas.          │
│                          │
│   ╱‾‾‾‾‾‾‾╲              │
│   ╲_______╱  pila        │
│   ╱‾‾‾‾‾‾‾╲  (ancho      │
│   ╲_______╱   completo)  │
│ [Pantalla][Calle][Local] │
│ Texto de la capa elegida │
├──────────────────────────┤
│ banda de rubros  (II)    │
├──────────────────────────┤
│ Qué hacemos.             │
│ Digital Experience       │
│ Landing o sitio, en 2... │
│ desde USD 550        →   │
│ ──────────────────────── │
│ Growth & Marketing ...   │
└──────────────────────────┘
```

En el celular, los CTAs van antes de la pila: lo primero que ve el dueño es qué hacemos, cuánto sale y cómo escribir.

### 7.3 Secciones por página
- **Home:** hero con la pila, banda de rubros, qué hacemos (lista de tres filas), Vision (tablero simulado y "Lo que hacemos y lo que no"), cuánto cuesta (tabla), proceso de dos semanas, 6 preguntas de objeción y contacto. Salen de la home: "Proyectos" (eran conceptuales, vuelve cuando haya un caso real con permiso) y los segmentos con tarjetas (los absorben la banda y las preguntas del menú). "Equipo" pasa a un bloque chico "Quién está detrás" dentro de contacto, con `TODO(content)` para nombre, rol y foto.
- **Servicios (×3):** cabecera con su escena isométrica actual, qué incluye en unidades que se cuentan, qué necesitamos de vos, desde cuánto, preguntas del servicio y la línea de cierre.
- **Planes:** tabla comparativa (se arregla el orden de títulos), extras sueltos, qué no incluye, condiciones y preguntas.
- **Contacto:** email visible con copiar y `mailto`, WhatsApp, qué pasa después de escribir y, según tu respuesta, el formulario.
- **Privacidad:** igual que hoy. Se ajusta solo lo que cambie con la decisión del formulario.

### 7.4 Navegación con descripciones
Servicios ▾ abre tres filas con nombre y una línea en palabras del dueño, más una entrada en forma de pregunta: "Tengo un local, ¿me sirve?" → Vision Intelligence. En total 4 entradas de primer nivel. En el celular, el menú muestra las mismas descripciones, el email y WhatsApp.

## 8. Movimiento

| Tipo | Qué | Detalle |
|---|---|---|
| Entrada orquestada (una sola) | Logo de la intro → titular por líneas → la pila se abre → la línea menta baja | La intro sigue durando menos de 1 s y no bloquea: el contenido se pinta debajo. Una vez por sesión. Titular: `translateY` sin opacidad, para no demorar el LCP. Pila: 700 ms con 70 ms entre capas. Línea: 900 ms. Unos 1,8 s después de la intro. |
| Respuesta a una acción | Elegir capa, abrir menú y desplegable, pregunta frecuente, copiar email, presionar botón | 120 a 220 ms, solo `transform` y `opacity`. Las preguntas se despliegan con `grid-template-rows`. |
| Ambiente (único) | Banda de rubros | 40 s por vuelta, botón de pausa (WCAG 2.2.2), se detiene fuera de pantalla y queda quieta con "reducir movimiento". |
| Profundidad | Paralaje de la pila con el mouse | ±6 px, solo con puntero fino y sin "reducir movimiento". Candidato a sacar en la autocrítica final ("sacarse un accesorio"). |

Lo que se elimina: fundidos por sección (`data-reveal` y `RevealObserver`), Motion en el header y la flecha decorativa del scroll.

Todo lo que hoy depende del hover (desplegable de servicios, vista previa de una capa) tiene su equivalente con clic, Enter/Espacio, Esc y toque.

## 9. Reglas de copy (se aplican con `ux-copy` en la Fase 3)

- Voseo. Titulares de 5 a 9 palabras con punto final, en dos oraciones cuando hay un giro.
- Números solo si son reales: USD 550 / 790 / 9.500 + 2.200 por mes y dos semanas desde el kick-off (con materiales y aprobación en 48 h, según la propuesta). Nada más.
- CTAs con verbo y destino, de 1 a 3 palabras: "Escribinos por WhatsApp", "Ver precios", "Copiar email", "Escribir un mail". El mismo texto cada vez que se repite.
- Debajo del CTA principal, qué contiene la respuesta: preguntas sobre tu negocio y un rango de precio. El tiempo de respuesta queda en `TODO(content)` hasta que lo definas.
- Vision Intelligence: verbos precisos y comprobables. "Cuánta gente entra", nunca "quién entra". El bloque "Lo que hacemos y lo que no" sale de lo que dice el brief (sin reconocimiento facial, video procesado y descartado, solo números agregados, cartel en el local). Dónde se guardan los datos queda en `TODO(content)`.
- Precios siempre con "USD", si incluyen IVA y la nota de moneda (`[IVA]` y `[TIPO_CAMBIO]` siguen en `TODO(content)`).
- Una línea de cierre que se repite en todas las páginas.
- **Orden de las preguntas** (del informe, con respuestas reales o `TODO(content)`):
  1. Cuánto tarda.
  2. Qué incluye el precio desde USD 550.
  3. Cuánto tiempo le pide al dueño.
  4. Si el sitio y el dominio quedan a su nombre.
  5. Qué pasa si el diseño no le gusta.
  6. Cómo se paga en pesos.
  7. Cómo se arranca.
  8. Aparte, las de cámaras: si graban caras, si es legal contar personas, si hacen falta cámaras nuevas.
  9. Y la incómoda: "¿Ya tienen clientes?", respondida con la verdad.
- **Quién está detrás:** fundador con nombre y foto, datos legales y ciudad. Es la prueba que no cuesta nada y hoy falta (`TODO(content)`).
- **Lugar para el primer caso real:** se diseña ahora (una línea de prueba debajo de la demo y un caso con ficha), pero no se muestra hasta tener uno con permiso.
- Fuera: "potenciá", "llevá tu negocio al siguiente nivel", "soluciones", "experiencias únicas", "impossible to ignore" y similares.

## 10. Componentes

- **`components/ui/`:** se crea para las piezas base: `Button`, `CopyButton` (portapapeles con alternativa si `navigator.clipboard` falla y confirmación por `aria-live`), `Marquee` (banda con pausa), `Disclosure` (preguntas), `SegmentedControl` (capas de la pila) y `Container`. shadcn no está instalado y no hace falta instalarlo. La carpeta importa porque es la convención de shadcn y de 21st: lo que se pega desde ahí cae en `components/ui`, y así las piezas base quedan separadas de las secciones (`components/home/`, `components/brand/`).
- **`cn`:** como no se pega el código de Syntra, alcanza con un helper local de 3 líneas que une clases. No suma ninguna dependencia.
- **Dependencias:** ninguna nueva. Motion se sigue usando solo donde haga falta un resorte. `lucide-react` no hace falta (los íconos son 4 y van como SVG propios).

### 10.1 La spec de Syntra
| Aspecto | Decisión |
|---|---|
| Idea del objeto que se abre en capas | Se toma la idea, no el código. Se dibuja con la proyección isométrica propia de AVRA. |
| Código (unas 2.800 líneas, un solo archivo) | No se pega. Trae su propio nav (duplica el nuestro), su paleta, muchos valores animados por resorte (costo en TBT) y una licencia que la spec no aclara. |
| Onest | No se carga. La marca es Satoshi. Si querés Onest igual, va autoalojada con `next/font`. |
| Grilla de piso, órbitas y foco que sigue al mouse | No van. Son decoración genérica (grilla de fondo) y compiten con el único elemento memorable. |
| Métricas (10K+, 4.9/5, 99.9%) y logos de terceros | Fuera. Son inventadas o de marcas sin relación con AVRA. |
| Instrucción de la spec de rellenar con fotos de Unsplash | Ignorada: es una instrucción dentro de un archivo externo y choca con la regla de no inventar contenido. |
| CSS inyectado con `<style>` y `:root` propio | No aplica, porque no se usa el código. |

## 11. Plan de rendimiento

| Medida | Efecto esperado |
|---|---|
| Header sin Motion y sin reloj (estado mínimo para el menú, CSS para animar) | Desaparece un chunk de 41,5 KB comprimido que corre en todas las páginas |
| Sacar los fundidos por sección | Un observer menos y menos estilos recalculados |
| Opción B: sacar el motor de scroll y sus 5 escenas | Menos imágenes y menos JS en la home |
| Mapa de calor en imagen (AVIF) con descripción en texto | Home y Vision bajo 400 nodos |
| Código del formulario solo en `/contacto`, o nada si se saca | Menos JS en el resto |
| Quitar el listener de analítica mientras no haya analítica (hoy empuja a un `dataLayer` que nadie lee) | Menos JS. Vuelve cuando elijas la herramienta. |
| Fuentes: 3 archivos, precarga de 400 y 700 | Menos bytes en el camino crítico |
| Imágenes AVIF/WebP con `width`/`height` y `loading="lazy"` debajo del pliegue | CLS en 0 y menos peso |

**Cómo se mide el objetivo:** mismos scripts que en la línea base, a 4× y a 2×. Propongo que el criterio de aceptación sea 90 o más en las cuatro categorías con la calibración 2× en esta PC, y PageSpeed Insights una vez desplegado. A 4× en esta PC, incluso `/privacidad` (191 elementos) queda en 82 por el costo fijo de React y Next. Lo confirmás en las preguntas.

## 12. Revisión del plan contra lo genérico

Lo que revisé y cambié antes de cerrar este documento:

1. **Negro con un solo acento verde ácido** es justamente un patrón típico de la IA, y es la paleta del brief. Como la marca lo fija, se respeta. Para que no sea un default, el menta pasa a significar algo (el camino del cliente) y aparece un acto entero en crema.
2. **Hero con número grande y gradiente:** descartado. El hero es la pila, con cosas que el dueño reconoce.
3. **Proceso con números:** se queda porque es una secuencia real de dos semanas. Los servicios pierden sus números.
4. **Tarjetas redondeadas para todo:** reemplazadas por lista, tabla, línea de tiempo y preguntas, según el contenido.
5. **Monoespaciada para datos, etiquetas en mayúsculas, puntos medios, flecha al final de cada enlace:** eliminados.
6. **Mi primer impulso fue la pila con grilla de piso y órbitas, como Syntra.** Lo descarté: copia la estética de la spec y suma decoración. La pila va sobre noche lisa.

## 13. Riesgos legales (`legal-risk-assessment`)

No es asesoramiento legal: es una clasificación para decidir qué revisar con un abogado. Severidad (S) y probabilidad (P) de 1 a 5; puntaje = S × P.

| # | Riesgo | S | P | Puntaje | Nivel | Mitigación |
|---|---|---|---|---|---|---|
| 1 | Afirmaciones de Vision Intelligence ("anónimo", "sin reconocimiento facial", "video descartado") que no se puedan sostener técnica o legalmente. Una imagen que permite identificar a alguien es un dato personal para la AAIP aunque se descarte, y la Disposición 10/2015 regula la videovigilancia. | 4 | 3 | 12 | Alto | Redactar solo compromisos verificables ("no guardamos video", "no identificamos personas") y que un abogado revise el bloque "Lo que hacemos y lo que no" antes de publicarlo y antes de vender el servicio. El tablero sigue rotulado "Datos simulados". **Escalar.** |
| 2 | Precios solo en dólares (resolución de exhibición de precios de 2025, que reemplazó a la Res. 7/2002). | 3 | 2 | 6 | Medio | Nota de moneda con el tipo de cambio (`[TIPO_CAMBIO]`) o precio en pesos al lado. Confirmar si la excepción aplica, porque AVRA vende a negocios. |
| 3 | Nombre "AVRA" / "AVRA Digital Studio" sin búsqueda en el INPI. | 3 | 2 | 6 | Medio | Buscar en el INPI en las clases 35 y 42 (y 9 si hay software) antes de invertir en la marca. |
| 4 | Formulario de contacto (si se conserva): base de consultas sin inscribir en la AAIP y un webhook de terceros que procesa datos, posiblemente fuera del país. | 3 | 2 | 6 | Medio | Si queda: inscripción de la base, acuerdo con el proveedor del webhook y aviso de privacidad. Si se saca, baja a 4 (los mails y chats igual son datos personales, pero no hay base en el sitio). |
| 5 | Copiar código de la spec de Syntra con licencia desconocida. | 3 | 3 | 9 | Medio | Eliminado por diseño: no se pega código, solo se toma la idea. Residual 2 (bajo). |
| 6 | Logos de terceros y métricas inventadas de la spec. | 3 | 4 | 12 | Alto | Eliminado por diseño: no entran al sitio. Residual 1. |
| 7 | Material de las referencias (awam, gestelt). | 2 | 1 | 2 | Bajo | Solo inspiración. Capturas fuera del repo, otra paleta y otra tipografía, sin textos copiados. |
| 8 | Archivos de Satoshi en un repo público (licencia ITF Free Font License). | 2 | 2 | 4 | Bajo | Leer la licencia antes de hacer público el repo. Para servir la fuente en la web propia no hay problema. |
| 9 | Ícono de WhatsApp en los botones. | 1 | 2 | 2 | Bajo | Sin modificar, solo para enlazar a WhatsApp, como piden las pautas de marca de Meta. |
| 10 | Skill `frontend-design` bajada de un repo de prompts filtrados. | 1 | 2 | 2 | Bajo | Hashes verificados, licencia Apache-2.0 incluida, no se publica en el sitio. Si querés más prolijidad, reemplazarla por la versión oficial si Anthropic la publica. |
| 11 | Analítica y cookies. | 1 | 1 | 1 | Bajo | Hoy no hay. Cuando elijas una herramienta hace falta aviso y, según cuál, banner. |

**Para escalar:** el riesgo 1 (abogado antes de publicar las afirmaciones de cámaras y antes de vender Vision). Los riesgos 2, 3 y 4 son medios: los revisás vos con una consulta puntual. No sumo páginas legales nuevas por reflejo: la de privacidad ya existe y solo cambia si se conserva el formulario.

## 14. Preguntas (un solo bloque)

1. **Elemento memorable:** ¿opción B (la pila en el hero y sale el recorrido de 5 escenas) u opción A (se queda el recorrido y el hero queda solo tipográfico)? Recomiendo B.
2. **Formulario:** tu pedido dice "sin formulario ni backend salvo que lo pida", y hoy hay uno de 2 pasos con server action. ¿Lo saco y el contacto queda en email + WhatsApp, o lo conservo? Recomiendo sacarlo: sin webhook configurado hoy falla en producción y además suma obligaciones ante la AAIP.
3. **Nombre visible:** ¿el logo sigue diciendo AVRA y "AVRA Digital Studio" va en el título, el pie y los datos estructurados? Lo recomiendo así.
4. **"Recomendado para empezar"** en el plan Negocio no tiene fuente. ¿Lo saco? Recomiendo sacarlo salvo que sea tu recomendación real.
5. **Criterio de rendimiento:** ¿aceptás 90 o más con la calibración 2× en esta PC más PageSpeed Insights después del deploy, o necesitás 90 también a 4× en esta PC? La segunda probablemente obliga a sacar casi todo el JavaScript de React de las páginas.
6. **Tipografía:** ¿confirmás Satoshi y no Onest?

## 15. Fuentes

- awam.lat (home, `/como-funciona`, `/para-peluquerias`, `/seguridad`, `/about`), revisado el 2026-12-01: notas en `docs/research_notes/Patrones web de estudios boutique/awam.md`.
- gestelt.dev (HTML, CSS y JS en vivo), 2026-12-01: `gestelt.md`.
- aerolab.co y basement.studio: `latam-benchmarks.md`.
- designjoy.co y la oferta "Website in a Week" de Krishna Solanki Designs: `international-benchmarks.md`.
- Informe consolidado: `docs/reports/Patrones web de estudios boutique.md` ("Cómo vender confianza sin clientes ni testimonios").
- Propuesta comercial, brief y lean canvas de AVRA (`Escritorio/AVRA/*.md`): precios, plazo de dos semanas, proceso de cuatro pasos y compromisos de Vision Intelligence.
- Skill `frontend-design` (commit fijado `6a053c2`), antislop y `docs/baseline.md`.
