# MOBA Dates

> **Estado del MVP** — Proyecto Next.js inicializado. Las funcionalidades del MVP están pendientes.

## Desarrollo local

Desde la raíz del repositorio, con Node.js y npm instalados, ejecuta

```sh
npm ci
npm run dev
```

Abre [localhost:3000](http://localhost:3000). La página inicial está en `src/app/page.tsx`. Usa `npm run lint` para revisar el código y `npm run build` para compilar la aplicación.

## 1. Idea del proyecto

Crear una plataforma web inspirada en RiftDaters para jugadores de **Mobile Legends: Bang Bang (MLBB)**. Su objetivo es ayudar a encontrar dúos, integrantes para el equipo, amistades y, si el usuario lo desea, una conexión romántica. La app debe combinar compatibilidad para jugar con perfiles y matches mutuos.

El proyecto también se ha llamado informalmente **“Tinder Mobile Legends :v”**. El nombre comercial final está pendiente.

## 2. Propuesta de uso

1. El usuario crea una cuenta y arma su perfil de jugador.
2. Explora perfiles compatibles en Discover.
3. Da like o pasa.
4. Si dos usuarios se dan like, se crea un match.
5. Los usuarios pueden conversar y coordinar una partida.

El perfil principal de la portada debe ser de ejemplo, no una cuenta real. Los miembros reales se muestran en Discover una vez autenticados.

## 3. Funcionalidades previstas

### Cuentas y perfiles

- Registro, inicio de sesión y recuperación de cuenta.
- Nombre visible, edad, foto o avatar y descripción.
- Región/servidor de juego.
- Rango actual y, opcionalmente, rango máximo.
- Roles, carriles y héroes principales.
- Modos de juego y estilo de juego preferidos.
- Horarios habituales y zona horaria.
- Tipo de conexión que busca: dúo/equipo, amistad, citas o una combinación elegida por la persona.
- Control para ocultar el perfil y editar o retirar los datos visibles.

La información de rango, servidor, ID y héroes se ingresaría manualmente en el MVP. No se ha confirmado una integración oficial con MLBB para verificarla, por lo que la app no debe afirmar que esos datos están verificados.

### Discover y matches

- Mostrar perfiles en tarjetas.
- Dar like o pasar.
- Crear match únicamente cuando el interés sea mutuo.
- Aplicar preferencias mutuas y filtros de compatibilidad.
- Priorizar combinaciones útiles de roles, horarios, modo y preferencias.
- Permitir ocultar o bloquear perfiles.

La orientación y las etiquetas de afinidad no deben convertirse automáticamente en filtros o criterios de ordenamiento. El usuario debe controlar qué información personal comparte.

### Chat

- Mensajes privados disponibles después de un match.
- Historial persistente.
- Bloqueo, deshacer match y reportes.
- Validar en el servidor que el usuario pertenece a la conversación y que el match sigue habilitado.

### Comunidad, ayuda y moderación

- Reglas de comunidad y preguntas frecuentes.
- Enlace opcional a Discord.
- Reportar perfiles y mensajes.
- Herramientas administrativas para revisar reportes, retirar contenido y restringir cuentas.

## 4. Seguridad y privacidad

- Definir la edad mínima antes del lanzamiento; en la conversación se propuso considerar una plataforma para adultos, pero no es una decisión cerrada.
- No mostrar ubicación precisa ni datos de contacto privados en perfiles públicos.
- Permitir bloqueo, reporte y ocultamiento del perfil.
- Limitar spam, suplantación, estafas, acoso y mensajes no deseados.
- Guardar secretos solamente en variables de entorno del servidor; nunca incluirlos en el JavaScript del navegador.
- Verificar permisos en el servidor para lecturas y escrituras de perfiles, likes, matches, mensajes y datos Plus.
- Definir políticas de privacidad, términos, retención y eliminación de datos antes de abrir registros públicos.

## 5. Stack inicial conversado

| Componente | Tecnología | Responsabilidad prevista |
|---|---|---|
| Aplicación web y hosting | Next.js + Vercel | Interfaz y lógica de servidor en un solo monolito. |
| Base de datos | Neon PostgreSQL | Perfiles, preferencias, likes, matches, conversaciones, mensajes, reportes y estado de suscripción. |
| Autenticación | Clerk | Registro, inicio de sesión y sesiones. Guardar en Neon el ID de Clerk junto con los datos propios de la app. |
| Imágenes | Cloudinary | Carga, transformación y entrega de fotos de perfil. Guardar en Neon la URL y metadatos, no el archivo binario. |
| Pagos | Polar | Checkout y suscripciones para funciones Plus, cuando se decida lanzar monetización. |
| Chat en vivo | WebSockets en Vercel (propuesta) | Entrega instantánea de mensajes; Neon conserva el historial permanente. |

### Arquitectura acordada

MOBA Dates usará **un monolito Next.js con el backend por capas y el frontend por funcionalidades**. El [ADR-002](docs/adr/002-frontend-por-funcionalidades.md) explica cómo organizar las páginas, los componentes y el estado de la interfaz.

En el backend, el registro de usuarios pasará por estas capas dentro de `src/`.

| Archivo previsto | Responsabilidad |
|---|---|
| `app/api/users/route.ts` | Autenticar la solicitud y devolver la respuesta HTTP. |
| `dtos/user.dto.ts` | Definir los datos de entrada y salida y validar la entrada con Zod. |
| `services/user.service.ts` | Aplicar las reglas de registro y coordinar la operación. |
| `repositories/user.repository.ts` | Leer y guardar usuarios. |
| `database/unit-of-work.ts` | Compartir una transacción entre los repositorios de usuarios, identidades y perfiles. |
| `providers/auth.provider.ts` | Obtener la identidad autenticada mediante el proveedor configurado. |

El [registro de decisión ADR-001](docs/adr/001-arquitectura-por-capas.md) explica la elección, las alternativas y cómo aislar los proveedores para facilitar futuras migraciones.

### Notas de integración y despliegue

- La ruta de chat debe autenticar con Clerk, comprobar la membresía del match, guardar el mensaje en Neon y emitir el evento en tiempo real.
- Vercel admite WebSockets, pero una conexión puede terminar y los dos usuarios pueden conectarse a distintas instancias. La app debe manejar reconexiones. Si el despliegue necesita distribuir eventos entre instancias, podría incorporarse Redis/pub-sub más adelante.
- No se ha decidido aún si implementar WebSockets desde el primer MVP o comenzar con actualización periódica de mensajes. El objetivo expresado es iniciar con un monolito Next.js y observar cómo responde el producto.
- Los eventos de Polar deben verificarse y reflejar cambios de suscripción en Neon. El acceso a Plus no debe depender solamente de que el navegador llegue a una página de pago exitoso.
- Mantener variables de entorno separadas para desarrollo, preview y producción.

## 6. Alcance recomendado del MVP

1. Registro e inicio de sesión.
2. Crear y editar perfil.
3. Discover con likes y pases.
4. Match mutuo.
5. Chat básico con historial, bloqueo y reporte.
6. Panel administrativo mínimo para moderar reportes.
7. Cloudinary para fotos.

Los pagos, boosts, filtros avanzados, estados “en línea”, indicador “escribiendo…”, confirmaciones de lectura y funciones sociales adicionales pueden agregarse después de validar el uso básico.

## 7. Posible plan Plus (no aprobado todavía)

Como referencia de producto, se conversaron ideas como filtros avanzados, ver likes recibidos, deshacer un pase, más Super Likes y boosts. Aún no hay precio, beneficios definitivos ni política comercial aprobada. El matching y el chat básico deberían permanecer accesibles sin pago si se mantiene el enfoque descrito.

## 8. Entidades de datos iniciales

- `users`: identidad de Clerk y datos de cuenta de la app.
- `profiles`: campos públicos y de juego.
- `preferences`: objetivos de conexión y criterios de descubrimiento.
- `swipes`: usuario que da like o pasa y perfil evaluado.
- `matches`: pares de usuarios con interés mutuo.
- `conversations`: conversación vinculada a un match.
- `messages`: contenido, autor y fecha del mensaje.
- `reports`: denuncias y estado de revisión.
- `subscriptions`: referencia a Polar y estado de beneficios Plus.

Los nombres son orientativos; el esquema definitivo debe normalizarse y aplicar restricciones e índices según las consultas reales.

## 9. Decisiones pendientes

- Nombre final, identidad visual y dominio.
- Edad mínima y proceso de moderación.
- Público y regiones de lanzamiento.
- Campos definitivos del perfil y vocabulario de roles/carriles.
- Si se permitirá buscar amistad, equipo y citas en un solo perfil o con modos separados.
- Si habrá verificación manual o integración legítima con datos del juego.
- Estrategia inicial de chat: WebSockets en Vercel o polling temporal.
- Si hace falta Redis/pub-sub al desplegar y probar conexiones entre instancias.
- Funciones, precio y condiciones de Plus.
- Reglas de privacidad, eliminación, reportes y retención de mensajes.

## 10. Alcance de este documento

Este README distingue las decisiones aceptadas de las propuestas para el MVP. La estructura de archivos describe cómo se organizará el código a medida que se implemente cada funcionalidad.
