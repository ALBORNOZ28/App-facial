import React from 'react';
import { Container, Form, Button, Row, Col, Card } from 'react-bootstrap';
import OrganicBackground from '../components/OrganicBackground'; // Asumiendo que tienes este componente

const LoginPage = () => {
  return (
    <>
      <OrganicBackground />
      <Container className="d-flex align-items-center justify-content-center" style={{ minHeight: '100vh' }}>
        <Row className="justify-content-md-center w-100">
          <Col md={6} lg={5} xl={4}>
            <Card className="shadow-lg border-0 rounded-lg">
              <Card.Body className="p-5">
                <h2 className="fw-bold mb-4 text-center">Iniciar Sesión</h2>
                <Form>
                  <Form.Group className="mb-3" controlId="formBasicEmail">
                    <Form.Label>Correo Electrónico</Form.Label>
                    <Form.Control type="email" placeholder="tu@email.com" required />
                  </Form.Group>

                  <Form.Group className="mb-4" controlId="formBasicPassword">
                    <Form.Label>Contraseña</Form.Label>
                    <Form.Control type="password" placeholder="Contraseña" required />
                  </Form.Group>

                  <div className="d-grid">
                    <Button variant="primary" type="submit" size="lg">
                      Ingresar
                    </Button>
                  </div>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default LoginPage;