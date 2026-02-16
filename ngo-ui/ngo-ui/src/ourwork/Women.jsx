import React from 'react';
import { Carousel, Container, Row, Col, Card } from 'react-bootstrap';
import './Women.css';
import Footer from '../components/Footer';

// import images (adjust paths to your files)
import wom1 from '../assets/images/women/wom1.png';
import wom2 from '../assets/images/women/wom2.png';
import wom3 from '../assets/images/women/wom3.png';
import wom4 from '../assets/images/women/wom4.png';
import wom5 from '../assets/images/women/wom5.png';

const heroImages = [wom1, wom2, wom3, wom4, wom5];

export default function Women() {
    return (
        <div className="women-page">

            <Carousel fade interval={4000} className="women-hero">
                {heroImages.map((img, idx) => (
                    <Carousel.Item key={idx}>
                        <img
                            className="d-block w-100"
                            src={img}
                            alt={`Women hero ${idx + 1}`}
                            loading="lazy"
                        />
                    </Carousel.Item>
                ))}
            </Carousel>

            <Container className="py-5">
                <section id="why-women" className="mb-5">
                    <h3 className="section-title">Why Women Empowerment?</h3>
                    <p className="lead">
                        Over the past decade, gender equality has emerged as a critical factor not only for the health of nations
                        but also for their social and economic advancement. Promoting gender equality and women empowerment
                        is central to the UNDP’s Sustainable Development Goals. Women empowerment focuses on ensuring equal
                        rights, opportunities, and access to resources for women, allowing them to make independent decisions
                        and take charge of their own lives.

                        When women empowerment is prioritized, women significantly contribute to economic growth, social development,
                        and a sustainable future. Empowered women take active roles in leadership, education, healthcare, and
                        decision-making at various levels. Women empowerment helps create a more inclusive and balanced society
                        where women’s voices are valued, their skills are recognized, and their potential is fully realized.

                        Ultimately, women empowerment is essential for building a fairer and more harmonious world for everyone.
                    </p>
                </section>

                <section id="what-we-do" className="mb-5">
                    <h3 className="section-title">What We Do?</h3>
                    <p className="lead">
                        Udaan-NGO Foundation’s women empowerment programme Swabhiman, initiated in 2005, reaches out to
                        marginalized and socially excluded women. It focuses on interventions in nutrition, healthcare,
                        and livelihood.

                        The programme capacitates women through innovative community practices, empowering them to
                        seek healthcare and bring sustainable changes in the community. It also supports them to become
                        aware, skilled, and financially independent.

                        Swabhiman actively works to create a gender-equal society, engaging men and boys in the process
                        of women empowerment.
                    </p>
                </section>

                <section id="approach" className="mb-5">
                    <h3 className="section-title">Our Interventions</h3>
                    <Row className="gy-3">
                        <Col md={6}><div className="approach-box">Reproductive & Child Health</div></Col>
                        <Col md={6}><div className="approach-box">Nutrition Enhancement</div></Col>
                        <Col md={6}><div className="approach-box">Entrepreneurship Development</div></Col>
                        <Col md={6}><div className="approach-box">Digital Financial Literacy</div></Col>
                        <Col md={6}><div className="approach-box">Sustainability in Communities</div></Col>
                    </Row>
                </section>
            </Container>

            <Footer />
        </div>
    );
}
