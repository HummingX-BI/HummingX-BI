# Prompts para conseguir capturas y datos pendientes de #casos

Cinco prompts listos para copiar y pegar, cada uno a un agente distinto. Cada prompt va
completo: el agente no sabe nada de la landing ni de este proyecto.

| # | Para quién | Qué devuelve |
|---|------------|--------------|
| 1 | Agente con acceso al sistema de JM Nutriólogo | 3 capturas del sistema (con datos de demo) |
| 2 | Agente que construye el sistema de Edén | El dato real de resultado (+ 1 captura opcional del panel) |
| 3 | Agente de IA con navegador | 3 capturas de reparatumaleta.com |
| 4 | Agente de IA con navegador | 3 capturas de www.eden-ensaladas.com |
| 5 | Agente que construyó el sitio de Repara tu Maleta | Lista corta de lo que se construyó |

En la landing, cada caso muestra **3 capturas horizontales 16:10** escalonadas dentro de un
marco. Por eso todos los prompts piden el mismo formato. Cuando lleguen, pásame la carpeta y
yo las convierto a WebP y las coloco.

---

## 1. Capturas del sistema de JM Nutriólogo

```text
Necesito 3 capturas de pantalla del sistema de JM Nutriólogo (consultorio de nutrición con
dos sedes) para mostrarlo como caso de éxito en la página web de HummingX BI, la empresa que
lo construyó.

REGLA PRINCIPAL — DATOS DE SALUD
El sistema guarda datos de salud de pacientes reales. En las capturas NO puede aparecer
ningún dato real: ni nombres, teléfonos, correos, fechas de nacimiento, pesos, medidas,
reportes InBody, notas clínicas ni citas de pacientes reales.
- Usa un entorno de demo, staging o local con datos de prueba. Si no existe, crea pacientes
  y citas de prueba con nombres claramente ficticios (por ejemplo "Ana Prueba", "Luis Demo")
  y valores inventados pero creíbles.
- Si la única forma de sacar una captura es desde producción con datos reales, NO la saques:
  detente y avísame.
- Tampoco deben verse: llaves o tokens, URLs internas de administración, correos del equipo
  ni notificaciones del sistema operativo.

LAS 3 CAPTURAS (en este orden)
1. "El paciente agenda solo": la pantalla donde el paciente elige sede, día y hora para su
   cita (antes de confirmar).
2. "La agenda no se cruza entre sedes": la vista de agenda del nutriólogo o de su asistente
   con una semana que tenga citas en las dos sedes, bien distinguidas.
3. "Cada paciente recibe su seguimiento": el reporte del paciente que se comparte por link
   (idealmente con la lectura del InBody), con el paciente de prueba.

FORMATO
- Ventana de navegador de 1280 × 800 px con escala 2x → imagen final de 2560 × 1600 px (16:10).
- PNG, sin la barra del navegador, sin banners de cookies, sin chats ni ventanas emergentes
  abiertas, con la página cargada por completo (fuentes e imágenes).
- Que cada pantalla muestre su parte principal desde arriba; nada cortado a la mitad.
- Nombres de archivo: jm-1-agenda-paciente.png, jm-2-agenda-sedes.png, jm-3-reporte.png

ENTREGA
- Guarda las 3 imágenes en una carpeta llamada capturas-jm y dime la ruta.
- Por cada captura, una línea en español que describa lo que se ve (servirá como texto
  alternativo). Ejemplo: "Pantalla donde el paciente elige sede, día y hora de su cita."
- Si alguna no se pudo sacar, dime cuál y por qué. No sustituyas una pantalla por otra
  sin avisarme.
```

---

## 2. Resultados reales de Edén (para el agente que construye su sistema)

