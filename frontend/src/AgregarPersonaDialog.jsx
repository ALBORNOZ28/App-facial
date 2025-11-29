import React, { useState } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';

function AgregarPersonaDialog({ show, onHide, onAdd }) {
  const [newPerson, setNewPerson] = useState({
    dni: '',
    nombre: '',
    apellido: '',
    foto: null,
  });
  const [fileName, setFileName] = useState('');

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'foto') {
      setNewPerson({ ...newPerson, foto: files[0] });
      setFileName(files[0] ? files[0].name : '');
    } else {
      setNewPerson({ ...newPerson, [name]: value });
    }
  };

  const handleAdd = () => {
    const formData = new FormData();
    formData.append('dni', newPerson.dni);
    formData.append('nombre', newPerson.nombre);
    formData.append('apellido', newPerson.apellido);
    formData.append('foto', newPerson.foto);
    onAdd(formData);
    onHide();
    setNewPerson({ dni: '', nombre: '', apellido: '', foto: null });
    setFileName('');
  };

  const handleClose = () => {
    onHide();
    setNewPerson({ dni: '', nombre: '', apellido: '', foto: null });
    setFileName('');
  };

  return (
    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>Agregar Nueva Persona</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <p>Por favor, ingrese los datos de la nueva persona.</p>
        <Form>
          <Form.Group className="mb-3">
            <Form.Label>DNI</Form.Label>
            <Form.Control
              type="text"
              name="dni"
              autoFocus
              onChange={handleChange}
              value={newPerson.dni}
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Nombre</Form.Label>
            <Form.Control
              type="text"
              name="nombre"
              onChange={handleChange}
              value={newPerson.nombre}
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Apellido</Form.Label>
            <Form.Control
              type="text"
              name="apellido"
              onChange={handleChange}
              value={newPerson.apellido}
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Foto</Form.Label>
            <Form.Control 
              type="file" 
              name="foto" 
              onChange={handleChange} 
              accept="image/*" 
            />
            {fileName && <Form.Text className="text-muted">Archivo seleccionado: {fileName}</Form.Text>}
          </Form.Group>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Cancelar
        </Button>
        <Button variant="primary" onClick={handleAdd}>
          Agregar
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default AgregarPersonaDialog;
