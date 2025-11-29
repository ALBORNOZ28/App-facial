import React, { useState, useEffect } from 'react';
import { Modal, Button, Form, Image } from 'react-bootstrap';
import { getApiUrl } from './api';

function EditarPersonaDialog({ show, onHide, onEdit, person }) {
  const [editedPerson, setEditedPerson] = useState(person);
  const [newFoto, setNewFoto] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');

  useEffect(() => {
    setEditedPerson(person);
    setNewFoto(null);
    if (person) {
      setPreviewUrl(getApiUrl(`people/${person.dni}/foto?t=${new Date().getTime()}`));
    }
  }, [person]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'foto') {
      const file = files[0];
      setNewFoto(file);
      if (file) {
        setPreviewUrl(URL.createObjectURL(file));
      }
    } else {
      setEditedPerson({ ...editedPerson, [name]: value });
    }
  };

  const handleEdit = () => {
    const formData = new FormData();
    if (editedPerson) {
      formData.append('dni', editedPerson.dni);
      formData.append('nombre', editedPerson.nombre);
      formData.append('apellido', editedPerson.apellido);
    }
    if (newFoto) {
      formData.append('foto', newFoto);
    }
    onEdit(formData);
    onHide();
  };

  return (
    <Modal show={show} onHide={onHide}>
      <Modal.Header closeButton>
        <Modal.Title>Editar Persona</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <p>Por favor, edite los datos de la persona.</p>
        <div className="d-flex align-items-center mb-3">
          <Image
            src={previewUrl}
            roundedCircle
            width="60"
            height="60"
            className="me-3"
          />
        </div>
        <Form>
          <Form.Group className="mb-3">
            <Form.Label>DNI</Form.Label>
            <Form.Control
              type="text"
              name="dni"
              value={editedPerson?.dni || ''}
              disabled
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Nombre</Form.Label>
            <Form.Control
              type="text"
              name="nombre"
              value={editedPerson?.nombre || ''}
              onChange={handleChange}
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Apellido</Form.Label>
            <Form.Control
              type="text"
              name="apellido"
              value={editedPerson?.apellido || ''}
              onChange={handleChange}
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Cambiar Foto</Form.Label>
            <Form.Control 
              type="file" 
              name="foto" 
              onChange={handleChange} 
              accept="image/*" 
            />
          </Form.Group>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>
          Cancelar
        </Button>
        <Button variant="primary" onClick={handleEdit}>
          Guardar Cambios
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default EditarPersonaDialog;
