# MOBA Dates · Especificaciones

> **Estado:** decisiones de producto y propuesta de modelo de datos. La implementación está pendiente. Para una introducción al proyecto, consulta el [README](README.md).

## 1. Idea del proyecto

MOBA Dates es una plataforma web de **citas exclusivamente para jugadores de Mobile Legends: Bang Bang (MLBB)**. Cada persona explora perfiles con intención romántica. Los roles, héroes y horarios ayudan a descubrir intereses en común y a planear una primera cita jugando juntos.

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
- Cada usuario tiene una sola cuenta de Clerk. El acceso con Google o correo electrónico lleva al mismo perfil de MOBA Dates cuando ambos métodos están vinculados a esa cuenta.
- El correo electrónico se guarda solo en Clerk. Cuando la aplicación lo necesita, consulta allí la dirección verificada.
- El registro crea un perfil en borrador. La persona puede guardar sus avances y retomarlos más tarde. Solo puede entrar en Discover y aparecer allí cuando completa los datos obligatorios y las preferencias de citas.
- Para publicar el perfil y explorar Discover se requiere un nombre visible, una imagen de perfil, género, país de residencia, preferencias de citas, al menos dos héroes favoritos distintos y al menos un rol de MLBB.
- Una vez publicado el perfil, solo se pueden guardar cambios si todos los campos obligatorios siguen completos. Si falta alguno, se conserva la versión publicada hasta que la persona complete los datos y guarde los cambios.
- Todas las cuentas pueden empezar con un avatar aleatorio y subir hasta 5 imágenes de su elección. En el MVP, pueden publicarlas de inmediato sin mostrar el rostro. La persona elige una imagen principal para Discover y las demás aparecen a continuación en la galería del perfil completo.
- La edad se calcula a partir de la fecha de nacimiento. La descripción y los demás datos de juego son opcionales.
- País de residencia y región/servidor de juego.
- Rango actual de MLBB y, opcionalmente, rango máximo histórico. En el MVP se guarda solo el rango general, sin divisiones ni estrellas.
- Cada persona elige de forma independiente sus roles (clases de héroe, como Mago o Tanque), sus posiciones en la partida (como Jungla, Roam o carril de Oro) y sus héroes favoritos. Ordena sus héroes favoritos y el primero es el principal.
- En el perfil, la cuenta gratuita permite elegir hasta 3 héroes favoritos y 2 roles. Con Plus, los máximos son 5 héroes favoritos y 3 roles.
- Al vencer Plus, el perfil muestra automáticamente los primeros 3 héroes y los primeros 2 roles según el orden de cada lista. La persona puede cambiar ese orden al volver. Las selecciones adicionales se conservan ocultas y quedan fuera de los filtros de Discover. Al reactivar Plus, vuelven a estar disponibles.
- Con la cuenta gratuita, se puede sustituir un héroe visible por uno nuevo. El héroe sustituido sale de la lista y los héroes ocultos se conservan.
- El catálogo indica las clases de cada héroe. Un héroe puede tener varias clases. Los roles que prefiere jugar cada persona se eligen explícitamente.
- Modos de juego y estilo de juego preferidos.
- Cada persona puede indicar varios intervalos semanales de disponibilidad en su zona horaria. Un horario que cruza la medianoche se guarda como un solo intervalo.
- Al guardar la disponibilidad, se unen automáticamente los intervalos del mismo perfil que se solapan o son consecutivos, incluso al pasar de un día al siguiente o del domingo al lunes.
- Género propio y preferencias de citas. Cada persona puede elegir uno o varios géneros y un rango de edad para conocer a otras personas.
- Para publicar el perfil, cada persona debe elegir una sola opción en «¿Qué buscas?». Puede cambiarla después.
  - Relación seria.
  - Citas casuales.
  - Algo serio, pero abierto a algo casual.
  - Algo casual, pero abierto a algo serio.
  - Aún lo estoy descubriendo.
- Control para editar o retirar los datos visibles.

En el MVP, cada persona introduce sus datos de juego manualmente. El ID de MLBB queda fuera del perfil y del registro. La app presenta los datos de juego como información declarada por la persona.

### Discover y matches

