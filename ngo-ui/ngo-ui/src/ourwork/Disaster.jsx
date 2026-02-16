import React from 'react';
import { Carousel, Container, Row, Col } from 'react-bootstrap';
import './Disaster.css';
import Footer from '../components/Footer';

// Use exact filenames (case + extension) that exist in your folder
import dis1 from '../assets/images/disaster/dis1.png';
import dis2 from '../assets/images/disaster/dis2.png';
import dis3 from '../assets/images/disaster/dis3.png';
import dis4 from '../assets/images/disaster/dis4.png';

const heroImages = [dis1, dis2, dis3, dis4];

export default function Disaster() {
    return (
        <div className="disaster-page">

            <Carousel fade interval={4000} className="disaster-hero">
                {heroImages.map((img, idx) => (
                    <Carousel.Item key={idx}>
                        <img
                            className="d-block w-100"
                            src={img}
                            alt={`Disaster hero ${idx + 1}`}
                            loading="lazy"
                        />
                    </Carousel.Item>
                ))}
            </Carousel>

            <Container className="py-5">
                <section id="why-disaster" className="mb-5">
                    <h3 className="section-title">Why Disaster Response?</h3>
                    <p className="lead">
                        Being a disaster-prone country, India is highly vulnerable to various types of
                        natural calamities due to its geographical positioning. According to the National
                        Disaster Management Authority, Govt. of India, more than 58.6% of the country's
                        landmass is prone to earthquakes and over 12% is prone to floods; close to 5,700kms
                        out of the 7,516kms long coastline is prone to cyclones and tsunamis; while 68% of its
                        cultivable area is prone to droughts which is why disaster preparedness is of outmost importance.
                        Disaster risks in India are further compounded by increasing vulnerabilities related
                        to changing demographics, socio-economic conditions- unplanned urbanization, development within
                        high-risk zones, environmental degradation, climate change, and epidemics and pandemics.
                        All these factors have created a situation where disasters seriously threaten the sustainable
                        development of the country, besides innumerable lives and livelihoods.
                    </p>
                </section>

                <section id="what-we-do" className="mb-5">
                    <h3 className="section-title">What We Do?</h3>
                    <p className="lead">
                        NGO Foundation, with its welfare interventions focused on children and their
                        families, responds to the call of humanity in times of such calamities under
                        its Disaster Response programme through emergency relief programs.
                        From the Kashmir earthquake in 2005 to the Fani cyclone in 2019 and the Assam
                        Floods in 2022, Smile Foundation has acted promptly to reach out and respond to
                        the immediate needs of the disaster affected people, while also maintaining a
                        sustainable approach to help them rebuild their lives by facilitating their
                        education, healthcare and livelihood.
                        Some of the calamities during which Smile Foundation has initiated crisis management during disaster are the Tsunami,
                        the Kashmir Earthquake, the Maharashtra floods, the Bihar floods and the Uttarakhand floods.
                    </p>
                </section>

                <section id="approach" className="mb-5">
                    <h3 className="section-title">Projects</h3>
                    <Row className="gy-3">
                        <Col md={6}><div className="approach-box">Jammu & Kashmir Flood</div></Col>
                        <Col md={6}><div className="approach-box">Kerala Flood</div></Col>
                        <Col md={6}><div className="approach-box">Chennai Flood</div></Col>
                        <Col md={6}><div className="approach-box">Uttarkjan</div></Col>
                        <Col md={6}><div className="approach-box">Govt. Convergence</div></Col>
                    </Row>
                </section>
            </Container>

            <Footer />
        </div>
    );
}
