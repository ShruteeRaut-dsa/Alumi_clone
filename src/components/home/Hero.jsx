import Slider from "react-slick";

export default function Hero() {

  const slides = [
    "https://almashines.s3.dualstack.ap-southeast-1.amazonaws.com/assets/images/gallary_photos/t1679828456_DNVeAyZV9N.jpg",
    "https://almashines.s3.dualstack.ap-southeast-1.amazonaws.com/assets/images/gallary_photos/t1662102548_2cTFvP897R.jpg",
    "https://almashines.s3.dualstack.ap-southeast-1.amazonaws.com/assets/images/gallary_photos/t1660807206_ScPeVdA5du.jpg",
    "https://almashines.s3.dualstack.ap-southeast-1.amazonaws.com/assets/images/gallary_photos/t1675669567_DvFYYKEgPY.jpg",
    "https://almashines.s3.dualstack.ap-southeast-1.amazonaws.com/assets/images/gallary_photos/t1662117553_dMBVJaYxQA.jpg"
  ];

  const settings = {
    dots: false,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: true,
    pauseOnHover: false
  };
 

  return (
    <section className="w-full relative">

      <Slider {...settings}>
        {slides.map((img, index) => (
          <div key={index}>
            <img
              src={img}
              alt="slide"
              className="w-full h-[70vh] min-h-[500px] object-cover"
            />
          </div>
        ))}
      </Slider>

    </section>
  );
}