```text
Necesito UN dato real de resultado del sistema de Edén (barra de ensaladas y jugos) para
mostrarlo como caso de éxito en la página web de HummingX BI, la empresa que lo construyó.
Tú conoces el sistema: menú digital, pedidos en línea (comer ahí, recoger o para llevar),
programa de lealtad con código, integración con Loyverse, panel de comandas, pantallas en
el local y llaveros NFC.

REGLAS
- Solo cifras que salgan de consultas reales a la base de datos o a Loyverse. Nada estimado,
  redondeado "a ojo" ni inventado. Si un dato no se puede medir, dilo así.
- Excluye pedidos y clientes de prueba (los del equipo, los de desarrollo y los cancelados).
- No incluyas montos de dinero (ventas, ticket promedio, ingresos) ni datos de clientes
  individuales: solo totales.

QUÉ QUIERO QUE MIDAS (todos los que se puedan, con su periodo)
1. Pedidos hechos desde el celular del cliente (menú en línea), en total desde el arranque.
2. Clientes inscritos en el programa de lealtad.
3. Recompensas o puntos canjeados.
4. Clientes que regresaron: cuántos (o qué porcentaje) de los inscritos en lealtad hicieron
   2 o más compras.
5. Cualquier otro dato que muestre que el sistema le funciona al negocio (por ejemplo,
   comandas atendidas en el panel), siempre que sea medible.

ENTREGA
Para cada dato:
- La cifra, el periodo exacto (de qué fecha a qué fecha) y la fecha en que lo consultaste.
- La consulta o el método que usaste, para poder repetirlo.
- Qué excluiste.
Y al final, tu recomendación de cuál es el más fuerte para la página, redactado así:
"[cifra] [qué es]", por ejemplo: "1,240 pedidos hechos desde el celular desde marzo de 2026."

OPCIONAL — una captura del panel de comandas
Si puedes, saca una captura del panel de comandas con pedidos de prueba (nombres ficticios,
nada de clientes reales): ventana de 1280 × 800 a escala 2x (2560 × 1600 px), PNG, sin barra
del navegador. Nombre: eden-panel-comandas.png. Con una línea en español que describa lo que
se ve.
```

---

## 3. Capturas de reparatumaleta.com (agente con navegador)

```text
Entra a https://reparatumaleta.com y saca 3 capturas de pantalla del sitio para mostrarlo
como caso de éxito en la página web de HummingX BI, la empresa que lo construyó.

REGLAS
- Solo navega y mira. NO llenes formularios, NO envíes mensajes de WhatsApp, NO inicies sesión,
  NO compres ni aceptes nada.
- Si aparece un aviso de cookies, elige la opción que rechaza las no esenciales y ciérralo.
- Si aparece un chat o ventana emergente, ciérrala antes de capturar.

LAS 3 CAPTURAS (en este orden)
1. La portada completa de arriba: el primer pantallazo que ve un visitante.
2. La parte que muestra los servicios (qué reparan) o la ubicación/zona que atienden, la que
   explique mejor el negocio.
3. La parte que invita a escribir por WhatsApp (botón o sección de contacto), que se vea
   claro cómo te contactan.

FORMATO
- Ventana de navegador de 1280 × 800 px con escala 2x → imagen final de 2560 × 1600 px (16:10).
- PNG, sin la barra del navegador, con la página cargada por completo (fuentes e imágenes).
- Cada captura encuadrada en su sección: que no quede un título cortado arriba o abajo.
- Nombres: maleta-1-portada.png, maleta-2-servicios.png, maleta-3-whatsapp.png

ENTREGA
- Guarda las 3 imágenes en una carpeta llamada capturas-maleta y dime la ruta.
- Por cada captura, una línea en español que describa lo que se ve (texto alternativo).
- Si el sitio no carga, redirige a otro dominio o alguna sección no existe, dímelo en lugar de
  capturar otra cosa.
```

---

## 4. Capturas de www.eden-ensaladas.com (agente con navegador)

