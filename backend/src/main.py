from flask import Flask, jsonify, request, send_from_directory
from flask_cors import CORS
import json
import os
from werkzeug.utils import secure_filename
from deepface import DeepFace
import numpy as np

app = Flask(__name__)
CORS(app, resources={r"/api/*": {"origins": "http://localhost:5173"}})

# --- START OF CHANGES ---

# Obtener la ruta absoluta al directorio del script actual
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# Definir rutas para datos y subidas dentro de la carpeta 'backend'
DATA_DIR = os.path.join(BASE_DIR, '..', 'data')
UPLOAD_FOLDER = os.path.join(BASE_DIR, '..', 'uploads')
TEMP_FOLDER = os.path.join(BASE_DIR, '..', 'temp')
DB_PATH = os.path.join(DATA_DIR, 'db.json')

app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
app.config['TEMP_FOLDER'] = TEMP_FOLDER

# Crear directorios si no existen para asegurar que las rutas son válidas
os.makedirs(DATA_DIR, exist_ok=True)
os.makedirs(UPLOAD_FOLDER, exist_ok=True)
os.makedirs(TEMP_FOLDER, exist_ok=True)


def read_db():
    """
    Lee los datos del archivo JSON. 
    Si el archivo no existe, lo crea con una lista vacía.
    """
    if not os.path.exists(DB_PATH):
        with open(DB_PATH, 'w', encoding='utf-8') as f:
            json.dump([], f)
        return []
    
    # Prevenir error si el archivo está vacío
    if os.path.getsize(DB_PATH) == 0:
        return []

    with open(DB_PATH, 'r', encoding='utf-8') as f:
        try:
            return json.load(f)
        except json.JSONDecodeError:
            return []

# --- END OF CHANGES ---

def write_db(data):
    """Escribe los datos en el archivo JSON."""
    with open(DB_PATH, 'w', encoding='utf-8') as f:
        json.dump(data, f, indent=4)

@app.route('/api/people', methods=['GET', 'POST'])
def handle_people():
    if request.method == 'GET':
        people = read_db()
        return jsonify(people)
    
    if request.method == 'POST':
        if 'foto' not in request.files:
            return jsonify({'error': 'No se encontró el archivo de la foto.'}), 400
        
        file = request.files['foto']
        
        if file.filename == '':
            return jsonify({'error': 'No se seleccionó ningún archivo.'}), 400
            
        if file:
            dni = request.form.get('dni')
            nombre = request.form.get('nombre')
            apellido = request.form.get('apellido')
            
            if not all([dni, nombre, apellido]):
                return jsonify({'error': 'Datos incompletos. Se requiere DNI, nombre y apellido.'}), 400

            people = read_db()
            
            if any(p['dni'] == dni for p in people):
                return jsonify({'error': 'Ya existe una persona con ese DNI.'}), 409
            
            # Guardar la foto con el DNI como nombre de archivo
            filename = f"{dni}.jpg"
            file.save(os.path.join(app.config['UPLOAD_FOLDER'], filename))
            
            new_person = {
                'dni': dni,
                'nombre': nombre,
                'apellido': apellido,
                'foto': filename
            }
            
            people.append(new_person)
            write_db(people)

            # Eliminar el archivo de representaciones para forzar la regeneración
            representations_path = os.path.join(app.config['UPLOAD_FOLDER'], 'representations_vgg_face.pkl')
            if os.path.exists(representations_path):
                os.remove(representations_path)

            return jsonify(new_person), 201

@app.route('/api/people/<string:dni>', methods=['PUT', 'DELETE'])
def handle_person(dni):
    """Maneja la actualización y eliminación de una persona específica."""
    people = read_db()
    person_index = next((i for i, p in enumerate(people) if p['dni'] == dni), None)

    if person_index is None:
        return jsonify({'error': 'Persona no encontrada.'}), 404

    if request.method == 'PUT':
        nombre = request.form.get('nombre')
        apellido = request.form.get('apellido')
        
        if 'foto' in request.files:
            file = request.files['foto']
            if file.filename != '':
                # Construir el nombre de archivo y la ruta
                filename = f"{dni}.jpg"
                foto_path = os.path.join(app.config['UPLOAD_FOLDER'], filename)

                # Si ya existe una foto, se reemplaza. Si no, se crea.
                file.save(foto_path)
                people[person_index]['foto'] = filename

        if nombre:
            people[person_index]['nombre'] = nombre
        if apellido:
            people[person_index]['apellido'] = apellido
            
        write_db(people)
        return jsonify(people[person_index])

    if request.method == 'DELETE':
        deleted_person = people.pop(person_index)
        # Eliminar la foto asociada
        foto_path = os.path.join(app.config['UPLOAD_FOLDER'], deleted_person.get('foto', ''))
        if deleted_person.get('foto') and os.path.exists(foto_path):
            os.remove(foto_path)
        write_db(people)
        return jsonify(deleted_person)

