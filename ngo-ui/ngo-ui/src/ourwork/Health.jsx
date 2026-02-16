// src/pages/Health.jsx
import React from 'react';
import { Carousel, Container, Row, Col } from 'react-bootstrap';
import './Health.css';
import Footer from '../components/Footer';

// Use exact filenames (case + extension) that exist in your folder
import hea1 from '../assets/images/healthcare/hea1.png';
import hea2 from '../assets/images/healthcare/hea2.png';
import hea3 from '../assets/images/healthcare/hea3.png';
import hea4 from '../assets/images/healthcare/hea4.png';

const heroImages = [hea1, hea2, hea3, hea4];

export default function Health() {
    return (
        <>
            <div className="healthcare-page">

                <Carousel fade interval={4000} className="health-hero">
                    {heroImages.map((img, idx) => (
                        <Carousel.Item key={idx}>
                            <img
                                className="d-block w-100"
                                src={img}
                                alt={`Healthcare hero ${idx + 1}`}
                                loading="lazy"
                            />
                        </Carousel.Item>
                    ))}
                </Carousel>

                <Container className="py-5">
                    <section id="why-healthcare" className="mb-5">
                        <h3 className="section-title">Why Healthcare?</h3>
                        <p className="lead">
                            With a population of more than 1.4 Billion, last-mile delivery of healthcare in our country
                            is a big challenge. The geospatial diversity of the country further aggravates the issues of
                            accessibility and availability of healthcare in difficult terrains. With more than 65% of the
                            population residing in rural areas and urban slum dwellers prioritising everyday survival over healthcare,
                            uneven distribution and lack of awareness also limit the uptake of existing healthcare services.
                        </p>
                    </section>

                    <section id="what-we-do" className="mb-5">
                        <h3 className="section-title">What We Do?</h3>
                        <p className="lead">
                            Our community-centric health programme takes primary healthcare services to the doorsteps of underserved
                            communities in both rural and urban India. We provide curative and preventive services, addressing gaps
                            in availability, accessibility and affordability of healthcare.
                        </p>
                    </section>

                    <section id="approach" className="mb-5">
                        <h3 className="section-title">Pronged Approach</h3>
                        <Row className="gy-3">
                            <Col md={6}><div className="approach-box">Mobile Healthcare</div></Col>
                            <Col md={6}><div className="approach-box">Telemedicine</div></Col>
                            <Col md={6}><div className="approach-box">Static clinics</div></Col>
                            <Col md={6}><div className="approach-box">Health camps</div></Col>
                            <Col md={6}><div className="approach-box">Govt. Convergence</div></Col>
                        </Row>
                    </section>
                </Container>

                <Footer />
            </div>
        </>
    );
}