- La tarjeta de Discover muestra la foto principal o el avatar, nombre, edad, país, tipo de relación y rol o héroe principal. Si hay una coincidencia de juego, se destaca una, por ejemplo, «Ambos juegan Ranked por la noche».
- Al abrir el perfil completo se ven la biografía, las fotos adicionales, los héroes, los modos de juego y los horarios que la persona haya compartido. El rango de MLBB solo se muestra aquí. Todas las cuentas pueden abrir el perfil completo.
- Dar like o pasar. Cada cuenta gratuita recibe 20 likes al día, que se renuevan a medianoche según su zona horaria. Al agotar el cupo puede seguir viendo perfiles y pasando. Con Plus, los likes son ilimitados.
- Cada like enviado cuenta para el cupo diario, incluso si se retira antes del match. Retirarlo no devuelve el uso.
- Un Super Like consume únicamente un Super Like. Se puede enviar incluso después de agotar los 20 likes diarios.
- El servidor fija el instante de la próxima renovación al iniciar cada ciclo. Cambiar la zona horaria del dispositivo o de la cuenta no altera ese instante. Al renovarse el cupo, se calcula la siguiente medianoche con la zona horaria vigente en la cuenta.
- Discover muestra una cuenta regresiva calculada a partir de la hora del servidor y el instante de renovación. Si faltan dos horas y la persona cambia de zona horaria, siguen faltando dos horas.
- Al pasar un perfil, este queda oculto en Discover durante 7 días para quien lo pasó. Después puede volver a aparecer si cumple las preferencias mutuas. Con Plus se puede deshacer el último pase de inmediato.
- Pasar un perfil conserva el like que esa persona haya enviado. Quien lo envió puede retirarlo antes del match. Si el like sigue activo cuando la otra persona devuelve el like, se crea el match.
- La versión gratuita muestra solo la cantidad de likes recibidos que siguen activos y pendientes de match. Al intentar ver quién los envió, aparece una invitación a suscribirse a Plus. Con Plus se puede consultar la lista de perfiles.
- Excepción para los likes internacionales: si alguien de otro país envía un like, la persona que lo recibe puede ver su perfil gratis y darle like o pasar. Se mantienen las preferencias mutuas de edad y género. Esta respuesta no amplía la búsqueda gratuita en Discover.
- Cualquier persona puede ver gratis quién le envió un Super Like y decidir si le da like o pasa.
- Crear match únicamente cuando el interés sea mutuo.
- Mostrar dos perfiles entre sí solo si el género y la edad de cada persona cumplen las preferencias de la otra.
- Discover busca por defecto en el país de residencia. La cuenta gratuita solo puede ver perfiles de ese país. Plus permite elegir un país concreto de Latinoamérica para buscar.
- Cambiar el país de búsqueda o dejar que venza Plus conserva los likes, matches y chats, incluidos los internacionales. Al vencer Plus, Discover vuelve al país de residencia.
- Al vencer Plus, se conservan los filtros exclusivos del plan, incluido el país elegido, pero dejan de aplicarse. Al volver a suscribirse, la persona debe confirmar si quiere recuperarlos.
- Los filtros gratuitos incluyen género, edad y tipo de relación. Plus añade filtros por país, rol, posición, héroe favorito, rango de MLBB, modo de juego y horario disponible.
- El filtro de rango de Plus compara el rango actual con el mínimo y el máximo elegidos, incluidos ambos extremos.
- El filtro de horario de Plus usa la disponibilidad que cada persona ya guardó en su perfil. Al activarlo, Discover compara los intervalos en una zona horaria común y exige al menos 15 minutos continuos de coincidencia.
- En los filtros de rol, posición, héroe y modo de juego se pueden elegir varias opciones por categoría. El perfil debe coincidir con al menos una opción de cada categoría seleccionada. Una categoría vacía no limita la búsqueda.
- El filtro de héroes busca entre todos los favoritos del perfil, incluido el principal.
- Discover evalúa cada categoría por separado. Si un perfil cumple los filtros de héroe y rol, aparece aunque la persona use ese héroe en otro rol.
- Discover incluye todos los tipos de relación por defecto y permite seleccionar varios en el filtro.
- Dentro del país de búsqueda, priorizar a quienes comparten horarios y modos de juego.
- Pausar Discover es gratis. La persona deja de ver recomendaciones y de aparecer ante gente nueva. Puede seguir chateando con sus matches y quienes ya recibieron un like suyo pueden corresponderle.
- El modo Incógnito es exclusivo de Plus. Permite seguir explorando y dando likes. Solo quienes hayan recibido un like de esa persona pueden ver su perfil en Discover.
- Si Plus vence con el modo Incógnito activo, Discover se pausa automáticamente. La app avisa a la persona y le permite decidir cuándo volver a mostrar su perfil.
- Permitir ocultar o bloquear perfiles.

