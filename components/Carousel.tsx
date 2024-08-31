"use client";

import Image from "next/image";
import React, { useState } from "react";
import { Reveal } from "./Animations";

interface CarouselProps {
  imagesArray: Testimonial[];
}

type Testimonial = {
  text: string;
  author: string;
  company: string;
  id: number;
  image: string;
};

const CLIENTS_INFO = [
  {
    text: "Abhishek is a self-starter and has a strong understanding of current design best practices. I would <b>gladly hire</b> him again for future design projects!",
    author: "Aayush Taneja | CTO",
    company: "Aphelia Innovations",
    image: "images/testimonial1.png",
    id: 2130,
  },
  {
    text: `Working with Abhishek was a breeze—great communication and collaboration. The results were excellent, and I'll definitely be reaching out for his services again. <b>Highly Recommend!</b>`,
    author: "Puneet Kakkar | SDE",
    company: "Dealshare",
    image: "images/testimonial3.png",
    id: 234451,
  },
  {
    text: `Collaborating with Abhishek was a pleasure. His design choices truly transformed the app, enhancing its appeal and user-friendliness, especially with the great addition of the dark mode. <b>Strongly endorse</b> his expertise!`,
    author: "Jaspreet Singh | Data Analyst",
    company: "Publicis Sapient",
    image: "images/testimonial2.png",
    id: 23445361,
  },
];

const Carousel: React.FC = () => {
  const [activeSlideIndex, setActiveSlideIndex] = useState(1);
  return (
    <div className="flex flex-wrap justify-between gap-6">
      <Reveal>
        <div className="md:w-[28rem] xs:w-full flex flex-col justify-center flex-grow mt-[30%]">
          <h5 className={` text-brandPrimary text-headingSmall uppercase`}>
            Testimonials
          </h5>
          <h1 className="text-headingMedium font-primary leading-[3rem]">
            What my
            <br />
            clients say
          </h1>
        </div>
      </Reveal>
      {CLIENTS_INFO.map((currentSlide: Testimonial, idx: number) => {
        return (
          <div
            key={idx}
            className={`w-[29.1rem] p-8 rounded bg-UIBlack flex flex-col items-start rounded-defaultBorderRadius text-center`}
          >
            <Reveal>
              <div>
                <div>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    className="mx-auto"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <path
                      d="M3.99998 22.3999C3.36346 22.3999 2.75301 22.147 2.30292 21.697C1.85283 21.2469 1.59998 20.6364 1.59998 19.9999V7.9999C1.59998 6.30252 2.27426 4.67465 3.47449 3.47442C4.67473 2.27418 6.30259 1.5999 7.99998 1.5999V3.1999C6.72694 3.1999 5.50604 3.70561 4.60586 4.60579C3.70569 5.50596 3.19998 6.72686 3.19998 7.9999V12.7999H8.79998C9.4365 12.7999 10.0469 13.0528 10.497 13.5028C10.9471 13.9529 11.2 14.5634 11.2 15.1999V19.9999C11.2 20.6364 10.9471 21.2469 10.497 21.697C10.0469 22.147 9.4365 22.3999 8.79998 22.3999H3.99998ZM15.2 22.3999C14.5635 22.3999 13.953 22.147 13.5029 21.697C13.0528 21.2469 12.8 20.6364 12.8 19.9999V7.9999C12.8 6.30252 13.4743 4.67465 14.6745 3.47442C15.8747 2.27418 17.5026 1.5999 19.2 1.5999V3.1999C17.9269 3.1999 16.706 3.70561 15.8059 4.60579C14.9057 5.50596 14.4 6.72686 14.4 7.9999V12.7999H20C20.6365 12.7999 21.2469 13.0528 21.697 13.5028C22.1471 13.9529 22.4 14.5634 22.4 15.1999V19.9999C22.4 20.6364 22.1471 21.2469 21.697 21.697C21.2469 22.147 20.6365 22.3999 20 22.3999H15.2Z"
                      fill="#B65340"
                    />
                  </svg>
                </div>

                <div>
                  <p
                    dangerouslySetInnerHTML={{
                      __html: currentSlide.text,
                    }}
                    className="text-textWhite text-body3 font-regular font-secondary italic  mt-6 md:h-28 xs:h-44 leading-[1.6875rem] tracking-normal"
                  ></p>

                  <div className="mt-16 flex flex-col gap-y-4 items-center">
                    <div>
                      <div>
                        <Image
                          src={currentSlide.image}
                          height={48}
                          width={48}
                          alt={"asfdasda"}
                        />
                      </div>
                    </div>
                    <div>
                      <p className=" text-textWhite font-light font-primary leading-[1.6875rem] text-[0.875rem]">
                        {" "}
                        {currentSlide.author}
                      </p>
                      <p className="text-textGrey text-[.75rem] font-secondary font-normal">
                        {" "}
                        {currentSlide.company}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        );
      })}
    </div>
  );
};

export default Carousel;
