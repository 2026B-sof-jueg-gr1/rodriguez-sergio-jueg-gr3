# Drum Journey — Game Design Document (GDD)

> **Versión:** 1.0 · **Fecha:** 30 de noviembre de 2026 · **Autor:** Sergio Rodríguez
> **Repositorio:** [2026B-sof-jueg-gr1/rodriguez-sergio-jueg-gr3](https://github.com/2026B-sof-jueg-gr1/rodriguez-sergio-jueg-gr3)
> **Jugar:** [GitHub Pages](https://2026b-sof-jueg-gr1.github.io/rodriguez-sergio-jueg-gr3/mi-primer-juego/) · [itch.io](https://s3rgio0.itch.io/drum-journey)

![Splash art de Drum Journey](Assets/splash-art.jpeg)

---

## 1. Portada y Ficha Técnica (High Concept)

| Campo | Detalle |
| :--- | :--- |
| **Título** | Drum Journey — El Viaje de un Baterista |
| **Integrantes y roles** | Sergio Rodríguez (trabajo individual): diseño de juego, programación, arte a mano, diseño de sonido y producción |
| **Género** | Ritmo (rhythm game) con narrativa por actos |
| **Plataforma objetivo** | Navegador web en PC (teclado). Distribución en GitHub Pages e itch.io (HTML5) |
| **Público objetivo** | 10+ años. Jugadores casuales de ritmo, estudiantes y músicos aficionados que quieren una partida corta (35–67 s por canción) |
| **Clasificación** | ESRB E (Everyone) / PEGI 3 |
| **Estilo visual** | 2D dibujado a mano sobre cuaderno universitario: cuadrícula, margen rojo y trazos de esferográfico azul, con una pista en pseudo-3D |
| **Motor** | Phaser 3.60 + Web Audio API + PeerJS (WebRTC) |

**Elevator Pitch**

> *Drum Journey* es un juego de ritmo de tres teclas en el que un baterista autodidacta, Junior, avanza de su primer día en la universidad de música al gran concierto, tocando bombo, hi-hat y caja sobre una pista dibujada en un cuaderno que se mueve y gira cada vez más rápido.

---

## 2. Pilares de Diseño y Experiencia (MDA)

### 2.1 Pilares de diseño

| # | Pilar | Qué significa en el juego | Cómo se aplica |
| :---: | :--- | :--- | :--- |
| 1 | **Tres teclas, precisión total** | Toda la habilidad está en *cuándo* presionas, no en cuántos botones aprendes | Solo 3 carriles (ESPACIO / R / U). La dificultad viene del tempo, la densidad y las distorsiones de la pista, nunca de más controles |
| 2 | **El error se ve en el escenario** | El jugador siente su desempeño sin mirar números | El *Rock Meter* sube y baja con cada nota, y el baterista se desvanece cuando el medidor cae |
| 3 | **Cuaderno vivo** | Todo parece dibujado con esferográfico por un estudiante | Paleta limitada de tinta, fuentes manuscritas, arte original a mano y sonidos sintetizados (sin samples externos) |

### 2.2 Estética / emoción buscada (Aesthetics)

| Estética MDA | Experiencia que se busca | Mecánica que la provoca |
| :--- | :--- | :--- |
| **Desafío / dominio** (principal) | "Lo saqué en Perfecto": progresar de torpe a preciso | Ventanas de tiempo estrictas, combo y multiplicador hasta x4 |
| **Narrativa** | Acompañar a Junior desde novato hasta profesional | Diálogos antes y después de cada acto |
| **Sensación / flow** | Entrar "en la zona" con el ritmo | Pista en perspectiva, partículas al acertar, golpes de batería sintetizados |
| **Competencia social** | Picarse con un amigo | Duelo 1 vs 1 online con barra de balance en vivo |
| **Expresión** | "Este baterista es mío" | Tienda de tintas para batería, baquetas y ropa |

**Dinámica esperada:** el jugador falla al principio, memoriza el patrón, encadena combos y sube de estrellas. La tensión crece cuando la línea de acierto empieza a moverse (nivel 3) y cuando el tablero gira (nivel 4 en adelante).

---

## 3. Core Loop y Mecánicas

### 3.1 Diagrama del Core Loop

```mermaid
flowchart LR
    A["Escuchar / leer<br/>diálogo del acto"] --> B["Tocar la canción<br/>(acertar notas)"]
    B --> C["Resultado<br/>precisión, estrellas, monedas"]
    C --> D["Personalizar<br/>tienda de tintas"]
    D --> E["Desbloquear y avanzar<br/>al siguiente acto"]
    E --> A
    C -- "Precisión < 50%" --> B
```

**Segundo a segundo:** ver la nota acercarse por su carril → presionar la tecla cuando cruza el receptor → recibir la calificación (Perfecto / Genial / Bien / Fallo) → mantener el combo.

**Minuto a minuto:** completar una canción de 35–67 s → ver el resultado → gastar monedas → pasar al siguiente acto o repetir para mejorar las estrellas.

### 3.2 Tabla de mecánicas principales

| Mecánica | Input | Descripción / regla | Feedback al jugador |
| :--- | :--- | :--- | :--- |
| **Golpe de bombo** | `ESPACIO` | Acierta notas del carril 1 (izquierdo). La nota se evalúa si está a menos de **280 ms** del receptor | Golpe grave sintetizado, chispas azules, texto de calificación |
| **Golpe de hi-hat** | `R` | Igual que el anterior, para el carril 2 (centro) | Sonido metálico corto + chispas |
| **Golpe de caja** | `U` | Igual que el anterior, para el carril 3 (derecho) | Sonido de caja con ruido + chispas |
| **Calificación por timing** | — | **Perfecto** < 60 ms = 100 pts · **Genial** < 140 ms = 75 pts · **Bien** < 280 ms = 50 pts. Puntos × multiplicador | Texto verde ("¡Perfecto!"), azul oscuro ("¡Genial!") o azul claro ("Bien") que crece y se desvanece |
| **Combo y multiplicador** | — | Cada acierto suma +1 al combo. Multiplicador = 1 + ⌊combo / 10⌋, con un **máximo de x4** | Contador "Combo N" y "xN" en el HUD. En x4 el multiplicador se pinta de rojo |
| **Nota sostenida (hold)** | Mantener la tecla | Tras acertar el inicio, hay que mantener presionado hasta que termine la cola. Suma puntos continuos mientras se mantiene, más **200 × mult** y **+2 monedas** al completarla | Cola de tinta sobre el carril, "¡Sostenido!" en verde. Si se suelta antes: "¡Soltaste!" en rojo y el combo se reinicia |
| **Golpe al aire** | Tecla sin nota | Presionar sin una nota cerca resta **−0,04** al Rock Meter. Si el combo era mayor a 5, se pierde | El medidor baja |
| **Nota fallada** | — | Una nota que pasa **220 ms** del receptor sin ser tocada cuenta como fallo: combo = 0, mult = x1, Rock Meter **−0,12** | Texto "Fallo" en rojo y sonido de error |
| **Rock Meter** | — | Empieza en **0,65**. Acierto: **+0,05**. Golpe al aire: −0,04. Soltar un hold: −0,08. Fallo: −0,12 | Barra vertical verde, amarilla o roja a la derecha |
| **Baterista que se desvanece** | — | Opacidad del baterista según el Rock Meter: ≥ 0,5 → 100 %, < 0,5 → 60 %, < 0,33 → 30 %, < 0,15 → 10 % | El personaje se borra poco a poco del escenario |
| **Línea de acierto móvil** (nivel 3+) | — | Los receptores oscilan ±10 % de profundidad siguiendo una onda senoidal | Los receptores avanzan y retroceden sobre la pista |
| **Tablero rotatorio** (nivel 4+) | — | Cada **11 s** la pista gira 90° (vertical ↔ horizontal) en 1,8 s | Cartel "¡Rotación Horizontal!" o "Tablero Vertical" + golpe de bombo |
| **Salir de la canción** | `ESC` | Termina la canción y pasa directamente a resultados | Pantalla de resumen |

### 3.3 Condiciones de victoria y derrota

| Situación | Regla | Qué pasa |
| :--- | :--- | :--- |
| **Victoria (pasar la canción)** | Precisión ≥ **50 %** **y** Rock Meter > **0,15** al terminar | Se desbloquea el siguiente nivel (máx. 5), se ganan ⌊puntaje / 60⌋ + **30** monedas, suenan aplausos y en Modo Historia se reproduce el diálogo de cierre del acto |
| **Derrota (no pasar)** | Precisión < 50 % **o** Rock Meter ≤ 0,15 | No se desbloquea nada. Se ganan ⌊puntaje / 60⌋ + **5** monedas (de consolación). Opción "Reintentar" |
| **Calificación en estrellas** | Precisión ≥ 95 % → ★★★★★ · ≥ 80 % → ★★★★ · ≥ 65 % → ★★★ · resto → ★★ | Se muestra en la pantalla de resultados |
| **Duelo 1 vs 1** | Gana quien tenga **mayor puntaje** al final de la misma canción. Empate si es igual | Pantalla con ambas columnas y opción de revancha |

> **Diseño del fallo:** no hay *game over* a mitad de canción. La banda sigue tocando aunque Junior se desvanezca, para que el jugador siempre termine la canción y aprenda el patrón completo.

---

## 4. Narrativa, Mundo y Personajes

### 4.1 Premisa y contexto

Junior es un joven baterista autodidacta que entra a la Universidad Central de Música solo con su pasión y un par de baquetas gastadas. A lo largo de un año académico pasa por clases de teoría, su primera banda, el festival de bandas de la universidad y, finalmente, un concierto ante miles de personas.

El mundo está contado como el cuaderno de un estudiante: cada escena se dibuja con esferográfico sobre papel cuadriculado. La historia sirve para presentar las mecánicas: cada acto introduce una regla nueva, que un personaje explica dentro del propio diálogo.

### 4.2 Personajes

| Personaje | Rol | Motivación | Función jugable |
| :--- | :--- | :--- | :--- |
| **Junior** | Protagonista (lo controla el jugador) | Demostrar que la pasión y la práctica valen tanto como el talento | Su presencia en el escenario es el indicador de salud: se desvanece con los errores |
| **Profesor** | Mentor (actos 1–2) | Que sus alumnos *dominen* el ritmo, no solo que lo sientan | Funciona como tutorial: explica los controles (acto 1) y las notas sostenidas (acto 2) |
| **Lucía** | Compañera de banda (actos 3 y 5) | Formar una banda con alguien igual de dedicado | Marca el paso de tocar solo a tocar en grupo, cuando la velocidad sube y aparece la línea móvil |
| **Rival** | Antagonista (acto 4) | Defender su lugar como el mejor baterista de la universidad | Presenta el nivel más hostil: el tablero empieza a rotar |
| **Narrador** | Voz en off | — | Da contexto y anuncia el reto de cada acto |
| **Rival online** | Otro jugador real (Duelo 1 vs 1) | Ganar el duelo | Su puntaje y su combo se muestran en vivo, con una barra de balance verde/roja |

### 4.3 "Amenazas" (obstáculos del juego)

En *Drum Journey* no hay enemigos físicos. Los retos son patrones de notas y distorsiones de la pista, y cada uno tiene un comportamiento definido:

| Amenaza | Aparece en | Comportamiento |
| :--- | :--- | :--- |
| **Nota estándar** | Todos los niveles | Viaja por su carril durante **1,6 s** desde el horizonte hasta el receptor. Si nadie la toca 220 ms después de cruzarlo, se pierde |
| **Nota sostenida** | Nivel 2+ | Tiene una cola de 1,8 a 2,5 *beats*. Castiga soltar antes de tiempo (−0,08 al Rock Meter) |
| **Acordes (dos carriles a la vez)** | Nivel 1 (suaves), nivel 3+ | Dos notas llegan al mismo tiempo y obligan a coordinar dos dedos |
| **Línea de acierto móvil** | Nivel 3+ | Los receptores se desplazan con un periodo de unos 2,5 s y cambian el momento visual del golpe |
| **Rotación del tablero** | Nivel 4+ | Cada 11 s la pista gira 90°. Las notas siguen su carril, pero el jugador tiene que volver a leer la orientación |

---

## 5. Diseño de Niveles y Progresión

### 5.1 Estructura de niveles

Las canciones se generan por código (`AudioAnalyzer.generateLevelSong`): la duración y el tempo crecen de forma lineal y el patrón de batería cambia en cada nivel.

| Nivel / Acto | Duración | BPM | Objetivo | Mecánica nueva |
| :---: | :---: | :---: | :--- | :--- |
| **1 — El Aprendiz** | 35 s | 100 | Aprender las 3 teclas | Ritmo de rock básico: bombo en los tiempos fuertes, hi-hat en corcheas y caja en el 2 y el 4 |
| **2 — La Educación** | 43 s | 118 | Dominar la nota sostenida | **Notas sostenidas** de bombo en el inicio y la mitad de cada compás |
| **3 — La Primera Banda** | 51 s | 136 | Tocar a velocidad real con distracción | **Línea de acierto móvil** y patrón más denso con hi-hat a contratiempo |
| **4 — La Competencia** | 59 s | 154 | Resistir la presión del rival | **Tablero rotatorio** y patrón que recorre los 3 carriles en cascada |
| **5 — El Profesional** | 67 s | 172 | Completar el gran concierto | Todo combinado, con acordes cada 3 pasos y 3 sostenidas largas por compás |

Además del Modo Historia existen:
- **Juego Rápido:** cualquier nivel ya desbloqueado.
- **Sube tu Música:** el jugador carga un MP3 o WAV y el juego detecta los golpes por energía de la señal. Los picos se convierten en notas y los picos sostenidos de 0,5 s o más se convierten en notas largas (máximo 2 s).
- **Duelo 1 vs 1 Online:** misma canción para ambos jugadores, conectados por código de sala (ej. `DRUM-4821`).

### 5.2 Curva de dificultad

```mermaid
xychart-beta
    title "Tempo y duración por nivel"
    x-axis ["N1", "N2", "N3", "N4", "N5"]
    y-axis "Valor" 0 --> 180
    bar [100, 118, 136, 154, 172]
    line [35, 43, 51, 59, 67]
```

*Barras = BPM; línea = duración en segundos.* Cada nivel sube **+18 BPM** y **+8 s**, y añade como máximo **una** regla nueva, para que el jugador nunca aprenda dos cosas a la vez.

### 5.3 Boceto de nivel (greybox) — Nivel 4 "La Competencia"

**Vista de la pista (posición inicial vertical):**

```
                    HORIZONTE  (z = 0) ← aparecen las notas
                         ___________
                        /  |  |  |  \        Baterista (Junior) dibujado
                       /   |  |  |   \       sobre el horizonte; se desvanece
                      /    ●  |  |    \      con el Rock Meter
                     /     |  ◆  |     \
                    /      |  |  ■      \    ● Bombo  ◆ Hi-Hat  ■ Caja
                   /       █  |  |       \   █ = cola de nota sostenida
                  /        █  |  ◆        \
   [Score]       /         ●  ■  |         \        ┌──┐ Rock Meter
   [x2]         /          |  |  |          \       │▓▓│ verde  ≥ 0,66
               /===========⊙==⊙==⊙===========\      │▓▓│ amarillo
              /    RECEPTORES (z ≈ 0,85 ± 0,10) \   │  │ rojo  < 0,33
             /_________ESPACIO___R___U_________\    └──┘
                         META: llegar al final
                         de la canción (59 s)
```

**Línea de tiempo del nivel 4 (59 s):**

```
 t(s)  0    2         11        22        33        44        55   59
       |----|=========|=========|=========|=========|=========|----|
       INICIO  notas   ROT 90°   ROT 0°    ROT 90°   ROT 0°    ROT 90° FIN
       cuenta  empiezan ↻         ↺         ↻         ↺         ↻   (resultados)
       3-2-1
 Sostenidas: en el pulso 0 y 8 de cada compás de 16 pasos (≈ 1,8 beats)
 Acordes:    bombo extra cada 2 pasos sobre la cascada de 3 carriles
 Riesgo:     la rotación coincide con notas en vuelo → peligro de fallo
```

| Elemento | Ubicación en el nivel |
| :--- | :--- |
| **Inicio** | Cuenta regresiva 3-2-1-"¡Toca!" (700 ms cada número). La primera nota llega a los 2 s |
| **Obstáculos** | Rotación del tablero en los segundos 11, 22, 33, 44 y 55. Línea de acierto oscilando todo el nivel |
| **"Enemigos"** | Notas en cascada (carril 1 → 2 → 3) con bombo doble cada 2 pasos |
| **Coleccionables** | Monedas: +2 por cada nota sostenida completada y bono al terminar |
| **Meta** | Terminar los 59 s con precisión ≥ 50 % y Rock Meter > 0,15 |

---

## 6. Dirección de Arte, Audio y UI/UX

### 6.1 Arte

- **Estilo:** 2D vectorial generado por código (Phaser Graphics), con apariencia de dibujo a mano, más ilustraciones originales escaneadas.
- **Inspiración:** la estética de papel de *Paper Mario*, llevada a un cuaderno universitario.
- **Tipografía:** Caveat y Patrick Hand (Google Fonts), manuscritas.

**Paleta principal**

| Muestra | Nombre | Hex | Uso |
| :---: | :--- | :--- | :--- |
| 🟨 | Papel crema | `#F5F0E1` | Fondo de todas las pantallas |
| 🟦 | Tinta azul | `#1A3A7A` | Trazos, texto principal y carril de bombo |
| 🔷 | Azul claro | `#4A7FD4` | Texto secundario y calificación "Bien" |
| 🟥 | Rojo corrección | `#CC3333` | Margen del cuaderno, fallos, rival y multiplicador x4 |
| 🟩 | Verde aprobado | `#2D8A4E` | "¡Perfecto!", Rock Meter alto y victoria |

**Moodboard (arte original del autor, en `/Assets`)**

| Diseño de personaje | Boceto del cuarto | Wireframe de layout |
| :---: | :---: | :---: |
| ![Personaje](Assets/character-design.jpeg) | ![Cuarto](Assets/sketch-art-room.jpeg) | ![Layout](Assets/layout-wireframe.jpeg) |

### 6.2 Audio

Todo el audio se **sintetiza en tiempo real** con Web Audio API (clase `SoundSynth`), así que el juego no trae archivos de sonido y no tiene problemas de licencias.

| Tipo | Sonido | Cuándo suena |
| :--- | :--- | :--- |
| **BGM** | Pista de batería generada por nivel (100–172 BPM). En "Sube tu Música", la canción del jugador | Durante toda la partida |
| SFX | Bombo (*kick*) | Tecla ESPACIO, inicio de la rotación del tablero |
| SFX | Hi-hat | Tecla R, cada número de la cuenta regresiva |
| SFX | Caja (*snare*) | Tecla U, "¡Toca!" al empezar |
| SFX | Tono sostenido | Mientras se mantiene una nota larga |
| SFX | Error (*miss*) | Nota fallada o nota sostenida soltada |
| SFX | Aplausos (*cheer*) | Al pasar una canción |

### 6.3 UI / HUD

**HUD en partida**

```
┌──────────────────────────────────────────────────────────────┐
│ │ Score: 12 450          [Duelo en Vivo ▓▓▓▓▓▓░░░]  Rival: 9 800│
│ │ x3                         Combo 27            Combo: 12 (x2)│
│ │                                                         ┌─┐ │
│ │                     ¡Perfecto!                          │▓│ │
│ │                   (pista 3D + baterista)                │▓│ │
│ │                                                         │░│ │
│ │                  ⊙ ESPACIO  ⊙ R  ⊙ U                    └─┘ │
└──────────────────────────────────────────────────────────────┘
  │ = margen rojo del cuaderno · los elementos de "Rival" solo aparecen en 1 vs 1
```

**Flujo de pantallas**

```mermaid
flowchart TD
    Boot["Boot / carga"] --> Menu["Menú principal<br/>monedas · nivel · selector"]
    Menu --> Hist["Modo Historia"] --> Dlg["Diálogo intro del acto"] --> Juego
    Menu --> Rap["Juego Rápido"] --> Juego["Partida"]
    Menu --> Duelo["Lobby 1 vs 1<br/>crear / unirse con código"] --> Juego
    Menu --> Up["Subir MP3/WAV"] --> Juego
    Menu --> Shop["Personalización<br/>(tienda)"] --> Menu
    Juego -- "ESC o fin de canción" --> Res["Resultados<br/>estrellas · precisión · monedas"]
    Juego -- "Historia + pasó" --> Out["Diálogo de cierre"] --> Menu
    Res -- "Reintentar" --> Juego
    Res -- "Menú" --> Menu
```

**Tienda de personalización:** 5 tintas de batería (0–80 monedas), 4 de baquetas (0–50) y 4 de ropa (0–70). El progreso se guarda en `localStorage` (`drum_journey_save_v1`).

---

## 7. Alcance Técnico y Plan de Producción (MVP)

### 7.1 Motor y herramientas

| Área | Herramienta |
| :--- | :--- |
| Motor | **Phaser 3.60.0** (CDN), escalado `RESIZE` para adaptarse a cualquier ventana |
| Lenguaje | JavaScript (ES6) en un solo `game.js` organizado por escenas |
| Audio | Web Audio API (síntesis procedural + análisis de energía para MP3/WAV) |
| Multijugador | PeerJS 1.5.4 (WebRTC P2P, sin servidor propio) |
| Arte | Dibujo a mano con esferográfico, escaneado, y formas generadas por código |
| Repositorio y CI/CD | GitHub + GitHub Actions: deploy automático a **GitHub Pages** (push a `main`) y a **itch.io** con *butler* (tags `v*` o ejecución manual) |
| Editor | VS Code + Live Server |

### 7.2 Matriz MoSCoW

| Prioridad | Funcionalidad | Estado |
| :--- | :--- | :---: |
| **Must have** | 3 carriles con detección de timing (Perfecto / Genial / Bien / Fallo) | ✅ |
| **Must have** | Combo, multiplicador x4 y puntaje | ✅ |
| **Must have** | Rock Meter y condición de pasar / no pasar | ✅ |
| **Must have** | 5 niveles con dificultad progresiva (BPM, sostenidas, línea móvil, rotación) | ✅ |
| **Must have** | Modo Historia con diálogos por acto | ✅ |
| **Must have** | Pantalla de resultados y guardado local del progreso | ✅ |
| **Must have** | Publicación web jugable (GitHub Pages + itch.io) | ✅ |
| **Should have** | Duelo 1 vs 1 online por código de sala | ✅ |
| **Should have** | "Sube tu Música" con detección de beats | ✅ |
| **Should have** | Tienda de personalización con monedas | ✅ |
| **Should have** | **Menú de pausa** (hoy ESC termina la canción) | ⏳ |
| **Should have** | **Calibración de latencia** de audio y teclado | ⏳ |
| **Should have** | Controles táctiles para móvil (3 zonas de toque) | ⏳ |
| **Should have** | Opciones de volumen y de velocidad de las notas | ⏳ |
| **Won't have** (esta versión) | Rival controlado por IA en el acto 4 | ❌ |
| **Won't have** | Ranking global en línea / cuentas de usuario | ❌ |
| **Won't have** | Editor de niveles y canciones con licencia | ❌ |
| **Won't have** | Más de 3 carriles (platillos, toms) o soporte de batería MIDI | ❌ |
| **Won't have** | Capítulo 2 de la historia | ❌ |

### 7.3 Riesgos y mitigación

| Riesgo | Impacto | Mitigación |
| :--- | :--- | :--- |
| Latencia distinta según el navegador o el equipo | Las notas se sienten "corridas" | Ventana "Bien" amplia (280 ms). Calibración planificada como *Should have* |
| WebRTC bloqueado por la red (NAT estricta) | El duelo no conecta | El modo 1 vs 1 es opcional. El resto del juego funciona sin conexión |
| Política de autoplay de audio | No suena hasta la primera interacción | Cada botón del menú reproduce un golpe de bombo, lo que activa el audio desde el primer clic |
| Archivos de usuario muy largos o ruidosos | Demasiadas notas | Separación mínima de 160 ms entre picos y notas sostenidas de 2 s como máximo |

---

*Fin del documento — Drum Journey GDD v1.0*
