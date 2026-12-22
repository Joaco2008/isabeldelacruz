# Isabel de la Cruz — Tipografía y paleta de color
Documento de identidad visual de la marca: solo **tipografía** y **paleta de colores**
---

## 1. Tipografía

### 1.1 Familias

| Rol | Familia | Disponibilidad | Pesos / estilos usados | Respaldo |
|---|---|---|---|---|
| Display / editorial | **DM Serif Display** | Google Fonts (abierta) | 400 regular · 400 itálica | `Georgia, serif` |
| Texto / interfaz | **DM Sans** | Google Fonts (abierta) | 400, 500, 600, 700 · itálica 400 | `system-ui, -apple-system, sans-serif` |

**Carga:** un solo pedido a Google Fonts (`display=swap`) con `preconnect` a `fonts.googleapis.com` y `fonts.gstatic.com`, declarado en `idlc/index.html`.

**Reparto de roles**

- **DM Serif Display** se reserva para lo expresivo: titulares, citas, palabras destacadas en itálica, números de capítulo/pilar y la cinta de oficios. Nunca se usa en párrafos largos ni en controles.
- **DM Sans** lleva todo lo que se lee o se opera: cuerpo de texto, navegación, botones, etiquetas, epígrafes, horarios y pie.
- La alternancia serif/sans construye la jerarquía editorial: la serif aporta carácter icónico y la sans mantiene claridad y ritmo de lectura.

### 1.2 Jerarquía y estilos

#### DM Serif Display

| Uso | Tamaño | Peso / estilo | Interlineado | Tracking | Color |
|---|---|---|---|---|---|
| Titular hero (`h1`) | `clamp(4.3rem, 10.3vw, 9.4rem)` · móvil: `clamp(4rem, 19vw, 5.6rem)` | 400 regular | `0.84` | `-0.04em` | Azul noche `#122F4D`; palabra en itálica “de la” en oro `#AB8A57` |
| Títulos de sección (`h2`) | `clamp(2.6rem, 5.4vw, 4.9rem)` | 400 regular | `1.02` | `-0.025em` | Azul noche `#122F4D`; palabra en itálica en oro texto `#7C5D31` (sobre oscuro: crema `#F4EFE7` + itálica oro luz `#D8B77E`) |
| Título de escena (“El lugar”) | `clamp(2rem, 3.4vw, 3rem)` · móvil: `2.2rem` | 400 regular | `1` | `-0.02em` | Azul noche `#122F4D` |
| Título de pilar (fondo azul) | `clamp(1.7rem, 2.4vw, 2.35rem)` | 400 regular | `1.05` | `-0.01em` | Crema `#F4EFE7` |
| Título de ítem de carta | `clamp(1.45rem, 2.2vw, 1.95rem)` | 400 regular | `1.1` | `-0.01em` | Azul noche `#122F4D` |
| Cita del hero | `clamp(1.25rem, 2.1vw, 1.75rem)` | 400 itálica | `1.22` | — | Tinta `#122F4D` |
| Cita del pie | `clamp(1.15rem, 1.9vw, 1.45rem)` | 400 itálica | `1.35` | — | Oro luz `#D8B77E` |
| Cinta de oficios (marquee) | `clamp(1.35rem, 2.2vw, 1.95rem)` | 400 itálica | `1.1` | `-0.01em` | Crema `#F4EFE7` sobre azul noche |
| Nombre en logo de cabecera | `1.35rem` · móvil: `1.2rem` | 400 regular | `1.1` | `-0.01em` | Azul noche `#122F4D` |
| Nombre en pie | `clamp(2rem, 3.6vw, 2.9rem)` | 400 regular | `1` | `-0.01em` | Crema `#F4EFE7`; “de la” en oro luz `#D8B77E` |
| Números de capítulo | `1.3rem` | 400 itálica | `1` | — | Oro texto `#7C5D31` (sobre oscuro: oro luz `#D8B77E`) |
| Números de pilar / escena | `1.1rem` | 400 itálica | — | — | Oro luz `#D8B77E` sobre azul; oro texto `#7C5D31` sobre crema |
| Números de ítem de carta | `1rem` | 400 itálica | — | — | Oro texto `#7C5D31` |

#### DM Sans

