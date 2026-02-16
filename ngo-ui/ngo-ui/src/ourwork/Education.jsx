import React from 'react';
import { Carousel, Container, Row, Col, Card } from 'react-bootstrap';
import './Education.css';
import Footer from '../components/Footer';

import edu1 from '../assets/images/education/edu1.png';
import edu2 from '../assets/images/education/edu2.png';
import edu3 from '../assets/images/education/edu3.png';
import impactImg from '../assets/images/education/edu4.png';

const heroImages = [edu1, edu2, edu3];

const steps = [
    { title: 'Access to Quality Education', desc: 'Bridge courses & remedial classes for out-of-school children.' },
    { title: 'Remedial Education Support', desc: 'Focus on literacy & numeracy.' },
    { title: 'Vocational Education', desc: 'Training for youth to find livelihoods.' },
    { title: 'Scholarship Support', desc: 'Support for continued education.' }
];

export default function Education() {
    return (
        <div className="education-page">
            <Carousel fade interval={4000} className="education-hero">
                <Carousel.Item>
                    <img className="d-block w-100" src={edu1} alt="Education hero 1" />
                </Carousel.Item>

                <Carousel.Item>
                    <img className="d-block w-100" src={edu2} alt="Education hero 2" />
                </Carousel.Item>

                <Carousel.Item>
                    <img className="d-block w-100" src={edu3} alt="Education hero 3" />
                </Carousel.Item>
            </Carousel>

            <Container className="py-5">
                <section id="why-education" className="mb-5">
                    <h3 className="section-title">Why Education?</h3>
                    <p className="lead">
                        If we need to address healthcare, poverty, population control, unemployment and human rights,
                        there's no better way to start than providing education to children in need. Education not only
                        empowers children to have a secure future but also helps them grow up as responsible national and
                        global citizens. The Right to Education (RTE) Act which came into force in 2010 made education free
                        and compulsory for all children in the age group of 6-14 years. But even a decade later, the learning
                        curve has not been steady for many children in the country. The socio-economic conditions of parents and
                        lack of proper learning in schools are hindrances which prevent many children from having education.
                    </p>
                </section>

                <section id="what-we-do" className="mb-5">
                    <h3 className="section-title">What We Do?</h3>
                    <Row className="g-4">
                        {steps.map((s, idx) => (
                            <Col md={6} lg={3} key={idx}>
                                <Card className="h-100 text-center shadow-sm">
                                    <Card.Body>
                                        <div className="icon-placeholder mb-3">🎓</div>
                                        <Card.Title>{s.title}</Card.Title>
                                        <Card.Text>{s.desc}</Card.Text>
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                </section>


                <section id="approach" className="mb-5">
                    <h3 className="section-title">Pronged Approach</h3>
                    <Row className="gy-3">
                        <Col md={6} lg={6}><div className="approach-box">Improving Learning Outcomes</div></Col>
                        <Col md={6} lg={6}><div className="approach-box">Capacity Building of Teachers</div></Col>
                        <Col md={6} lg={6}><div className="approach-box">Creating Enabling Learning Environments</div></Col>
                        <Col md={6} lg={6}><div className="approach-box">Community Engagement</div></Col>
                    </Row>
                </section>


                <section id="impact" className="mb-5">
                    <h3 className="section-title">Impact 2023-24</h3>
                    <Row className="align-items-center">
                        <Col md={6}>
                            <p>
                                <strong>160,000+</strong> children reached through education initiatives.<br />
                                <strong>25,000+</strong> students received remedial support.
                            </p>
                        </Col>
                        <Col md={6}>
                            <img src={impactImg} alt="Impact" className="img-fluid rounded shadow-sm" />
                        </Col>
                    </Row>
                </section>
            </Container>
            <Footer />
        </div>
    );
}