```text
Entra a https://www.eden-ensaladas.com (barra de ensaladas y jugos Edén) y saca 3 capturas de
pantalla del sitio para mostrarlo como caso de éxito en la página web de HummingX BI, la
empresa que lo construyó.

REGLAS
- Solo navega y mira. NO hagas pedidos, NO pagues, NO crees cuenta, NO escribas tu teléfono,
  NO participes en rifas ni inicies sesión. Puedes agregar productos al carrito solo para
  mostrarlo, pero nunca confirmes el pedido.
- Si aparece un aviso de cookies, elige la opción que rechaza las no esenciales y ciérralo.
- Cierra cualquier ventana emergente antes de capturar.

LAS 3 CAPTURAS (en este orden)
1. El menú digital: la portada o la lista de productos con sus fotos.
2. El pedido desde el celular: el carrito o el paso donde se elige comer ahí, recoger o para
   llevar (sin confirmar el pedido).
3. El programa de lealtad: la sección que explica los puntos o el código para clientes que
   regresan. Si no es visible sin iniciar sesión, captura donde se invita a unirse y avísame.

FORMATO
- Ventana de navegador de 1280 × 800 px con escala 2x → imagen final de 2560 × 1600 px (16:10).
- PNG, sin la barra del navegador, con la página cargada por completo (fuentes e imágenes).
- Cada captura encuadrada en su sección: que no quede un título cortado arriba o abajo.
- Nombres: eden-1-menu.png, eden-2-pedido.png, eden-3-lealtad.png

ENTREGA
- Guarda las 3 imágenes en una carpeta llamada capturas-eden y dime la ruta.
- Por cada captura, una línea en español que describa lo que se ve (texto alternativo).
- Si alguna sección no existe o pide iniciar sesión, dímelo en lugar de capturar otra cosa.
```

---

## 5. Lo que construimos para Repara tu Maleta (agente que construyó su sitio)

```text
Construiste el sitio y los sistemas de Repara tu Maleta (reparatumaleta.com), un
taller de reparación de maletas en CDMX y Estado de México. Necesito una lista
corta de LO QUE CONSTRUIMOS para mostrarla en el caso de éxito de la landing de
HummingX BI.

Cómo se va a ver: una sola línea de piezas cortas separadas por "·", en gris y
pequeña, debajo del logo del cliente. Ejemplo real de otro caso (Edén):
  Menú digital · Pedidos para recoger, comer ahí o a domicilio · Lealtad Edén
  Pass con QR · Integración con Loyverse y Google Maps · Panel de comandas ·
  3 pantallas de 32" · Llaveros NFC

Lo que ya dice el caso (para no repetirlo ni contradecirlo):
  "Apareces en Google cuando te buscan en tu zona y los clientes te escriben
  directo por WhatsApp."

Reglas:
1. Solo cosas que de verdad existen y están funcionando hoy. Revisa el código y
   el sitio en producción antes de responder. Nada planeado ni a medias.
2. Entre 4 y 7 piezas. Cada una de máximo 45 caracteres, en español, sin
   tecnicismos que un dueño de negocio no entienda (di "Botón para cotizar por
   WhatsApp", no "deep link wa.me").
3. Empieza con mayúscula, sin punto final.
4. Ideas de qué revisar (incluye solo lo que exista): sitio web, servicios con
   botón para cotizar, WhatsApp y llamada directa, galería de antes y después,
   ficha de Google / SEO local, mapa del taller, redes sociales, formularios,
   panel o sistema interno, integraciones.
5. NO incluyas cifras de visitas, ventas ni clientes, ni datos privados del
   cliente, contraseñas o claves. No digas que fue el primer cliente ni nada
   sobre el orden de los clientes.
6. Si algo no lo puedes confirmar, déjalo fuera y dímelo aparte.

Devuélveme exactamente esto:

PIEZAS
- ...
- ...

NO CONFIRMADO (si hay)
- ...

FUENTE
- Qué revisaste para confirmar cada pieza (archivo, ruta o página).
```

