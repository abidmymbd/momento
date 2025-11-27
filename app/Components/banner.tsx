"use client";

import { Swiper, SwiperSlide } from "swiper/react";              
import { Autoplay, Pagination, Navigation } from "swiper/modules"; 

// CSS import 
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/autoplay"; 

const Banner = () => {
    return (
        <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            spaceBetween={0}
            slidesPerView={1}
            loop={true}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            navigation={true}
        >
            <SwiperSlide>
                <img src="/banner1.jpg" alt="Banner1" className="w-full h-64 object-cover" />
            </SwiperSlide>
            <SwiperSlide>
                <img src="/banner2.jpg" alt="Banner2" className="w-full h-64 object-cover" />
            </SwiperSlide>
            <SwiperSlide>
                <img src="/banner3.jpg" alt="Banner3" className="w-full h-64 object-cover" />
            </SwiperSlide>
        </Swiper>
    );
};

export default Banner;
