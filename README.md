# 🚀 Sistema de Reconocimiento Facial 🚀

¡Bienvenido al Sistema de Reconocimiento Facial! Esta es una aplicación full-stack diseñada para la gestión y el reconocimiento de personas a través de análisis facial. La interfaz es moderna, intuitiva y reactiva, construida con las últimas tecnologías web, y el backend es un servidor potente y robusto escrito en Python.

## ✨ Características Principales

- **🎨 Interfaz Moderna y Atractiva**: Un frontend con un diseño profesional, con fondos animados y efectos de "glassmorphism" para una experiencia de usuario excepcional.
- **👤 Gestión de Personas**:
    - **Agregar**: Registra nuevas personas en el sistema con su DNI, nombre, apellido y una fotografía.
    - **Editar**: Actualiza la información de las personas ya registradas.
    - **Eliminar**: Da de baja a personas del sistema.
- **👁️ Reconocimiento Facial**:
    - **Desde Archivo**: Sube una fotografía para identificar a qué persona registrada corresponde.
    - **En Tiempo Real**: Utiliza la cámara web para capturar una imagen y realizar el reconocimiento al instante.
- **✔️ Verificación de Identidad**: Compara dos fotografías para determinar si pertenecen a la misma persona.
- **🖥️ Dashboard Intuitivo**: Una página principal que ofrece una vista general y acceso rápido a todas las funcionalidades.

## 🛠️ Tech Stack (Tecnologías Utilizadas)

| Área      | Tecnología | Propósito                                           |
|-----------|------------|-----------------------------------------------------|
| Frontend  | React      | Biblioteca principal para construir la interfaz.    |
|           | Vite       | Herramienta de desarrollo y empaquetado ultrarrápida.|
|           | TailwindCSS| Framework CSS para un diseño rápido y moderno.      |
|           | Lucide     | Biblioteca de iconos SVG, ligera y personalizable.  |
| Backend   | Python     | Lenguaje principal para el servidor.                |
|           | Flask      | Micro-framework para construir la API REST.         |
|           | TensorFlow | Biblioteca para el modelo de reconocimiento facial. |
|           | OpenCV     | Para el procesamiento de imágenes.                  |

---

## 📂 Estructura Detallada del Proyecto

A continuación se detalla la función de cada archivo y directorio importante dentro del proyecto.

```
app_facial/
├── backend/                # Contenedor del servidor y la lógica de negocio.
│   ├── data/               # Almacena datos persistentes (ej: base de datos, modelos entrenados).
│   ├── src/                # Código fuente del backend.
│   │   └── main.py         # Punto de entrada de la API Flask. Define las rutas y la lógica.
│   ├── temp/               # Directorio para archivos temporales.
│   ├── uploads/            # Guarda las imágenes subidas por los usuarios para procesarlas.
│   ├── venv/               # Entorno virtual de Python para aislar dependencias.
│   └── requirements.txt    # Lista de todas las dependencias de Python para el backend.
│
├── frontend/               # Contenedor de la aplicación de interfaz de usuario.
│   ├── public/             # Archivos estáticos que no se procesan por Vite.
│   │   └── vite.svg        # Icono de Vite (ejemplo).
│   ├── src/                # Código fuente del frontend.
│   │   ├── assets/         # Recursos como imágenes, logos, etc.
│   │   ├── components/     # Componentes de React reutilizables.
│   │   │   ├── Input.jsx               # Componente de input personalizado.
│   │   │   └── OrganicBackground.jsx   # ¡La magia! Genera el fondo animado y moderno.
│   │   ├── pages/          # Componentes que representan páginas completas de la aplicación.
│   │   │   ├── Dashboard.jsx         # Contenido de la página principal.
│   │   │   ├── DashboardLayout.jsx   # Estructura principal (layout) con la barra lateral y el área de contenido.
│   │   │   ├── Login.jsx             # Página de inicio de sesión (si se implementa).
│   │   │   ├── Personas.jsx          # Página para gestionar (CRUD) a las personas.
│   │   │   └── Reconocimiento.jsx    # Página para las funciones de reconocimiento y verificación.
│   │   ├── api.js                      # Centraliza las llamadas a la API del backend.
│   │   ├── App.jsx                     # Componente raíz que gestiona el enrutamiento de la aplicación.
│   │   ├── App.css                     # Estilos CSS específicos para App.jsx (actualmente vacío).
│   │   ├── index.css                   # Estilos CSS globales y configuración de Tailwind.
│   │   ├── main.jsx                    # Punto de entrada de la aplicación React. Renderiza el componente App.
│   │   ├── *.Dialog.jsx                # Componentes de diálogo para agregar, editar y eliminar personas.
│   │   └── ...                         # Otros componentes de UI.
│   ├── .gitignore          # Archivos y carpetas a ignorar por Git en el frontend.
│   ├── index.html          # Plantilla HTML principal donde se monta la aplicación de React.
│   ├── package.json        # Define los metadatos del proyecto y las dependencias de Node.js.
│   ├── tailwind.config.js  # Archivo de configuración para personalizar TailwindCSS.
│   └── vite.config.js      # Archivo de configuración para Vite.
│
├── .gitignore              # Archivos y carpetas a ignorar por Git en la raíz del proyecto.
└── README.md               # ¡Este archivo! La documentación que estás leyendo.
```

---

## 🚀 Puesta en Marcha (Instalación y Ejecución)

Sigue estos pasos para poner en funcionamiento el proyecto en tu máquina local.

### Requisitos Previos
- **Python 3.10**: Es crucial usar esta versión, ya que `tensorflow==2.10.0` no es compatible con versiones más recientes.
- **Node.js v18+**
- **npm v9+**

### 1. Configuración del Backend

1.  **Navega al directorio `backend`**:
    ```bash
    cd backend
    ```
2.  **Crea y activa un entorno virtual con Python 3.10**:
    ```bash
    # Reemplaza 'python3.10' con el nombre de tu ejecutable de Python 3.10 si es diferente
    python3.10 -m venv venv
    ```
    - En Windows: `venv\Scripts\activate`
    - En macOS/Linux: `source venv/bin/activate`

3.  **Instala las dependencias**:
    ```bash
    pip install -r requirements.txt
    ```

### 2. Configuración del Frontend

1.  **Abre una nueva terminal**.
2.  **Navega al directorio `frontend`**:
    ```bash
    cd frontend
    ```
3.  **Instala las dependencias de Node.js**:
    ```bash
    npm install
    ```

### 3. Ejecución de la Aplicación

Debes tener **dos terminales abiertas** simultáneamente.

-   **Terminal 1 (Backend)**:
    ```bash
    # Asegúrate de estar en el directorio 'backend' y con el entorno virtual activado
    cd src
    python main.py
    ```
    El servidor del backend se ejecutará en `http://localhost:5001`.

-   **Terminal 2 (Frontend)**:
    ```bash
    # Asegúrate de estar en el directorio 'frontend'
    npm run dev
    ```
    La interfaz de usuario estará disponible en `http://localhost:5173` (o el puerto que indique Vite).

## 📖 Uso de la Aplicación

Una vez que la aplicación esté en funcionamiento:

1.  **Dashboard**: La página de inicio te dará la bienvenida.
2.  **Personas**: Ve a esta sección para agregar a tus amigos, familiares o a quien desees. Necesitarás su DNI, nombre y una foto clara de su rostro.
3.  **Reconocimiento**: Sube una foto o usa tu webcam. La aplicación te dirá si el rostro pertenece a alguien que ya has registrado.
4.  **Verificación**: ¿Dudas si dos fotos son de la misma persona? Súbelas en esta sección y la IA te dará la respuesta.