La orientación y las etiquetas de afinidad no deben convertirse automáticamente en filtros o criterios de ordenamiento. El usuario debe controlar qué información personal comparte.

### Notificaciones dentro de la web

- La campana muestra el número de avisos sin leer. La bandeja ordena los avisos del más reciente al más antiguo. Cada persona puede marcar uno o todos como leídos. Abrir un aviso lo marca como leído, sin cambiar el estado del mensaje o del like.
- Un like o Super Like pendiente genera un aviso para quien lo recibe. Un pase no genera avisos. Al crearse un match, se retiran los avisos de los likes correspondientes y cada participante recibe un aviso del match que abre el chat.
- Un mensaje nuevo genera un aviso para el otro participante. La bandeja agrupa los mensajes por conversación y muestra cuántos avisos quedan sin leer. Al abrir el chat se marcan como leídos los avisos de esa conversación.
- El servidor comprueba los permisos al consultar la bandeja y al abrir cada aviso. Para un like nacional ordinario, la cuenta gratuita solo ve el aviso y el contador. No recibe el nombre, foto, ID del remitente ni un enlace a su perfil. Plus permite ver el perfil. Los Super Likes y los likes internacionales mantienen su acceso gratuito.
- Al retirar o cancelar un like se elimina su aviso. Al bloquear, reportar o deshacer un match se retiran los avisos de ese match y sus mensajes para ambos. Al borrar una conversación se eliminan sus avisos de mensajes. El contador solo incluye avisos que la persona puede consultar.

### Chat

- Mensajes privados de texto e imágenes disponibles después de un match.
- Desde el match se pueden compartir teléfonos, usuarios de redes sociales y enlaces externos. Antes de enviar datos de contacto, la aplicación muestra un aviso. En el chat se puede proponer una partida y la otra persona puede confirmar la hora.
- Historial persistente.
- Bloqueo, deshacer match y reportes.
- Al deshacer un match sin bloquear ni reportar, se cierra el match y se oculta el chat para ambos. Los perfiles pueden volver a aparecer entre sí en Discover después de 7 días si cumplen las preferencias mutuas. Para volver a hablar, ambos deben dar like de nuevo y empezar un chat vacío.
- Validar en el servidor que el usuario pertenece a la conversación y que el match sigue habilitado.

### Comunidad, ayuda y moderación

- Reglas de comunidad y preguntas frecuentes.
- Enlace opcional a Discord.
- Reportar perfiles y mensajes.
- Cada reporte requiere un motivo del catálogo y admite un comentario opcional. Se guarda aparte el contenido denunciado y el contexto necesario. La evidencia se elimina 30 días después del cierre del caso. Los registros de acceso de moderadores se conservan 90 días desde cada consulta. Ambos plazos se revisarán por país antes del lanzamiento.
- Herramientas administrativas para revisar reportes, retirar contenido y restringir cuentas.
- Los moderadores autorizados pueden consultar cualquier conversación existente, incluso sin un reporte. Cada consulta requiere un motivo y queda registrada. La política de privacidad debe explicar este acceso antes de abrir el registro público.
- El moderador puede descartar un reporte sin infracción, retirar una imagen o texto y avisar a la persona, suspender temporalmente la cuenta por infracciones repetidas o cerrarla por una infracción grave, como una estafa confirmada.
- Si hay indicios de que una persona es menor de 18 años, se suspende su acceso mientras se revisa el caso.
- La persona puede apelar desde la pantalla de suspensión. Si el moderador descarta los indicios, restablece el acceso. Solo si persisten las dudas se solicita una comprobación de edad a un proveedor externo, que comunica a MOBA Dates únicamente si la persona tiene 18 años o más.
- Al suspender una cuenta se detiene la renovación automática de Plus y se conserva el saldo de Super Likes y Boosts comprados. Si prospera la apelación, se restituyen automáticamente los días de Plus pagados que la persona perdió durante la suspensión. La renovación solo se reactiva si la persona lo confirma.
- Si se confirma una infracción grave y se cierra la cuenta definitivamente, la persona pierde el saldo pendiente de Super Likes y Boosts comprados y los días restantes de Plus. Antes del lanzamiento se revisarán las obligaciones de reembolso de cada país.
- Reportar un perfil o mensaje bloquea de inmediato el contacto entre ambas personas. Sus perfiles dejan de aparecer entre sí y se impiden nuevos mensajes. Un moderador revisa el caso.
- Al bloquear, incluso mediante un reporte, se cancelan los likes y Super Likes pendientes en ambos sentidos. Se registra la fecha y el motivo de cancelación y se conservan los usos consumidos. Desbloquear no reactiva esos likes.
- Si había un match, se cierra y el chat se oculta para ambas personas. El moderador puede consultar los mensajes necesarios para revisar el reporte. El bloqueo sigue activo hasta que quien reportó decida retirarlo, incluso si se descarta el reporte.
- Al retirar el bloqueo, ambos perfiles pueden volver a aparecer en Discover si cumplen las preferencias mutuas. Para volver a hablar, ambos deben dar like de nuevo. El nuevo match abre un chat vacío.

