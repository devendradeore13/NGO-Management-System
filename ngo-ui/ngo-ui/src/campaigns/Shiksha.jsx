import React from 'react';
import { Carousel, Container, Row, Col } from 'react-bootstrap';
import './Shiksha.css';
import { useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';

import shiksha1 from '../assets/images/shiksha/shiksha1.png';
import shiksha2 from '../assets/images/shiksha/shiksha2.png';
import shiksha3 from '../assets/images/shiksha/shiksha3.png';
import shiksha4 from '../assets/images/shiksha/shiksha4.png';
import shiksha5 from '../assets/images/shiksha/shiksha5.png';

const heroImages = [shiksha1, shiksha2, shiksha3, shiksha4, shiksha5];

export default function Shiksha() {
    const navigate = useNavigate();

    return (
        <div className="shiksha-page">
            {/* Carousel */}
            <Carousel fade interval={4000} className="shiksha-hero">
                {heroImages.map((img, idx) => (
                    <Carousel.Item key={idx}>
                        <img
                            className="d-block w-100"
                            src={img}
                            alt={`Shiksha hero ${idx + 1}`}
                            loading="lazy"
                        />
                    </Carousel.Item>
                ))}
            </Carousel>

            <Container>
                <Container className="py-5">
                    <section id="why-education" className="mb-5">
                        <h3 className="section-title">Your support is crucial in ensuring education for all!</h3>
                        <p className="lead">
                            <p>
                                Childhood is said to be the best part of human life – an age where we are
                                carefree, safe and happy. But a happy childhood is not the reality for
                                many children, who are out-of-school. There are many reasons for children to
                                drop out of school – from challenging socio-economic circumstances, to lack of
                                awareness in communities where education is not seen as a priority.
                            </p>
                            <p>
                                Going to school not only ensures a dignified future and a happy present for
                                children, but also gives them a safe space to express themselves, learn, share
                                and grow. Children who drop out often have to work as child labour, are pushed
                                into child marriages, or even become victims of child trafficking.
                            </p>
                            <p>
                                UDAAN-NGO Foundation, through its ‘Shiksha Na Ruke’ initiative has been helping
                                children from difficult circumstances continue their education, with the hope of a brighter future and better life. At present, we are directly providing education to over 160,000 children in 27 states of India.
                            </p>
                            <p>
                                Our education centres are designed to enhance the holistic development of
                                children, and provide them opportunities to grow up as not just educated, but,
                                healthy, aware, well-rounded and responsible individuals. Besides the students,
                                we also work with teachers, parents, caregivers and the whole community so that
                                children have a supportive environment to thrive in.
                            </p>
                            <p>
                                Despite all the odds, these young champions have not given up and continue to
                                dream and work hard. With your support, we can fuel their dreams with accessible
                                and quality education. Join hands with us to ensure a happy and safe childhood
                                for all!
                            </p>
                        </p>
                    </section>

                    {/* Add volunteer button section */}
                    <div className="text-center my-5">
                        <button
                            className="btn btn-success btn-lg px-5"
                            onClick={() => navigate('/volunteer-form', { state: { campaign: 'Shiksha Na Ruke' } })}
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
