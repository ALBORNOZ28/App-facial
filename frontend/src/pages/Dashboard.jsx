import React from 'react';
import { Container, Alert } from 'react-bootstrap';

const DashboardPage = () => {
  return (
    <Container className="mt-4">
      <Alert variant="success">
        <Alert.Heading>Dashboard</Alert.Heading>
        <p>
          ¡Bienvenido a tu dashboard! Aquí podrás gestionar las funcionalidades principales de la aplicación.
        </p>
      </Alert>
    </Container>
  );
};

export default DashboardPage;
