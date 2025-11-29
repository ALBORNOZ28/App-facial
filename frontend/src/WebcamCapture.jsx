import React, { useRef, useState, useEffect } from 'react';
import { Button, Card } from 'react-bootstrap';
import { Camera as CameraIcon, VideoOff } from 'lucide-react';

const WebcamCapture = ({ onCapture }) => {
  const videoRef = useRef(null);
  const [stream, setStream] = useState(null);
  const [error, setError] = useState(null);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err) {
      console.error("Error accessing camera: ", err);
      setError("No se pudo acceder a la cámara. Por favor, verifica los permisos en tu navegador.");
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
    }
  };

  useEffect(() => {
    startCamera();

    // Función de limpieza para detener la cámara cuando el componente se desmonte
    return () => {
      stopCamera();
    };
  }, []); // El array vacío asegura que esto se ejecute solo al montar y desmontar

  const capture = () => {
    const canvas = document.createElement('canvas');
    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;
    canvas.getContext('2d').drawImage(videoRef.current, 0, 0);
    canvas.toBlob(onCapture, 'image/jpeg');
    stopCamera();
  };

  if (error) {
    return <div className="alert alert-danger">{error}</div>;
  }

  return (
    <div className="d-flex flex-column align-items-center gap-2 w-100">
      <Card className="w-100">
        <Card.Body className="p-0">
          <video ref={videoRef} autoPlay playsInline className="w-100 rounded-top" style={{ transform: 'scaleX(-1)' }} />
        </Card.Body>
        <Card.Footer className="text-center">
          <Button variant="primary" onClick={capture} className="me-2" disabled={!stream}>
            <CameraIcon size={20} className="me-1" />
            Capturar
          </Button>
          {/* El botón para cerrar la cámara está en el componente padre */}
        </Card.Footer>
      </Card>
    </div>
  );
};

export default WebcamCapture;
