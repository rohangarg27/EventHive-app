import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Col, Card, Button, Table, Nav } from "react-bootstrap";

const Dashboard = () => {
  return (
    <Container fluid>
      {/* Navigation Bar */}
      <Nav className="bg-primary p-2 mb-4" variant="pills">
        <Nav.Item>
          <Nav.Link href="#students" className="text-white">Students</Nav.Link>
        </Nav.Item>
        <Nav.Item>
          <Nav.Link href="#faculty" className="text-white">Faculty</Nav.Link>
        </Nav.Item>
        <Nav.Item>
          <Nav.Link href="#clubs" className="text-white">Clubs</Nav.Link>
        </Nav.Item>
        <Nav.Item>
          <Nav.Link href="#events" className="text-white">Events</Nav.Link>
        </Nav.Item>
      </Nav>

      {/* Dashboard Cards */}
      <Row>
        <Col md={3}>
          <Card className="text-center p-3">
            <Card.Body>
              <Card.Title>Total Selected Students</Card.Title>
              <Card.Text>1200</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center p-3">
            <Card.Body>
              <Card.Title>Total Clubs</Card.Title>
              <Card.Text>15</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center p-3">
            <Card.Body>
              <Card.Title>Upcoming Events</Card.Title>
              <Card.Text>5</Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Students Table */}
      <Row className="mt-4">
        <Col>
          <h3>Scheduled Events</h3>
          <Table striped bordered hover>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Department</th>
                <th>Event Name</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td>John Doe</td>
                <td>john@example.com</td>
                <td>+123456789</td>
                <td>Computer Science</td>
              </tr>
            </tbody>
          </Table>
        </Col>
      </Row>
    </Container>
  );
};

export default Dashboard;

