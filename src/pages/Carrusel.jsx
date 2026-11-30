import Carousel from 'react-bootstrap/Carousel'

export default function Carrusel() {
  return (
    <div>
      
      <Carousel>
        <Carousel.Item>
          <img className="d-block w-100" src="/img/nb1.webp" alt="Navidad en La Paz" />
        </Carousel.Item>
        <Carousel.Item>
          <img className="d-block w-100" src="/img/nb2.jpg" alt="Desfile navideño" />
        </Carousel.Item>
        <Carousel.Item>
          <img className="d-block w-100" src="/img/nb3.jpg" alt="Tradiciones" />
        </Carousel.Item>
      </Carousel>
    </div>
  )
}