## 4. Seguridad y privacidad

- El registro y el uso de MOBA Dates están reservados a personas de 18 años o más.
- En el MVP, el registro pide la fecha de nacimiento y una confirmación explícita de mayoría de edad. El servidor valida la fecha y solo permite crear la cuenta si la persona ya cumplió 18 años y confirmó su edad. PostgreSQL exige ambos datos y comprueba la edad a la fecha de confirmación. Solo una cuenta eliminada puede prescindir de ellos al anonimizarse.
- No mostrar ubicación precisa ni datos de contacto privados en perfiles públicos.
- Permitir bloqueo, reporte y ocultamiento del perfil.
- Al solicitar la eliminación de la cuenta, se oculta el perfil de inmediato y se detiene la renovación de Plus. La persona puede elegir entre eliminar la cuenta de inmediato o conservar 7 días para recuperarla antes de la eliminación definitiva.
- Al eliminar la cuenta definitivamente, se cierran los matches. La otra persona conserva los mensajes y las imágenes enviadas en el chat en modo de solo lectura. El nombre de la cuenta eliminada se sustituye por «Usuario desconocido».
- Si la otra persona elimina esa conversación, el borrado es definitivo. Soporte y administración no pueden restaurarla para esa persona. Se eliminan el historial y las imágenes del chat. Si hay un reporte abierto, se conserva por separado solo la evidencia necesaria para resolverlo. El acceso del moderador a esa evidencia no permite devolver el chat a la bandeja.
- La persona puede desactivar su cuenta hasta por 30 días. El perfil queda oculto y los chats se pausan. Puede reactivarla manualmente antes de que termine el plazo. Al cumplirse los 30 días, recibe un aviso y la cuenta sigue oculta hasta que confirme la reactivación.
- Durante la desactivación, los matches conservan el chat en modo de solo lectura con el aviso «Esta cuenta está temporalmente inactiva». Pueden deshacer el match o reportar mensajes. Al reactivar la cuenta, se reanuda el chat de los matches que sigan abiertos.
- La desactivación voluntaria detiene la renovación automática de Plus y conserva los Super Likes y Boosts comprados. Los días de Plus ya pagados siguen contando. Al reactivar la cuenta, la persona puede usar los días restantes y elegir si vuelve a activar la renovación.
- Limitar spam, suplantación, estafas, acoso y mensajes no deseados.
- Guardar secretos solamente en variables de entorno del servidor; nunca incluirlos en el JavaScript del navegador.
- Verificar permisos en el servidor para lecturas y escrituras de perfiles, likes, matches, mensajes, notificaciones y datos Plus.
- Definir políticas de privacidad, términos, retención y eliminación de datos antes de abrir registros públicos.

## 5. Stack inicial conversado

| Componente | Tecnología | Responsabilidad prevista |
|---|---|---|
| Aplicación web y hosting | Next.js + Vercel | Interfaz y lógica de servidor en un solo monolito. |
| Base de datos | Neon PostgreSQL | Perfiles, preferencias, likes, matches, conversaciones, mensajes, notificaciones, reportes y estado de suscripción. |
| Autenticación | Clerk | Registro, inicio de sesión y sesiones. Guardar en Neon el ID de Clerk junto con los datos propios de la app. |
| Imágenes | Cloudinary | Carga, transformación y entrega de fotos de perfil e imágenes del chat. Guardar en Neon la URL y metadatos, no el archivo binario. |
| Pagos | Polar | Checkout para la suscripción mensual Plus y las compras puntuales. |
| Chat en vivo | WebSockets en Vercel (propuesta) | Entrega instantánea de mensajes; Neon conserva el historial según la política de retención. |

