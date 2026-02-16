import React from 'react';
import { Carousel, Container, Row, Col } from 'react-bootstrap';
import './Shiksha.css';
import { useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';

import health2 from '../assets/images/health/health2.png';
import health3 from '../assets/images/health/health3.png';
import health4 from '../assets/images/health/health4.png';
import health5 from '../assets/images/health/health5.png';

const heroImages = [ health2, health3, health4, health5];

export default function HealthCannotWait() {
    const navigate = useNavigate();

    return (
        <div className="health-page">
            <Carousel fade interval={4000} className="health-hero">
                {heroImages.map((img, idx) => (
                    <Carousel.Item key={idx}>
                        <img
                            className="d-block w-100"
                            src={img}
                            alt={`Health hero ${idx + 1}`}
                            loading="lazy"
                        />
                    </Carousel.Item>
                ))}
            </Carousel>

            <Container>
                <Container className="py-5">
                    <section id="why-education" className="mb-5">
                        <h3 className="section-title">Why Health Cannot Wait!!!</h3>
                        <p className="lead">
                            <p>
                                Last mile delivery of healthcare is always challenging in a country as vast and
                                diverse as India. The uneven distribution of healthcare infrastructure, as well as
                                medical professionals, makes quality healthcare services inaccessible to a large
                                population living in rural areas. Urban slum dwellers, on the other hand, suffer from
                                a lack of awareness, adverse living conditions, and the unwillingness to lose a day’s
                                wage in order to reach the nearest medical facility.
                            </p>
                            <p>
                                To address these challenges, Smile Foundation’s ‘Health Cannot Wait’ initiative is taking
                                quality healthcare services directly to the doorstep of vulnerable communities, with a
                                focus on women and children. This initiative aims to strengthen the country’s existing
                                healthcare system and reduce out-of-pocket expenses on health for those who need it the
                                most. Awareness activities like school health camps and street plays are also conducted
                                to encourage children and communities to adopt health-seeking behaviors.
                            </p>
                            <p>
                                Your donation can save lives and provide a brighter, healthier future for countless women
                                and children across the country. For the poor, health is truly their only wealth.
                                Donate for healthcare NOW and be the difference between hope and despair. Together, we
                                can build a healthier and more equitable India, where no one is left behind.
                            </p>

                        </p>
                    </section>

                    {/* Add volunteer button section */}
                    <div className="text-center my-5">
                        <button
                            className="btn btn-success btn-lg px-5"
                            onClick={() => navigate('/volunteer-form', { state: { campaign: 'Health Cannot Wait' } })}
                        >
                            Apply as Volunteer
                        </button>
                    </div>
                </Container>
            </Container>

            <Footer />
        </div>
    );
}