| Uso | Tamaño | Peso / estilo | Interlineado | Tracking | Color |
|---|---|---|---|---|---|
| Cuerpo base | `1rem` | 400 regular | `1.65` | — | Tinta `#122F4D` |
| Bajada del hero | `1rem` | 400 | `1.75` | — | Tinta suave `#4F5E6D` |
| Párrafos de sección | `0.92rem` – `1.02rem` | 400 | `1.65` – `1.8` | — | Tinta suave `#4F5E6D`; sobre azul: crema al 74 % |
| Bajada de “Visitanos” | `1rem` | 400 | `1.75` | — | Crema al 78 % sobre azul profundo |
| Antetítulo / eyebrow | `0.66rem` | 600 | — | `0.2em` | Oro texto `#7C5D31` |
| Subtítulo del logo | `0.6rem` | 600 | — | `0.22em` | Oro texto `#7C5D31` (se oculta en móvil ≤ 620 px) |
| Etiqueta de capítulo | `0.64rem` | 700 | — | `0.24em` | Tinta `#122F4D`; sobre oscuro: crema `#F4EFE7` |
| Encabezado de bloque (contacto, horarios, redes) | `0.62rem` | 700 | — | `0.2em` | Oro luz `#D8B77E` sobre azul profundo |
| Etiqueta de dato del hero (`dt`) | `0.6rem` | 700 | — | `0.2em` | Oro texto `#7C5D31` |
| Dato del hero (`dd`) | `0.88rem` | 400 | `1.55` | — | Tinta `#122F4D` |
| Epígrafe de foto | `0.64rem` | 600 | — | `0.16em` | Tinta suave `#4F5E6D` |
| Tag técnico (“PVC cristal · anilina · LED”) | `0.6rem` | 700 | — | `0.16em` | Oro texto `#7C5D31` |
| Navegación | `0.82rem` | 500 | — | `0.02em` | Tinta `#122F4D`; hover con subrayado oro |
| Botón CTA (cabecera) | `0.82rem` | 600 | — | `0.02em` (heredado de la navegación) | Crema `#F4EFE7` sobre azul noche → hover crema sobre oro texto |
| Botones | `0.82rem` | 600 | — | `0.04em` | Primario: crema sobre azul → hover crema sobre oro texto. Secundario: azul con borde azul → hover crema sobre azul |
| Botón dorado (“Escribir por WhatsApp”) | `0.82rem` | 600 | — | `0.04em` | Azul noche sobre oro luz `#D8B77E` → hover azul sobre crema |
| Botón fantasma (“Abrir en Google Maps”) | `0.82rem` | 600 | — | `0.04em` | Crema con borde crema 45 % → hover oro luz |
| Enlace de texto con subrayado | `0.76rem` | 700 | — | `0.1em` | Azul noche con filete oro → hover oro texto |
| Tabla de horarios | `0.9rem` | días 500 · horas 400 | `1.65` | — | Días crema 86 % · horas crema `#F4EFE7` con cifras tabulares |
| Notas de pie y legales | `0.76rem` | 400 | — | — | Crema 64 % sobre noche |
| Enlace “Saltar al contenido” | `0.85rem` | 600 | — | — | Crema sobre azul noche |

### 1.3 Reglas de uso tipográfico

1. **Una sola itálica por titular.** En cada `h1`/`h2` se destaca como máximo una palabra o frase breve en itálica y color oro; el resto va en redonda azul (o crema sobre oscuro).
2. **La itálica es acento, no texto.** Fuera de citas y de la cinta de oficios, la itálica aparece solo en palabras sueltas y números decorativos.
3. **Mayúsculas solo en etiquetas.** Los rótulos pequeños van en mayúsculas con tracking amplio (`0.16em`–`0.24em`); los párrafos, títulos y botones nunca se escriben en mayúsculas sostenidas.
4. **Tracking según tamaño.** Negativo (`-0.01em` a `-0.04em`) en titulares serif grandes; positivo (`0.02em` a `0.24em`) en sans pequeño. A mayor cuerpo, más cerrado; a menor cuerpo, más abierto.
5. **Interlineado según función.** Titulares serif apretados (`0.84`–`1.1`) para efecto de bloque; cuerpo de texto holgado (`1.65`–`1.8`) para lectura cómoda.
6. **Sin negrita en serif.** DM Serif Display se usa siempre en 400; la jerarquía se logra por tamaño, color y posición, no por peso.
7. **Números en serif itálica.** Los índices (01, 02, 03…) funcionan como firma editorial y usan DM Serif Display itálica en oro.
8. **Pareja estable.** Serif para lo expresivo, sans para lo operativo; no se mezclan familias dentro de un mismo bloque de texto.