@app.route('/api/people/<string:dni>/foto')
def get_person_photo(dni):
    """Sirve la foto de una persona."""
    people = read_db()
    person = next((p for p in people if p['dni'] == dni), None)
    if person and person.get('foto'):
        return send_from_directory(app.config['UPLOAD_FOLDER'], person['foto'])
    return jsonify({'error': 'Foto no encontrada.'}), 404

@app.route('/api/recognize', methods=['POST'])
def recognize_person():
    """Reconoce a una persona a partir de una foto."""
    if 'foto' not in request.files:
        return jsonify({'error': 'No se encontró el archivo de la foto.'}), 400

    file = request.files['foto']

    if file.filename == '':
        return jsonify({'error': 'No se seleccionó ningún archivo.'}), 400

    temp_path = None
    if file:
        try:
            # Guardar temporalmente la imagen subida
            temp_filename = "temp_recognize.jpg"
            temp_path = os.path.join(app.config['TEMP_FOLDER'], temp_filename)
            file.save(temp_path)

            # Buscar la persona en la base de datos de imágenes
            # El modelo VGG-Face es bueno para empezar
            dfs = DeepFace.find(
                img_path=temp_path, 
                db_path=app.config['UPLOAD_FOLDER'], 
                model_name='VGG-Face', 
                enforce_detection=False
            )
            
            # dfs es una lista de dataframes. Tomamos el primero.
            if not isinstance(dfs, list) or len(dfs) == 0 or dfs[0].empty:
                return jsonify({'error': 'No se reconoció a ninguna persona.'}), 404

            # Obtener el DNI de la persona reconocida
            recognized_path = dfs[0].iloc[0]['identity']
            dni = os.path.splitext(os.path.basename(recognized_path))[0]
            
            # Buscar los datos de la persona en la base de datos
            people = read_db()
            person = next((p for p in people if p['dni'] == dni), None)

            if person:
                # Añadir la distancia para información del cliente
                person['distance'] = dfs[0].iloc[0]['distance']
                return jsonify(person)
            else:
                return jsonify({'error': 'Persona reconocida pero no encontrada en la base de datos.'}), 404

        except Exception as e:
            if "Face could not be detected" in str(e):
                return jsonify({'error': 'No se detectó ninguna cara en la imagen.'}), 400
            return jsonify({'error': f'Ocurrió un error inesperado: {str(e)}'}), 500
        finally:
            if temp_path and os.path.exists(temp_path):
                os.remove(temp_path)

@app.route('/api/verify', methods=['POST'])
def verify_person():
    """Verifica si dos fotos pertenecen a la misma persona."""
    if 'foto1' not in request.files or 'foto2' not in request.files:
        return jsonify({'error': 'Se requieren dos archivos de fotos.'}), 400

    file1 = request.files['foto1']
    file2 = request.files['foto2']

    if file1.filename == '' or file2.filename == '':
        return jsonify({'error': 'No se seleccionaron los dos archivos.'}), 400

    temp_path1, temp_path2 = None, None
    if file1 and file2:
        try:
            temp_path1 = os.path.join(app.config['TEMP_FOLDER'], 'temp_verify1.jpg')
            file1.save(temp_path1)
            
            temp_path2 = os.path.join(app.config['TEMP_FOLDER'], 'temp_verify2.jpg')
            file2.save(temp_path2)

            result = DeepFace.verify(
                img1_path=temp_path1, 
                img2_path=temp_path2, 
                model_name='VGG-Face',
                enforce_detection=False
            )
            
            # El resultado es un diccionario, lo devolvemos directamente
            return jsonify({
                'verified': bool(result['verified']),
                'distance': result['distance'],
                'threshold': result['threshold'],
                'model': result['model']
            })

        except Exception as e:
            if "Face could not be detected" in str(e):
                return jsonify({'error': 'No se detectó cara en al menos una de las imágenes.'}), 400
            return jsonify({'error': f'Ocurrió un error inesperado: {str(e)}'}), 500
        finally:
            if temp_path1 and os.path.exists(temp_path1):
                os.remove(temp_path1)
            if temp_path2 and os.path.exists(temp_path2):
                os.remove(temp_path2)

if __name__ == '__main__':
    app.run(debug=True, port=5001)
