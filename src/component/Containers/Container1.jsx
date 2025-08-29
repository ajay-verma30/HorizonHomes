import React, {useState} from 'react'
import {Row, Col, Card, Button, Modal, Carousel } from 'react-bootstrap'
import './Container1.css'

function Container1() {
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  return (
    <>
    <div className="second-container">
            <div className="header-class">
                <h2>Recently Added Properties, <br/> Just for You</h2>
            </div>
            <Row>
                 <Col md={3} sm={12} className="mb-4">
          <Card>
            <Card.Img variant="top" src="Images/img1.jpg" />
            <Card.Body>
              <Card.Title>Property 1</Card.Title>
              <Card.Text>$500,000 · New York</Card.Text>
              </Card.Body>
              <Card.Footer className="text-center">
                <Button className='btn btn-success' variant="primary" onClick={handleShow}>View Property</Button>
              </Card.Footer>
          </Card>
        </Col>
        <Col md={3} sm={12} className="mb-4">
          <Card>
            <Card.Img variant="top" src="Images/img1.jpg" />
            <Card.Body>
              <Card.Title>Property 2</Card.Title>
              <Card.Text>$600,000 · Los Angeles</Card.Text>
            </Card.Body>
            <Card.Footer className="text-center">
                <Button className='btn btn-success'>View Property</Button>
              </Card.Footer>
          </Card>
        </Col>
        <Col md={3} sm={12} className="mb-4">
          <Card>
            <Card.Img variant="top" src="Images/img1.jpg" />
            <Card.Body>
              <Card.Title>Property 3</Card.Title>
              <Card.Text>$450,000 · Chicago</Card.Text>
            </Card.Body>
            <Card.Footer className="text-center">
                <Button className='btn btn-success'>View Property</Button>
              </Card.Footer>
          </Card>
        </Col>
                <Col md={3} sm={12} className="mb-4">
          <Card>
            <Card.Img variant="top" src="Images/img1.jpg" />
            <Card.Body>
              <Card.Title>Property 3</Card.Title>
              <Card.Text>$450,000 · Chicago</Card.Text>
            </Card.Body>
            <Card.Footer className="text-center">
                <Button className='btn btn-success'>View Property</Button>
              </Card.Footer>
          </Card>
        </Col>
            </Row>
            <Row>
        <Col className="text-end">
          <Button variant="dark">View More</Button>
        </Col>
      </Row>
            </div>

            <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Property Name</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Carousel>
      <Carousel.Item>
 <img
        className="d-block w-100"
        src="Images/img1.jpg"
        alt="First slide"
      />
        <Carousel.Caption>
          <h3>First slide label</h3>
          <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
 <img
        className="d-block w-100"
        src="Images/img2.jpg"
        alt="First slide"
      />
        <Carousel.Caption>
          <h3>Second slide label</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
 <img
        className="d-block w-100"
        src="Images/img3.jpg"
        alt="First slide"
      />
        <Carousel.Caption>
          <h3>Third slide label</h3>
          <p>
            Praesent commodo cursus magna, vel scelerisque nisl consectetur.
          </p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
 <img
        className="d-block w-100"
        src="Images/img4.jpg"
        alt="First slide"
      />
        <Carousel.Caption>
          <h3>Third slide label</h3>
          <p>
            Praesent commodo cursus magna, vel scelerisque nisl consectetur.
          </p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
 <img
        className="d-block w-100"
        src="Images/img5.jpg"
        alt="First slide"
      />
        <Carousel.Caption>
          <h3>Third slide label</h3>
          <p>
            Praesent commodo cursus magna, vel scelerisque nisl consectetur.
          </p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>

        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={handleClose}>
            Interested
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  )
}

export default Container1