---

## 2. Paleta de color

### 2.1 Origen

La paleta se midió por muestreo de píxeles de las piezas reales del local:

- **`logo.jpg`:** fondo azul noche `#122F4D` (color dominante del logo) y monograma oro `#AB8A57`.
- **Fotos del salón:** cobalto `#3348D8` de la araña de mangueras y las luces LED; crema cálida de los muros y el cielorraso; arena/terrazo del piso diseñado a medida.

No se usan negros ni blancos puros: el tono más oscuro es el azul noche `#081727` y el más claro, la crema `#F4EFE7`.

### 2.2 Tokens

| Token CSS | Hex / valor | Nombre | Rol | Dónde se usa |
|---|---|---|---|---|
| `--azul` | `#122F4D` | Azul noche | Primario / tinta | Titulares, cabecera, botón primario, fondo de “La experiencia” y de la cinta, texto base |
| `--azul-profundo` | `#0C2239` | Azul profundo | Fondo oscuro secundario | Sección “Visitanos” |
| `--noche` | `#081727` | Noche | Fondo más oscuro | Pie del sitio |
| `--crema` | `#F4EFE7` | Crema cálida | Fondo base / texto sobre oscuro | Fondo general, hero, manifiesto, “El lugar”; texto sobre azul |
| `--crema-2` | `#EAE1D5` | Crema sombra | Fondo cálido alterno | Sección “La mesa” |
| `--arena` | `#DDD2C1` | Arena terrazo | Fondo de carga de imágenes | Contenedor de fotos en “El lugar” |
| `--oro` | `#AB8A57` | Oro monograma | Acento principal | Palabra “de la” del hero, filetes, subrayados, rombos, bordes y hovers |
| `--oro-luz` | `#D8B77E` | Oro luz | Acento sobre oscuro | Itálicas en títulos oscuros, números, etiquetas, botón dorado, cita del pie, selección de texto |
| `--oro-texto` | `#7C5D31` | Oro texto | Oro legible sobre claro | Antetítulos, etiquetas, números de capítulo, tags, itálicas de `h2` sobre crema, hover de enlaces |
| `--cobalto` | `#3348D8` | Cobalto araña | Acento eléctrico funcional | Anillo de foco (`:focus-visible`), resplandor radial del bloque oscuro, rombo en hover de la carta |
| `--tinta` | `#122F4D` | Tinta | Texto principal | Igual al azul noche |
| `--tinta-suave` | `#4F5E6D` | Tinta suave | Texto secundario en claro | Bajadas, párrafos y epígrafes sobre crema |
| `--linea` | `#D6CCBD` | Línea | Filetes en claro | Reglas de 1 px, bordes de menú móvil, separadores de datos |
| `--linea-oscura` | `rgba(243, 237, 227, 0.16)` | Línea clara traslúcida | Filetes en oscuro | Token para separadores sobre fondos azules |

**Tonos de apoyo derivados (sin token propio)**

| Valor | Uso |
|---|---|
| `#FBF8F2` | Fondo de la placa del monograma IDLC |
| `rgba(51, 72, 216, 0.42)` → transparente | Resplandor radial cobalto en la esquina superior derecha de “La experiencia” |
| `rgba(243, 237, 227, 0.86)` / `0.78` / `0.74` / `0.64` / `0.60` | Texto crema atenuado sobre fondos oscuros (días de horario, bajada de Visitanos, cuerpo de pilares, notas de pie, subtítulo del pie) |
| `rgba(216, 183, 126, 0.45)` / `0.40` | Filetes oro sobre azul noche y azul profundo |
| `rgba(243, 237, 227, 0.10)` – `0.16` | Separadores tenues entre filas de horario y en el pie |
| `rgba(243, 237, 227, 0.45)` | Borde del botón fantasma |
| `rgba(171, 138, 87, 0.30)` | Trama romboidal dorada del hero |
| `rgba(216, 183, 126, 0.20)` | Trama romboidal dorada de “Visitanos” |
| `rgba(18, 47, 77, 0.35)` / `0.30` / `0.14` | Bordes azul noche traslúcidos (placa del logo, botón hamburguesa, marco de fotos) |
| `rgba(255, 255, 255, 0.35)` / `0.38` | Fondo de tags y hover de filas en “La mesa” |
| `color-mix(in srgb, #F4EFE7 92%, transparent)` | Fondo de la cabecera fija al hacer scroll, con desenfoque |

