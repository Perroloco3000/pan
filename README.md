# Sistema de Gestión de Panadería

Este proyecto contiene el código fuente para el sistema de panadería.

## Prerrequisitos

*   [Docker Desktop](https://www.docker.com/products/docker-desktop/)
*   [Node.js](https://nodejs.org/) (v16+)
*   [Python](https://www.python.org/) (v3.10+)

## Instrucciones de Instalación

### Backend y Base de Datos (Docker)

1.  Asegúrese de tener Docker Desktop corriendo.
2.  Abra una terminal en la raíz del proyecto.
3.  Ejecute el siguiente comando para levantar el backend y la base de datos:

    ```bash
    docker-compose up --build
    ```

    El backend estará disponible en `http://localhost:8000`.
    La documentación de la API (Swagger) estará en `http://localhost:8000/docs`.

### Frontend

1.  Abra una nueva terminal y navegue a la carpeta frontend:
    ```bash
    cd frontend
    ```
2.  Instale las dependencias (necesitará Node.js instalado):
    ```bash
    npm install
    ```
3.  Inicie el servidor de desarrollo:
    ```bash
    npm run dev
    ```
    El frontend debería estar accesible en `http://localhost:5173`.

## Estructura del Proyecto

*   `backend/`: Código fuente de la API (FastAPI)
*   `frontend/`: Código fuente de la interfaz web (React + Vite)
*   `docker-compose.yml`: Orquestación de contenedores
