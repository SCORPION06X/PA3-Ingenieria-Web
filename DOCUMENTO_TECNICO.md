# DOCUMENTO TÉCNICO – PA3

## Plataforma web para la gestión académica de estudiantes y cursos

**Curso:** Ingeniería Web  
**Producto académico:** PA3 – Proyecto (Parte I)  
**Integrantes:** \[Completar nombres de los tres integrantes]  
**Docente:** \[Completar]  
**Fecha:** \[Completar]

## 1\. Introducción

El proyecto propone una solución backend para gestionar información académica de estudiantes y cursos de la Universidad Tecnológica XYZ. Se adopta una arquitectura basada en microservicios para separar responsabilidades y facilitar el mantenimiento y despliegue independiente.

## 2\. Objetivos

### Objetivo general

Diseñar e implementar servicios backend RESTful para administrar estudiantes y cursos mediante Node.js, Express y MySQL.

### Objetivos específicos

* Implementar operaciones CRUD para estudiantes.
* Implementar operaciones CRUD para cursos.
* Persistir la información en MySQL.
* Aplicar separación por capas y manejo uniforme de errores.
* Verificar endpoints mediante pruebas automatizadas.
* Gestionar el código fuente con Git y GitHub.

## 3\. Arquitectura

La solución contiene dos servicios independientes:

* Microservicio de estudiantes: puerto 3001 y base `estudiantes\_db`.
* Microservicio de cursos: puerto 3002 y base `cursos\_db`.

Cada servicio organiza el código en configuración, modelos, controladores, rutas y servidor. La separación de bases de datos evita que un servicio dependa directamente de las tablas internas del otro. El API Gateway es opcional según el enunciado y no forma parte de esta primera implementación.

## 4\. Modelo de datos

### Tabla estudiantes

|Campo|Tipo|Restricción|
|-|-|-|
|id|INT UNSIGNED|PK, autoincremental|
|codigo|VARCHAR(20)|único, obligatorio|
|nombres|VARCHAR(100)|obligatorio|
|apellidos|VARCHAR(100)|obligatorio|
|correo|VARCHAR(150)|único, obligatorio|
|carrera|VARCHAR(120)|obligatorio|

### Tabla cursos

|Campo|Tipo|Restricción|
|-|-|-|
|id|INT UNSIGNED|PK, autoincremental|
|codigo|VARCHAR(20)|único, obligatorio|
|nombre|VARCHAR(120)|obligatorio|
|creditos|TINYINT UNSIGNED|obligatorio|
|docente|VARCHAR(120)|obligatorio|

## 5\. APIs REST

### Estudiantes

Base URL: `http://localhost:3001/api/estudiantes`

|Método|Endpoint|Descripción|
|-|-|-|
|GET|/|Listar estudiantes|
|GET|/:id|Consultar estudiante|
|POST|/|Registrar estudiante|
|PUT|/:id|Actualizar estudiante|
|DELETE|/:id|Eliminar estudiante|

### Cursos

Base URL: `http://localhost:3002/api/cursos`

|Método|Endpoint|Descripción|
|-|-|-|
|GET|/|Listar cursos|
|GET|/:id|Consultar curso|
|POST|/|Registrar curso|
|PUT|/:id|Actualizar curso|
|DELETE|/:id|Eliminar curso|

Las respuestas utilizan códigos HTTP: 200 para operaciones correctas, 201 para creación, 400 para datos incompletos, 404 para registros o rutas inexistentes, 409 para duplicados y 500 para errores internos.

## 6\. Seguridad y buenas prácticas

* Variables de entorno para credenciales y puertos.
* `.gitignore` para excluir `.env`, dependencias y cobertura.
* Consultas parametrizadas para reducir el riesgo de inyección SQL.
* Helmet y CORS como middleware.
* Validación de campos obligatorios.
* Separación entre rutas, controladores y modelos.

## 7\. Estrategia de pruebas

Se utiliza Jest como ejecutor y Supertest para realizar solicitudes HTTP a la aplicación. Las pruebas incluidas verifican el listado, la respuesta 404 de una consulta inexistente y la validación de campos obligatorios. Los modelos se simulan para que las pruebas de API no alteren la base de datos real. Para la entrega final se deben ejecutar las pruebas y adjuntar los resultados obtenidos.

## 8\. Control de versiones

El proyecto se administra con Git. Se recomienda trabajar con una rama `main` estable y ramas de trabajo por integrante. Los cambios se integran mediante Pull Requests revisados por otro integrante. Se deben adjuntar evidencias reales del repositorio, commits y Pull Requests.

## 9\. Instalación y ejecución

1. Instalar Node.js y MySQL.
2. Ejecutar `database/schema.sql`.
3. Instalar dependencias en cada microservicio con `npm install`.
4. Copiar `.env.example` a `.env` y configurar credenciales.
5. Iniciar cada servicio con `npm run dev`.
6. Ejecutar pruebas con `npm test`.



## 10\. Conclusiones

La arquitectura propuesta divide la gestión académica en dos servicios especializados, cada uno con API REST y persistencia independiente. La organización por capas facilita el mantenimiento y las pruebas automatizadas permiten verificar respuestas esenciales de los endpoints. La evidencia final debe completarse con capturas de ejecución, resultados de pruebas y enlaces al repositorio GitHub del equipo.
## Microservicio de Cursos

### Descripción
Este microservicio permite administrar la información de los cursos académicos de la Universidad Tecnológica XYZ mediante una API REST independiente.

### Tecnologías
- Node.js
- Express
- MySQL
- Jest
- Supertest

### Base de datos
Nombre: cursos_db

Tabla: cursos

Campos:
- id: identificador único.
- codigo: código del curso.
- nombre: nombre del curso.
- creditos: cantidad de créditos académicos.
- docente: nombre del docente responsable.

### Endpoints REST

| Método | Endpoint | Descripción |
|---|---|---|
| GET | /api/cursos | Listar cursos |
| GET | /api/cursos/:id | Consultar curso |
| POST | /api/cursos | Registrar curso |
| PUT | /api/cursos/:id | Actualizar curso |
| DELETE | /api/cursos/:id | Eliminar curso |

### Puerto
3002

### Pruebas
Se utiliza Jest y Supertest para verificar las operaciones de la API mediante pruebas automatizadas.
## Estrategia y resultados de pruebas automatizadas

### Herramientas utilizadas
- Jest: framework para ejecutar pruebas automatizadas.
- Supertest: herramienta para realizar solicitudes HTTP y verificar las respuestas de la API.

### Resultados del microservicio de estudiantes
Archivo: tests/api.test.js

- GET lista los registros: PASS.
- GET por ID devuelve 404 si no existe: PASS.
- POST valida campos obligatorios: PASS.

Resultado: 3 pruebas aprobadas.

### Resultados del microservicio de cursos
Archivo: tests/api.test.js

- GET lista los registros: PASS.
- GET por ID devuelve 404 si no existe: PASS.
- POST valida campos obligatorios: PASS.

Resultado: 3 pruebas aprobadas.

### Resumen general
- Microservicios evaluados: 2.
- Pruebas ejecutadas: 6.
- Pruebas aprobadas: 6.
- Pruebas fallidas: 0.

Las pruebas verifican el comportamiento de las rutas y validaciones de las API. Se utilizan simulaciones de la capa de modelos, por lo que no representan pruebas de integración directa con MySQL.
