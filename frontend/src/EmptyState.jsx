import React from 'react';
import { Card, Button } from 'react-bootstrap';

const EmptyState = ({ onAdd }) => {
  return (
    <Card className="text-center p-4 border-2 border-dashed">
      <Card.Body>
        <Card.Title as="h5">No hay personas registradas</Card.Title>
        <Card.Text className="text-muted mb-3">
          Comienza agregando la primera persona a tu sistema.
        </Card.Text>
        <Button variant="primary" onClick={onAdd}>
          Agregar Persona
        </Button>
      </Card.Body>
    </Card>
  );
};

export default EmptyState;
