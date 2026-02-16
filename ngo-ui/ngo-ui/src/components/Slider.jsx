import Carousel from 'react-bootstrap/Carousel';
import img1 from "../assets/css/images/img1.jpg";
import img2 from "../assets/css/images/img2.jpg";
import img3 from "../assets/css/images/img3.jpg";
import img4 from "../assets/css/images/img4.jpg";
import img5 from "../assets/css/images/img5.jpg";
import img6 from "../assets/css/images/img6.jpg";
import img7 from "../assets/css/images/img7.jpg";
import "../assets/css/Slider.css";

function Slider() {
    return (
        <Carousel fade controls={false} indicators={false} interval={2000} className="hero-carousel">
            <Carousel.Item>
                <img src={img1} className="hero-img" alt="slide1" />
            </Carousel.Item>

            <Carousel.Item>
                <img src={img2} className="hero-img" alt="slide2" />
            </Carousel.Item>

            <Carousel.Item>
                <img src={img3} className="hero-img" alt="slide3" />
            </Carousel.Item>

            <Carousel.Item>
                <img src={img4} className="hero-img" alt="slide4" />
            </Carousel.Item>

            <Carousel.Item>
                <img src={img5} className="hero-img" alt="slide5" />
            </Carousel.Item>

            <Carousel.Item>
                <img src={img6} className="hero-img" alt="slide6" />
            </Carousel.Item>

            <Carousel.Item>
                <img src={img7} className="hero-img" alt="slide7" />
            </Carousel.Item>

        </Carousel>
    );
}

export default Slider;
