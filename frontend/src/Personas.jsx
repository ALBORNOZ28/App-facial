import React, { useState, useEffect } from 'react';
import { Table, Button, Spinner, Image, Container } from 'react-bootstrap';
import { getApiUrl } from './api';
import AgregarPersonaDialog from './AgregarPersonaDialog';
import EliminarPersonaDialog from './EliminarPersonaDialog';
import EditarPersonaDialog from './EditarPersonaDialog';
import EmptyState from './EmptyState';

function Personas() {
  const [people, setPeople] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openAddDialog, setOpenAddDialog] = useState(false);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [openEditDialog, setOpenEditDialog] = useState(false);
  const [personToDelete, setPersonToDelete] = useState(null);
  const [personToEdit, setPersonToEdit] = useState(null);

  const fetchPeople = () => {
    setLoading(true);
    fetch(getApiUrl('people'))
      .then((res) => res.json())
      .then((data) => {
        setPeople(data);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchPeople();
  }, []);

  const handleOpenAddDialog = () => {
    setOpenAddDialog(true);
  };

  const handleCloseAddDialog = () => {
    setOpenAddDialog(false);
  };

  const handleAddPerson = (formData) => {
    fetch(getApiUrl('people'), {
      method: 'POST',
      body: formData,
    })
      .then((res) => res.json())
      .then(() => {
        fetchPeople();
        handleCloseAddDialog();
      });
  };

  const handleOpenDeleteDialog = (person) => {
    setPersonToDelete(person);
    setOpenDeleteDialog(true);
  };

  const handleCloseDeleteDialog = () => {
    setOpenDeleteDialog(false);
    setPersonToDelete(null);
  };

  const handleDeletePerson = () => {
    fetch(getApiUrl(`people/${personToDelete.dni}`), {
      method: 'DELETE',
    })
      .then(() => {
        fetchPeople();
        handleCloseDeleteDialog();
      });
  };

  const handleOpenEditDialog = (person) => {
    setPersonToEdit(person);
    setOpenEditDialog(true);
  };

  const handleCloseEditDialog = () => {
    setOpenEditDialog(false);
    setPersonToEdit(null);
  };

  const handleEditPerson = (formData) => {
    fetch(getApiUrl(`people/${personToEdit.dni}`), {
      method: 'PUT',
      body: formData,
    })
      .then((res) => res.json())
      .then(() => {
        fetchPeople();
        handleCloseEditDialog();
      });
  };

  return (
    <Container>
      <h1 className="text-3xl font-bold text-dark-green mb-4">Lista de Personas</h1>
      <Button variant="primary" className="mb-4" onClick={handleOpenAddDialog}>
        Agregar Persona
      </Button>
      {loading ? (
        <div className="d-flex justify-content-center mt-4">
          <Spinner animation="border" />
        </div>
      ) : people.length > 0 ? (
        <div className="bg-white/60 backdrop-blur-sm rounded-2xl shadow-md border border-white/30 overflow-hidden">
          <Table hover responsive>
            <thead className="border-b border-dark-green/20">
              <tr>
                <th className="p-4 text-dark-green font-bold">Foto</th>
                <th className="p-4 text-dark-green font-bold">DNI</th>
                <th className="p-4 text-dark-green font-bold">Nombre</th>
                <th className="p-4 text-dark-green font-bold">Apellido</th>
                <th className="p-4 text-dark-green font-bold">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {people.map((person) => (
                <tr key={person.dni} className="border-b border-dark-green/10 last:border-none">
                  <td className="p-4">
                    <Image src={getApiUrl(`people/${person.dni}/foto`)} roundedCircle width="40" height="40" />
                  </td>
                  <td className="p-4 text-forest-green font-semibold">{person.dni}</td>
                  <td className="p-4 text-forest-green font-semibold">{person.nombre}</td>
                  <td className="p-4 text-forest-green font-semibold">{person.apellido}</td>
                  <td className="p-4">
                    <Button variant="outline-primary" size="sm" className="me-2" onClick={() => handleOpenEditDialog(person)}>
                      Editar
                    </Button>
                    <Button variant="outline-danger" size="sm" onClick={() => handleOpenDeleteDialog(person)}>
                      Eliminar
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      ) : (
        <EmptyState onAdd={handleOpenAddDialog} />
      )}
      <AgregarPersonaDialog
        show={openAddDialog}
        onHide={handleCloseAddDialog}
        onAdd={handleAddPerson}
      />
      <EliminarPersonaDialog
        show={openDeleteDialog}
        onHide={handleCloseDeleteDialog}
        onConfirm={handleDeletePerson}
        person={personToDelete}
      />
      <EditarPersonaDialog
        show={openEditDialog}
        onHide={handleCloseEditDialog}
        onEdit={handleEditPerson}
        person={personToEdit}
      />
    </Container>
  );
}

export default Personas;
