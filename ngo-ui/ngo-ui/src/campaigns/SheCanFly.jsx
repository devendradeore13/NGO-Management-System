import React from 'react';
import { Carousel, Container, Row, Col } from 'react-bootstrap';
import './SheCanFly.css';
import { useNavigate } from 'react-router-dom';

import SheCanFly1 from '../assets/images/SheCanFly/SheCanFly1.png';


const heroImages = [SheCanFly1];

export default function SheCanFly() {
    const navigate = useNavigate();
    return (
        <div className="SheCanFly-page">
            {/* Carousel */}
            <Carousel fade interval={4000} className="SheCanFly-hero">
                {heroImages.map((img, idx) => (
                    <Carousel.Item key={idx}>
                        <img
                            className="d-block w-100"
                            src={img}
                            alt={`SheCanFly hero ${idx + 1}`}
                            loading="lazy"
                        />
                    </Carousel.Item>
                ))}
            </Carousel>

            <Container>
                <Container className="py-5">
                    <section id="why-education" className="mb-5">
                        <h3 className="section-title">Empower India's Daughters!</h3>
                        <p className="lead">
                            <p>
                                When girls are educated, they empower their peers, families and communities!
                            </p>
                            <p>
                                Join hands with us to empower our country's daughters today, so that they can help India grow tomorrow. The growth story of India is incomplete till every girl gets an equal chance to learn, grow and excel in life.
                            </p>
                            <p>
                                UDAAN-NGO Foundation,She Can Fly initiative is aimed at enabling and empowering girls to become self-reliant and rise up to their full potential through interventions in education, vocational and skill training, and healthcare and nutrition. It is also a step towards sensitising the civil society at large and helping create a gender-neutral society.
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
                    {/* <div className="text-center mt-4">
                        <a className="btn btn-primary" href="/apply">Apply as Volunteer</a>
                    </div> */}
                </Container>
            </Container>
        </div>
    );
}
