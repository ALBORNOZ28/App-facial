import React, { useState } from 'react';
import { Button, Image, Spinner, Alert, Card, Container, Row, Col } from 'react-bootstrap';
import { getApiUrl } from './api';
import WebcamCapture from './WebcamCapture';

const ReconocimientoFacial = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [recognizedPerson, setRecognizedPerson] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showWebcam, setShowWebcam] = useState(false);
  const [previewUrl, setPreviewUrl] = useState('');

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(file);
      setPreviewUrl(URL.createObjectURL(file));
      setRecognizedPerson(null);
      setError(null);
    }
  };

  const handleCapture = (blob) => {
    setSelectedImage(blob);
    setPreviewUrl(URL.createObjectURL(blob));
    setRecognizedPerson(null);
    setError(null);
    setShowWebcam(false);
  };

  const handleRecognize = () => {
    if (!selectedImage) {
      setError('Por favor, seleccione una imagen o capture una foto.');
      return;
    }

    setLoading(true);
    setError(null);
    const formData = new FormData();
    formData.append('foto', selectedImage);

    fetch(getApiUrl('recognize'), {
      method: 'POST',
      body: formData,
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.error) {
          setError(data.error);
          setRecognizedPerson(null);
        } else {
          setRecognizedPerson(data);
        }
        setLoading(false);
      })
      .catch(() => {
        setError('Ocurrió un error al procesar la imagen.');
        setLoading(false);
      });
  };

  return (
    <Container>
      <h1 className="text-3xl font-bold text-dark-green mb-4">Reconocimiento Facial</h1>
      <Row className="justify-content-center">
        <Col md={8} lg={6}>
          <Card className="bg-white/60 backdrop-blur-sm rounded-2xl shadow-md border border-white/30 p-4">
            <Card.Body className="text-center">
              <div className="mb-3">
                <Button as="label" htmlFor="upload-button" variant="primary" className="me-2">
                  Seleccionar Imagen
                </Button>
                <input id="upload-button" type="file" className="d-none" onChange={handleImageChange} accept="image/*" />
                <Button variant="secondary" onClick={() => setShowWebcam(!showWebcam)}>
                  {showWebcam ? 'Cerrar Cámara' : 'Abrir Cámara'}
                </Button>
              </div>

              {showWebcam && <WebcamCapture onCapture={handleCapture} />}
              
              {previewUrl && (
                <div className="mt-3">
                  <p>Imagen seleccionada:</p>
                  <Image src={previewUrl} thumbnail fluid style={{ maxHeight: '300px' }} />
                </div>
              )}

              <Button
                variant="success"
                onClick={handleRecognize}
                className="mt-3"
                disabled={loading || !selectedImage}
              >
                {loading ? <Spinner as="span" animation="border" size="sm" role="status" aria-hidden="true" /> : 'Reconocer'}
              </Button>

              {error && <Alert variant="danger" className="mt-3">{error}</Alert>}

              {recognizedPerson && (
                <Card className="mt-4 text-center">
                  <Card.Body>
                    <Card.Title>Persona reconocida:</Card.Title>
                    <Image
                      src={getApiUrl(`people/${recognizedPerson.dni}/foto`)}
                      roundedCircle
                      width="150"
                      height="150"
                      className="mx-auto d-block"
                    />
                    <p className="mt-2 mb-0 fs-5">{recognizedPerson.nombre} {recognizedPerson.apellido}</p>
                    <p className="text-muted">DNI: {recognizedPerson.dni}</p>
                  </Card.Body>
                </Card>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default ReconocimientoFacial;
