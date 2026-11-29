# DRUM JOURNEY - El Viaje de un Baterista

**Sergio Rodriguez - Universidad Central del Ecuador**

Un joven baterista autodidacta entra a la universidad de musica armado solo con su pasion y un par de baquetas gastadas. Aprende, compite, falla, se levanta y conquista los escenarios mas grandes — todo con tres teclas de tu teclado.

Juego de ritmo narrativo con estetica de cuaderno universitario y esferografo azul, desarrollado con **Phaser 3**, **Web Audio API** y **PeerJS (WebRTC)**.

---

## Enlaces del Proyecto

- **Landing Page:** [GitHub Pages](https://2026b-sof-jueg-gr1.github.io/rodriguez-sergio-jueg-gr3/)
- **Jugar directamente:** [Drum Journey](https://2026b-sof-jueg-gr1.github.io/rodriguez-sergio-jueg-gr3/mi-primer-juego/)
- **Repositorio:** [GitHub](https://github.com/2026B-sof-jueg-gr1/rodriguez-sergio-jueg-gr3)
- **Plataforma Indie:** itch.io (proximamente)

---

## Controles (3 Carriles)

| Tecla | Instrumento | Funcion |
| :---: | :--- | :--- |
| **ESPACIO** | Bombo (Kick) | Golpear / Mantener en notas largas |
| **R** | Hi-Hat | Golpear / Mantener en notas largas |
| **U** | Caja (Snare) | Golpear / Mantener en notas largas |
| **ESC** | - | Salir al resumen |

---

## Modo Historia - 5 Actos

1. **El Aprendiz** - Primer dia en la universidad. Solo sabes lo basico.
2. **La Educacion** - Teoria musical y ejercicios de coordinacion. Notas sostenidas.
3. **La Primera Banda** - Formaste tu primera banda. Primer ensayo con velocidad real.
4. **La Competencia** - Festival de la universidad. Tu rival te espera en el escenario.
5. **El Profesional** - El gran concierto. Miles de personas frente al escenario.

---

## Modos de Juego

- **Modo Historia**: Dialogos narrativos entre niveles con el personaje "Junior"
- **Juego Rapido**: Selecciona cualquier nivel desbloqueado
- **Duelo 1 vs 1 Online**: Multiplayer P2P via WebRTC con codigos de sala
- **Sube tu Musica**: Analisis de beats via FFT para MP3/WAV propios
- **Personalizacion**: Tienda de tintas para bateria, baquetas y ropa

---

## Duelo 1 vs 1 Online (P2P WebRTC)

1. El anfitrion crea una sala y recibe un codigo (ej: `DRUM-4821`)
2. El rival ingresa el codigo en "Unirse"
3. Ambos tocan la misma cancion en tiempo real con barra de balance
4. Pantalla de victoria con opcion de revancha

---

## Mecanicas

- **Highway 3D con perspectiva conica** - Notas que se acercan en 3D
- **Linea de acierto movil** (Nivel 3+) - Los receptores oscilan
- **Notas sostenidas (Hold Notes)** - Mantener la tecla durante solos
- **Tablero rotatorio** (Nivel 4+) - Rotacion de 90 grados en tiempo real
- **Sistema de fade del baterista** - El personaje se desvanece con errores
- **Generador de audio custom** - Sube MP3/WAV, analisis automatico de beats
- **Sonidos sintetizados** - Bateria generada en tiempo real con Web Audio API

---

## Estetica Visual

Inspirada en **Paper Mario** pero con tematica de cuaderno universitario:
- Fondo de cuadricula de cuaderno con margen rojo
- Trazos de esferografo azul para todos los elementos
- Tipografia manuscrita (Caveat, Patrick Hand)
- Arte original dibujado a mano integrado en el juego
- Paleta: papel crema, azul tinta, rojo correccion, verde aprobado

---

## Tecnologia

| Componente | Tecnologia |
| :--- | :--- |
| Motor de juego | Phaser 3.60.0 (CDN) |
| Audio | Web Audio API (sintesis procedural) |
| Multiplayer | PeerJS 1.5.4 / WebRTC P2P |
| Hosting | GitHub Pages |
| CI/CD | GitHub Actions (Pages + itch.io Butler) |
| Fuentes | Google Fonts (Caveat, Patrick Hand) |

---

## Clasificacion

**ESRB: E (Everyone)** / **PEGI: 3**

Contenido: Tematicas musicales, competencia amistosa, ritmo y coordinacion.

---

## Ejecutar Localmente

```bash
git clone https://github.com/2026B-sof-jueg-gr1/rodriguez-sergio-jueg-gr3.git
cd rodriguez-sergio-jueg-gr3
# Abrir index.html con Live Server en VS Code
```

---

## CI/CD

- **GitHub Pages**: Deploy automatico en push a `main` via GitHub Actions
- **itch.io**: Deploy automatico con tags `v*` via Butler CLI (requiere `BUTLER_API_KEY` y `ITCH_USER` como secrets en GitHub)

---

## Creditos

- **Autor**: Rodriguez Sergio
- **Universidad**: Universidad Central del Ecuador
- **Motor**: Phaser 3 (MIT License)
- **Networking**: PeerJS (MIT License)
- **Tipografia**: Google Fonts (Apache 2.0)
- **Audio**: Generado proceduralmente (original)
- **Arte**: Ilustraciones originales dibujadas a mano con esferografo