### Notas de arquitectura

- El [ADR-001](docs/adr/001-arquitectura-por-capas.md) establece un monolito Next.js por capas. Los puntos de entrada validan con DTOs y Zod. Los servicios aplican las reglas de negocio y autorizan las operaciones. Los repositorios y `database/` encapsulan el acceso a datos. Los adaptadores de `providers/` aíslan a los proveedores externos.
- El [ADR-002](docs/adr/002-frontend-por-funcionalidades.md) organiza el frontend por funcionalidades y define cómo compartir componentes y gestionar el estado.
- La base prevista es PostgreSQL en Neon. El ADR deja abiertas la elección del ORM y la del controlador. La unidad de trabajo coordina las escrituras locales en una transacción; las operaciones externas quedan fuera de ella.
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
8. Bandeja web de notificaciones de likes, Super Likes, matches y mensajes.

Los pagos, boosts, filtros avanzados, estados “en línea”, indicador “escribiendo…”, confirmaciones de lectura y funciones sociales adicionales pueden agregarse después de validar el uso básico.

## 7. Mejoras de pago

El modelo combina una experiencia gratuita de citas con mejoras de pago inspiradas en Tinder. Las opciones propuestas incluyen ver quién te dio like, deshacer un pase, usar filtros avanzados, enviar más Super Likes y destacar el perfil temporalmente con un boost.

**El chat básico entre personas con un match es gratuito.** Las mejoras de pago facilitan descubrir perfiles, expresar interés y ganar visibilidad.

**El modelo de pago combina una suscripción mensual Plus y compras puntuales.**

- Gratis: 20 likes diarios. La cuenta gratuita no incluye Super Likes ni Boosts.
- Plus: likes ilimitados, opción de deshacer el último pase, lista de personas que te dieron like, 7 Super Likes por semana y 3 Boosts mensuales de 30 minutos cada uno.
- Los cupos de Plus se renuevan sin acumular los usos sobrantes. Cualquier persona puede comprar Super Likes y Boosts por separado. Las compras quedan disponibles hasta usarlas.
- Para cada mejora se consume primero el cupo vigente de Plus. Una vez agotado, se usan las compras del mismo tipo, empezando por la más antigua. Cada uso queda vinculado a un único cupo o compra.
- Un Boost destaca el perfil durante 30 minutos ante personas que cumplen las preferencias mutuas. Si Discover está pausado o el modo Incógnito está activo, se pide confirmación para volver a mostrar el perfil antes de consumir el Boost. Si la persona cancela, conserva el Boost y su configuración de privacidad.

Quedan por decidir los beneficios adicionales de Plus y los precios.

## 8. Propuesta de modelo de datos para PostgreSQL

El modelo propuesto tiene 31 tablas y 48 claves foráneas. La restricción que impide solapamientos entre ciclos de likes requiere la extensión `btree_gist` de PostgreSQL. Cada tabla tiene una clave primaria `id`. Los catálogos y la relación entre héroes y clases usan `integer`. Las demás tablas usan `uuid`. Cada clave foránea tiene el tipo de la clave primaria que referencia.

