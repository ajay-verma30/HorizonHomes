import React from 'react'
import { Col, Container, Form, Row, Button } from 'react-bootstrap'
import './Contact.css'
import Navigation from '../../component/Navigation'
import Footer from '../../component/Footer/Footer'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faInstagram, faFacebook } from "@fortawesome/free-brands-svg-icons";

function Contact() {
  return (
    <>
      <Navigation />
      <div className="main-frame-contact">
        <div className="contact-page">
          <h1 className='title text-center'>
            Planning to buy something, confused with options.{' '}
            <br className="d-none d-md-block" />
            <span className="d-md-none"> </span>
            <span className='highlight'>Need Suggestions!</span>
          </h1>
          
          <Container className='custom-contact-container'>
            <Row className="g-4">
              <Col xs={12} lg={6} className="order-2 order-lg-1">
                <div className="contact-info">
                  <h2>LET'S TALK</h2>
                  <h5>We are always there to help.</h5>
                  <br />
                  <h5>Ask us Anything. Or Just say HI!!!</h5>
                  
                  <div className="social-buttons mt-4">
                    <a 
                      href="https://facebook.com" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className='social-icons me-3' 
                      style={{color:"white"}}
                      aria-label="Visit our Facebook page"
                    >
                      <FontAwesomeIcon icon={faFacebook} size="2x" />
                    </a>
                    <a 
                      href="https://instagram.com" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="social-icons" 
                      style={{color:"white"}}
                      aria-label="Visit our Instagram page"
                    >
                      <FontAwesomeIcon icon={faInstagram} size="2x" />
                    </a>
                  </div>
                  <hr className="custom-hr mt-4 d-none d-lg-block" />
                </div>
              </Col>

              <Col xs={12} lg={6} className="order-1 order-lg-2">
                <div className="contact-form">
                  <Form>
                    <Row>
                      <Col xs={12} sm={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>Name *</Form.Label>
                          <Form.Control 
                            type='text' 
                            placeholder='Your Name'
                            required
                          />
                        </Form.Group>
                      </Col>
                      <Col xs={12} sm={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>Email *</Form.Label>
                          <Form.Control 
                            type='email' 
                            placeholder='your.email@example.com'
                            required
                          />
                        </Form.Group>
                      </Col>
                    </Row>
                    
                    <Form.Group className="mb-3">
                      <Form.Label>Phone</Form.Label>
                      <Form.Control 
                        type='tel' 
                        placeholder='Your Phone Number'
                      />
                    </Form.Group>
                    
                    <Form.Group className="mb-4">
                      <Form.Label>Message *</Form.Label>
                      <Form.Control 
                        as="textarea" 
                        rows={4}  
                        placeholder='Tell us how we can help you...'
                        required
                      />
                    </Form.Group>
                    
                    <div className="d-grid">
                      <Button 
                        variant="success" 
                        size="lg" 
                        type="submit"
                        className="send-button"
                      >
                        Send Message
                      </Button>
                    </div>
                  </Form>
                </div>
              </Col>
            </Row>
          </Container>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default Contact