import React from "react";
import { Element } from "react-scroll";

function About() {
    return (
        <Element name="about-section" id="about-section">
            <div className="container py-5 mt-5">
                <h2 className="fw-bold text-center mb-4">About Us</h2>

                <p className="lead text-justify" style={{ textAlign: "justify", lineHeight: "1.8" }}>
                    Helping Hands Organization was established in 2004 with a mission to bridge the gap between underserved communities and essential resources. The founders were a group of educators and healthcare professionals who experienced, first-hand, how lack of awareness and accessibility limited the growth of rural and marginalized populations in India.

                    The organization began as a small volunteer-driven initiative focusing on health awareness camps and literacy programs in remote villages. Over the years, Helping Hands expanded its scope to include women empowerment, child development, skill training, and sustainable livelihood programs.
                </p>

                <p className="lead text-justify" style={{ textAlign: "justify", lineHeight: "1.8" }}>
                    The NGO believes that meaningful development can only happen when communities are empowered to participate in their own progress. Therefore, rather than offering one-time solutions, Helping Hands follows a “community partnership model”, where local leaders are trained to continue development efforts independently.

                    Today, the organization works across multiple states, collaborates with government bodies, corporate CSR units, and international development agencies. With transparency, grassroots engagement, and long-term sustainability at its core, Helping Hands aims to create self-reliant and informed communities capable of shaping their own future.
                </p>
            </div>
        </Element>
    );
}

export default About;