| Tabla | Tipo de `id` | Campos principales |
|---|---|---|
| `users` | `uuid` | Fecha de nacimiento privada, fecha de confirmación de mayoría de edad, zona horaria, estado de cuenta, fechas de desactivación y eliminación programada. |
| `auth_identities` | `uuid` | Usuario, proveedor e identificador externo (inicialmente Clerk). Son únicas las combinaciones de proveedor e identificador externo y de usuario y proveedor. |
| `profiles` | `uuid` | Usuario, nombre visible, género, país, tipo de relación, biografía, avatar, referencias al rango actual y al máximo histórico opcional, servidor, estilo de juego, estado de Discover. |
| `game_ranks` | `integer` | Nombre del rango general y posición en la escala de MLBB. El nombre y la posición son únicos. |
| `profile_images` | `uuid` | Perfil, identificador de Cloudinary y posición. La primera imagen es la principal. |
| `game_options` | `integer` | Categoría (héroe, rol, posición o modo de juego) y nombre de la opción. Cada nombre es único dentro de su categoría. |
| `hero_classes` | `integer` | Héroe y clase del catálogo. Cada par es único. El héroe debe pertenecer a la categoría de héroes y la clase a la de roles. |
| `profile_game_choices` | `uuid` | Perfil, opción del catálogo de MLBB y posición dentro de su categoría. Cada opción aparece una sola vez por perfil. La primera posición entre los héroes identifica al principal. |
| `availability` | `uuid` | Una fila por intervalo semanal del perfil, con día de la semana y hora de inicio en la zona horaria de la cuenta y duración en minutos. |
| `preferences` | `uuid` | Usuario, edad mínima y máxima, país de búsqueda, referencias opcionales a los rangos mínimo y máximo de búsqueda, indicador del filtro de horario y estado de activación de los filtros de Plus. |
| `preferred_game_choices` | `uuid` | Preferencia y opción del catálogo de MLBB. Una fila por opción seleccionada, con la combinación de preferencia y opción única. |
| `preferred_genders` | `uuid` | Preferencia y género seleccionado. Cada combinación es única. |
| `preferred_relationship_types` | `uuid` | Preferencia y tipo de relación seleccionado. Cada combinación es única. Sin filas se incluyen todas las opciones. |
| `swipes` | `uuid` | Emisor, destinatario, acción, fecha, fecha y motivo de cancelación, match que consumió el like y uso de mejora para el Super Like, cuando corresponda. |
| `daily_like_periods` | `uuid` | Usuario, inicio y fin del ciclo de likes gratuitos como instantes absolutos. Los ciclos de un mismo usuario no se solapan. El cupo usado se calcula a partir de los likes enviados en ese intervalo. |
| `matches` | `uuid` | Dos usuarios, fecha de creación, fecha y motivo de cierre. |
| `blocks` | `uuid` | Usuario que bloquea, usuario bloqueado, fecha de inicio y de retirada. |
| `conversations` | `uuid` | Match asociado y fecha de creación. |
| `messages` | `uuid` | Conversación, autor, texto, identificador de imagen en Cloudinary y fecha de envío. |
| `notifications` | `uuid` | Una referencia al evento (`swipe_id`, `match_id` o `message_id`), destinatario solo para matches (`match_recipient_id`), fecha de creación (`created_at`) y fecha de lectura opcional (`read_at`). La vista `notification_inbox` calcula el destinatario de likes y mensajes. |
| `game_sessions` | `uuid` | Conversación, proponente, hora propuesta, fecha de propuesta y fecha de confirmación por el otro participante. |
| `moderator_access_log` | `uuid` | Moderador, identificador de la conversación consultada, motivo, fecha y hora. El registro no guarda el contenido del chat. |
| `report_reasons` | `integer` | Código único y etiqueta del motivo de denuncia. |
| `reports` | `uuid` | Denunciante, cuenta denunciada, motivo del catálogo, comentario opcional, estado, moderador asignado, resolución y fechas. |
| `report_evidence` | `uuid` | Reporte, tipo de contenido, texto o referencia a una copia independiente de la imagen y fecha de captura. La eliminación se calcula desde el cierre del reporte. |
| `appeals` | `uuid` | Cuenta, decisión impugnada, estado, resultado de la comprobación de edad si procede y resolución. |
| `subscriptions` | `uuid` | Usuario, referencia única de Polar, estado, renovación y días pendientes de restitución. |
| `subscription_periods` | `uuid` | Suscripción, inicio y fin del período pagado. |
| `plus_allowances` | `uuid` | Período de suscripción, tipo de mejora, inicio y fin de vigencia y cantidad concedida. |
| `purchases` | `uuid` | Usuario, referencia única de Polar, tipo de mejora, cantidad comprada y fecha de compra. |
| `benefit_uses` | `uuid` | Referencia a un cupo de Plus o a una compra y fecha de uso. El origen determina el usuario y la mejora. |

Reglas para las primeras migraciones

