import React, { useState } from 'react';
import { Button, Image, Spinner, Alert, Card, Container, Row, Col, Form } from 'react-bootstrap';
import { getApiUrl } from './api';

const Verificacion = () => {
  const [image1, setImage1] = useState(null);
  const [image2, setImage2] = useState(null);
  const [preview1, setPreview1] = useState('');
  const [preview2, setPreview2] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleImageChange = (e, setImage, setPreview) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
      setResult(null);
      setError(null);
    }
  };

  const handleVerify = () => {
    if (!image1 || !image2) {
      setError('Por favor, seleccione dos imágenes.');
      return;
    }

    setLoading(true);
    setError(null);
    const formData = new FormData();
    formData.append('foto1', image1);
    formData.append('foto2', image2);

    fetch(getApiUrl('verify'), {
      method: 'POST',
      body: formData,
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.error) {
          setError(data.error);
          setResult(null);
        } else {
          setResult(data);
        }
        setLoading(false);
      })
      .catch(() => {
        setError('Ocurrió un error al procesar las imágenes.');
        setLoading(false);
      });
  };

  return (
    <Container>
      <h1 className="text-3xl font-bold text-dark-green mb-4">Verificación de Identidad</h1>
      <Row>
        <Col md={6} className="mb-3">
          <Card className="text-center">
            <Card.Body>
              <Form.Group>
                <Form.Label htmlFor="upload-1" className="btn btn-primary">Seleccionar Imagen 1</Form.Label>
                <Form.Control id="upload-1" type="file" className="d-none" onChange={(e) => handleImageChange(e, setImage1, setPreview1)} accept="image/*" />
              </Form.Group>
              {preview1 && <Image src={preview1} thumbnail fluid className="mt-3" style={{ maxHeight: '300px' }} />}
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} className="mb-3">
          <Card className="text-center">
            <Card.Body>
              <Form.Group>
                <Form.Label htmlFor="upload-2" className="btn btn-primary">Seleccionar Imagen 2</Form.Label>
                <Form.Control id="upload-2" type="file" className="d-none" onChange={(e) => handleImageChange(e, setImage2, setPreview2)} accept="image/*" />
              </Form.Group>
              {preview2 && <Image src={preview2} thumbnail fluid className="mt-3" style={{ maxHeight: '300px' }} />}
            </Card.Body>
          </Card>
        </Col>
      </Row>
      <div className="text-center mt-3">
        <Button
          variant="success"
          onClick={handleVerify}
          disabled={loading || !image1 || !image2}
        >
          {loading ? <Spinner as="span" animation="border" size="sm" role="status" aria-hidden="true" /> : 'Verificar'}
        </Button>
        {error && <Alert variant="danger" className="mt-3">{error}</Alert>}
        {result && (
          <Alert variant={result.verified ? 'success' : 'warning'} className="mt-3">
            {result.verified ? 'Las imágenes SON de la misma persona.' : 'Las imágenes NO son de la misma persona.'}
          </Alert>
        )}
      </div>
    </Container>
  );
};

export default Verificacion;
