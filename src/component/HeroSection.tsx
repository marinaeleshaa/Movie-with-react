import { Container, Row, Col, Button } from "react-bootstrap";

function HeroSection({ title }: { title: string }) {
  return (
    <div className="bg-light text-center py-5" style={{ height: "40vh" }}>
      {/* Example background and padding */}
      <Container>
        <Row className="justify-content-center">
          <Col md={8}>
            <h1 className="display-4 fw-bold mb-3">
                {title}
            </h1>
            <p className="lead mb-4">
              A compelling and concise description of your product or service.
              Highlight key benefits or features.
            </p>
            <Button variant="primary" size="lg" className="me-2">
              Primary CTA
            </Button>
            <Button variant="outline-secondary" size="lg">
              Secondary CTA
            </Button>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default HeroSection;