- En el registro, crear el usuario, su identidad externa y el perfil en borrador en una sola transacción. Si falla una escritura, revertir las tres. Cada usuario tiene un único perfil y como máximo una configuración de preferencias.
- Calcular la edad desde la fecha de nacimiento. Publicar solo la edad. Eliminar los datos identificativos al cerrar definitivamente una cuenta y conservar una referencia anónima para mostrar «Usuario desconocido» en los chats que sigan visibles.
- Permitir un solo match abierto por pareja y una conversación por match. Al volver a coincidir, crear un match nuevo. Registrar los likes y crear el match en una transacción para evitar duplicados.
- Ordenar los dos identificadores de cada pareja y aplicar un índice único a las parejas con match abierto. Al confirmar la transacción, cada match debe tener exactamente dos likes o Super Likes recíprocos de esa pareja, uno por emisor y ninguno cancelado. Al cerrarlo, registrar juntos la fecha y el motivo. Ambos campos quedan vacíos mientras esté abierto.
- La conversación tiene una referencia única al match. Verificar que autores y proponentes pertenezcan al match.
- En `notifications`, exigir exactamente una referencia de evento con `CHECK (num_nonnulls(swipe_id, match_id, message_id) = 1)`. El tipo de aviso se deduce de la referencia y, para un swipe, de su acción. Usar claves foráneas con borrado en cascada para el destinatario y los eventos.
- Cada like o mensaje tiene como máximo un aviso. La vista toma el destinatario de `swipes.recipient_id` o del participante que no escribió el mensaje. Para un match abierto se exige un destinatario que participe en él y se admite un aviso por participante. La lectura debe ser igual o posterior a la creación.
- La vista excluye los likes cancelados o consumidos y los matches cerrados con sus mensajes. El servicio crea y retira los avisos en la misma transacción que el evento. Filtra la bandeja por el usuario autenticado y cuenta los avisos con `read_at IS NULL`.
- Para marcar un aviso como leído, el servidor obtiene el identificador de Clerk de la sesión verificada y llama a `mark_notification_read` con ese identificador y el ID del aviso. La función comprueba la cuenta activa y el destinatario en la misma operación. Solo el rol del servidor debe poder ejecutarla, sin permiso de actualización directa sobre `notifications`.
- El catálogo distingue héroes de roles y mantiene la categoría de cada opción. Cada posición es única dentro de la categoría y el perfil. Las imágenes ocupan posiciones únicas del 1 al 5. La edición de opciones de un perfil se serializa para evitar posiciones duplicadas.
- La disponibilidad usa días del 1 (lunes) al 7 (domingo) y duraciones de 1 a 10 080 minutos. La combinación de perfil, día, hora de inicio y duración es única. Al repetir un horario idéntico, el servicio conserva la fila existente. Al guardar intervalos solapados o consecutivos, el servicio los une.
- Los límites de edad, cuando se indiquen, deben ser de al menos 18 años y el mínimo no puede superar al máximo. Los ciclos de likes de una cuenta no pueden solaparse y pueden compartir el instante de renovación.
- Se impiden los bloqueos y likes propios. Solo puede existir un like o Super Like pendiente por emisor y destinatario. Cada mensaje requiere texto con contenido o una imagen y su autor debe participar en el match abierto. La misma comprobación de participación se aplica a quien propone una partida.
- Las compras y los cupos de Plus requieren cantidades positivas. Los períodos de suscripción y los cupos deben terminar después de su inicio.
- Cada uso tiene un solo origen. PostgreSQL serializa los consumos de esa compra o cupo y calcula el saldo restando los usos registrados a la cantidad concedida. Si se agota la última unidad, el siguiente intento se rechaza. El fin de un Boost se calcula sumando 30 minutos a su activación.
- Cada Super Like exige un uso único de esa mejora que pertenezca al emisor. El consumo y el envío se confirman en la misma transacción. Si el envío falla, se revierte el consumo. Retirar un Super Like ya enviado no devuelve la unidad.
- Mantener la evidencia de reportes separada de los mensajes originales. Al borrar el último historial visible, eliminar también las imágenes del chat en Cloudinary y conservar solo la evidencia necesaria para reportes abiertos.

## 9. Decisiones pendientes

- Nombre final, identidad visual y dominio.
- Países de lanzamiento en Latinoamérica y requisitos de comprobación de edad en cada uno antes de abrir el registro público.
- Revisión por país de los plazos de conservación de evidencia y registros de acceso de moderadores.
- Catálogos de género, roles, posiciones, héroes, rangos y modos de juego.
- Estrategia inicial de chat: WebSockets en Vercel o polling temporal.
- Si hace falta Redis/pub-sub al desplegar y probar conexiones entre instancias.
- Precios y condiciones de Plus y de las compras puntuales.
- Política de retención de los demás datos.

## 10. Alcance de este documento

El primer bloque de desarrollo puede cubrir registro, perfiles y preferencias. Las migraciones deberán comprobar las restricciones y relaciones propuestas.
