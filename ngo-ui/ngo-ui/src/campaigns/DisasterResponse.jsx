import React from 'react';
import { Carousel, Container, Row, Col } from 'react-bootstrap';
import './DisasterResponse.css';
import { useNavigate } from 'react-router-dom';

import Disaster1 from '../assets/images/disaster/dis1.png';
import Disaster2 from '../assets/images/disaster/dis2.png';



const heroImages = [Disaster1,Disaster2];

export default function Disaster() {
    const navigate = useNavigate();
    return (
        <div className="Disaster-page">
            {/* Carousel */}
            <Carousel fade interval={4000} className="Disaster-hero">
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

            <Container>
                <Container className="py-5">
                    <section id="why-education" className="mb-5">
                        <h3 className="section-title">Support Flood-Affected Families in Punjab</h3>
                        <p className="lead">
                            <p>
                                Severe floods have ravaged Punjab, leaving over 3.8 lakh people across 1,600+ villages struggling to survive. Entire homes, schools, and fields lie under water, forcing thousands of families — especially women, children, the elderly, and persons with disabilities — into relief camps or unsafe shelters. With contaminated water and damaged infrastructure, the risk of illness and loss of livelihoods is rising every day.
                            </p>
                            <p>
                               Udaan Foundation's disaster response team is reaching the hardest-hit villages with urgent support. Your donation can help provide:
                            </p>
                            <p>
                               <b>Hygiene Kits:</b>  Soaps, sanitary napkins, toothpaste, detergent, disinfectants, mosquito repellent and more to keep families safe from disease
                            </p>
                            <p>
                              <b>Household Essentials:</b> Household Essentials: Blankets, bedding, utensils, buckets, solar lights and other basic items to help families restore dignity and stability
                            </p>
                            <p>
                               Your support can bring life-saving relief and hope to families struggling to rebuild after the floods. Every donation, big or small, makes a difference.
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
        </div>
    );
}