### 2.3 Ritmo de fondos

La marca alterna superficies claras y oscuras para separar capítulos sin recurrir a sombras:

1. **Crema `#F4EFE7`** — hero, manifiesto, “El lugar”.
2. **Azul noche `#122F4D`** — cinta de oficios y “La experiencia”.
3. **Crema sombra `#EAE1D5`** — “La mesa”.
4. **Azul profundo `#0C2239`** — “Visitanos”.
5. **Noche `#081727`** — pie, cerrado con un filete oro de 3 px.

### 2.4 Proporción y carácter

- **La crema es la base:** ocupa la mayor parte de la superficie y da la calidez de papel del local.
- **El azul noche es el contraste:** estructura la lectura y representa el color real del logo y de la noche.
- **El oro es puntuación:** aparece en palabras sueltas, filetes, rombos, números y subrayados; nunca en grandes superficies ni en párrafos.
- **El cobalto es luz:** se reserva para el resplandor de la araña y para el foco de accesibilidad; no se usa como color de texto ni de fondo plano.
- **Las fotos van a color real:** sin filtros sepia ni duotonos; el logo se muestra en su azul y oro originales sobre una placa clara.

### 2.5 Combinaciones y contraste

Ratios de contraste WCAG 2.1 calculados sobre los pares realmente usados:

| Combinación | Ratio | Lectura |
|---|---|---|
| Texto azul noche `#122F4D` sobre crema `#F4EFE7` | **11.92:1** | AAA — texto principal |
| Texto crema `#F4EFE7` sobre azul noche `#122F4D` | **11.92:1** | AAA — texto principal en oscuro |
| Texto crema `#F4EFE7` sobre azul profundo `#0C2239` | **14.08:1** | AAA |
| Texto crema `#F4EFE7` sobre noche `#081727` | **15.79:1** | AAA |
| Tinta suave `#4F5E6D` sobre crema `#F4EFE7` | **5.82:1** | AA — texto secundario |
| Tinta suave `#4F5E6D` sobre crema sombra `#EAE1D5` | **5.15:1** | AA |
| Oro texto `#7C5D31` sobre crema `#F4EFE7` | **5.29:1** | AA — etiquetas y acentos |
| Oro texto `#7C5D31` sobre crema sombra `#EAE1D5` | **4.68:1** | AA |
| Oro luz `#D8B77E` sobre azul noche `#122F4D` | **7.14:1** | AAA |
| Oro luz `#D8B77E` sobre azul profundo `#0C2239` | **8.43:1** | AAA |
| Oro luz `#D8B77E` sobre noche `#081727` | **9.46:1** | AAA |
| Crema 74 % sobre azul noche (cuerpo de pilares) | **7.13:1** | AAA |
| Crema 78 % sobre azul profundo (bajada de Visitanos) | **8.84:1** | AAA |
| Cobalto `#3348D8` sobre crema `#F4EFE7` (anillo de foco) | **6.00:1** | AA — foco visible |
| Oro `#AB8A57` sobre azul noche `#122F4D` | **4.23:1** | AA para texto grande |
| Oro `#AB8A57` sobre crema `#F4EFE7` | **2.82:1** | Solo display de gran tamaño (palabra “de la” del hero); nunca texto pequeño |

### 2.6 Reglas de uso del color

1. **Oro legible según fondo.** Sobre claro, el oro para texto es `--oro-texto` `#7C5D31`; `--oro` `#AB8A57` queda para filetes, bordes y display grande. Sobre oscuro se usa `--oro-luz` `#D8B77E`.
2. **El cobalto no es color de texto.** Se limita a foco, resplandor y micro-acentos.
3. **Sin degradés de marca en superficies.** El único recurso de luz es el resplandor radial cobalto; las tramas romboidales van en oro translúcido muy bajo.
4. **Sin negro ni blanco puros.** Oscuros en la familia azul noche; claros en la familia crema/arena.
5. **Selección de texto:** fondo `--oro-luz` `#D8B77E` con texto `--azul` `#122F4D`.
6. **Foco visible:** contorno `2px solid --cobalto` con `outline-offset: 3px` sobre fondos claros y oscuros.
7. **Consistencia entre secciones:** cada texto usa el par de su superficie; no se mezclan tintas suaves sobre azul ni cremas sobre crema.

---

*Documento de referencia de marca. No se enlaza desde el sitio; vive en `idlc/referencias/`.*
