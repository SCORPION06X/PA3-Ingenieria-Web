# PA3 – Plataforma académica con microservicios

Proyecto académico desarrollado con Node.js, Express y MySQL.

## Arquitectura

* `microservicio-estudiantes`: API REST para estudiantes (puerto 3001).
* `microservicio-cursos`: API REST para cursos (puerto 3002).
* Cada microservicio utiliza un esquema MySQL independiente.
* Las pruebas automatizadas se ejecutan con Jest y Supertest.

## Requisitos

* Node.js 20 o superior
* MySQL 8
* Git
* Postman (opcional, para probar manualmente)

## 1\. Crear las bases de datos

En MySQL Workbench o consola, ejecutar el contenido de `database/schema.sql`.

## 2\. Configurar cada microservicio

En cada carpeta:

```bash
npm install
```



## 3\. Ejecutar

Terminal 1:

```bash
cd microservicio-estudiantes
npm run dev
```

Terminal 2:

```bash
cd microservicio-cursos
npm run dev
```

Comprobar:

* http://localhost:3001/api/health
* http://localhost:3002/api/health

## 4\. Endpoints

### Estudiantes – http://localhost:3001/api/estudiantes

|Método|Ruta|Acción|
|-|-|-|
|POST|/|Registrar|
|GET|/|Listar|
|GET|/:id|Consultar|
|PUT|/:id|Actualizar|
|DELETE|/:id|Eliminar|

Campos: `codigo`, `nombres`, `apellidos`, `correo`, `carrera`.

### Cursos – http://localhost:3002/api/cursos

|Método|Ruta|Acción|
|-|-|-|
|POST|/|Registrar|
|GET|/|Listar|
|GET|/:id|Consultar|
|PUT|/:id|Actualizar|
|DELETE|/:id|Eliminar|

Campos: `codigo`, `nombre`, `creditos`, `docente`.

## 5\. Pruebas

En cada microservicio:

```bash
npm test
```

Las pruebas de rutas usan mocks de la capa de datos para verificar respuestas HTTP sin modificar la base real.

## 6\. Git y GitHub

Desde la carpeta raíz:

```bash
git init
git add .
git commit -m "chore: estructura inicial del proyecto PA3"
git branch -M main
git remote add origin URL\\\_DE\\\_TU\\\_REPOSITORIO
git push -u origin main
```



## Datos de ejemplo

Estudiante:

```json
{"codigo":"EST001","nombres":"Ana","apellidos":"Pérez López","correo":"ana@example.com","carrera":"Ingeniería de Sistemas"}
```

Curso:

```json
{"codigo":"CUR001","nombre":"Ingeniería Web","creditos":4,"docente":"María Torres"}
```

## Flujo de trabajo con Git y GitHub

El desarrollo del proyecto se organiza mediante ramas para mantener
separadas las funcionalidades y facilitar la revisión de los cambios.



\- main: contiene la versión estable del proyecto.

\- feature/documentacion-api: contiene las mejoras de documentación.

\- Los cambios se registran mediante commits.

\- Las modificaciones se integran a main mediante Pull Requests.





