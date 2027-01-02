# ADR-001 — Monolito Next.js con arquitectura por capas

**Estado** — Aceptada para el MVP de [MOBA Dates](../../README.md).

## Contexto

Queremos implementar funcionalidades sencillas con pocos archivos y poder cambiar de proveedor de base de datos, autenticación, imágenes o pagos conservando las reglas de negocio.

## Decisión

Mantendremos un repositorio y una aplicación Next.js. Agruparemos el código por responsabilidad. Crearemos los archivos cuando una funcionalidad los necesite.

```text
src/
├── app/            # Páginas, Route Handlers y Server Actions
├── dtos/           # Contratos de entrada y salida y validación con Zod
├── services/       # Reglas de negocio y autorización
├── repositories/   # Consultas y escrituras
├── providers/      # Adaptadores de servicios externos
├── database/
│   ├── client.ts
│   ├── unit-of-work.ts
│   └── schemas/
├── components/
├── hooks/
├── lib/
├── types/
└── config/
```

Los puntos de entrada de Next.js validan las solicitudes y delegan en los servicios. Los servicios reciben sus dependencias por inyección manual mediante contratos propios. Podemos declarar una interfaz junto a su implementación e importarla con `import type`.

Los repositorios y `database/` encapsulan el ORM, el controlador y las consultas. Los adaptadores en `providers/` traducen los datos de los SDK externos a tipos propios. Los servicios permanecen independientes de Next.js, del ORM y de esos SDK.

## Ejemplo de registro

1. El Route Handler obtiene la identidad de la sesión mediante el adaptador de autenticación. Valida el nombre recibido con el esquema del DTO.
2. El servicio abre una unidad de trabajo (Unit of Work) y comprueba si la identidad ya está vinculada. Una restricción única sobre el proveedor y su identificador protege también ante solicitudes simultáneas.
3. Los repositorios guardan el usuario con un ID interno, el vínculo con la identidad externa y el perfil inicial en la misma transacción. Si falla una escritura, se revierten las tres.
4. Tras confirmar la transacción, el controlador devuelve el DTO de respuesta.

Una consulta simple puede usar directamente un repositorio desde el servicio. La transacción solo cubre la base de datos local. No revierte acciones realizadas en Clerk, Cloudinary o Polar.

## Alternativas y consecuencias

- **Carpetas por funcionalidad.** Facilitan encontrar todo el código de una función. Elegimos carpetas por capa para mantener una estructura uniforme y plana. Modificar una función puede requerir recorrer varias carpetas.
- **Arquitectura hexagonal completa.** Separar cada puerto, adaptador y modelo en archivos propios añadía trabajo al registro básico. Conservamos contratos en los límites donde esperamos cambios y añadiremos mapeadores cuando los modelos difieran.

## Cómo verificar la portabilidad

Al migrar de Neon a otro PostgreSQL, revisar la conexión, el controlador, las extensiones y las migraciones. Cambiar de motor puede requerir adaptar esquemas, consultas y garantías transaccionales. En ambos casos hay que trasladar y verificar los datos.

Ejecutar las mismas pruebas de contrato sobre los repositorios nuevos y comprobar con la base real que un fallo al crear el perfil revierte el registro. Las pruebas unitarias de los servicios deben poder ejecutarse sin credenciales de proveedores.
