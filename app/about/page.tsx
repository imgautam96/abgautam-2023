import Image from "next/image";
import { DEFAULT_MARGIN } from "../styles/constants";

const About = () => {
  return (
    <>
      <div className="bg-brandSecondary2">
        {/* HERO SECTION */}
        <section
          className={`${DEFAULT_MARGIN} mx-auto flex pt-56 pb-40 justify-between`}
        >
          <div className="w-4/12 ">
            <h1 className="text-[4rem] font-karla mb-6 font-extralight uppercase tracking-[-0.12rem] leading-[3.5rem]">
              <span>Abhishek Gautam</span>
            </h1>
            <div className="border-2 mb-6 w-8/12"></div>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="25"
              className="absolute"
              height="26"
              viewBox="0 0 25 26"
              fill="none"
            >
              <path
                d="M6.81818 25.5V23.7955C5.39773 23.7955 4.19015 23.2985 3.19546 22.3045C2.20152 21.3098 1.70455 20.1023 1.70455 18.6818H0C0 20.5758 0.66288 22.1856 1.98864 23.5114C3.31439 24.8371 4.92424 25.5 6.81818 25.5ZM25 7.31818C25 5.42424 24.3371 3.81439 23.0114 2.48864C21.6856 1.16288 20.0758 0.5 18.1818 0.5V2.20455C19.6023 2.20455 20.8098 2.70152 21.8045 3.69545C22.7985 4.69015 23.2955 5.89773 23.2955 7.31818H25ZM22.2727 22.7727C23.1818 21.8636 23.8636 20.8314 24.3182 19.6761C24.7727 18.5208 25 17.3417 25 16.1386C25 14.9364 24.7727 13.7576 24.3182 12.6023C23.8636 11.447 23.1818 10.4148 22.2727 9.50568L17.0455 4.27841C16.7803 4.01326 16.4443 3.87121 16.0375 3.85227C15.6299 3.83333 15.2841 3.96591 15 4.25C14.7348 4.51515 14.6023 4.85114 14.6023 5.25795C14.6023 5.66553 14.7348 6.00189 15 6.26705L19.6307 10.8977C18.8731 11.5038 18.4091 12.3133 18.2386 13.3261C18.0682 14.3398 18.3996 15.2727 19.233 16.125L18.4375 16.9205C17.661 16.2008 17.2205 15.2443 17.1159 14.0511C17.0121 12.858 17.3295 11.8163 18.0682 10.9261L9.40341 2.26136C9.11932 1.97727 8.78296 1.83523 8.39432 1.83523C8.00644 1.83523 7.67045 1.97727 7.38636 2.26136C7.12121 2.52652 6.97917 2.85303 6.96023 3.24091C6.94129 3.62955 7.08333 3.97538 7.38636 4.27841L13.608 10.5L12.8409 11.2955L5 3.45455C4.73485 3.18939 4.39848 3.05682 3.99091 3.05682C3.58409 3.05682 3.24811 3.18939 2.98295 3.45455C2.7178 3.7197 2.58523 4.05568 2.58523 4.4625C2.58523 4.87008 2.7178 5.20644 2.98295 5.47159L10.8239 13.3125L10 14.108L3.38068 7.48864C3.09659 7.20455 2.76023 7.0625 2.37159 7.0625C1.98371 7.0625 1.64773 7.20455 1.36364 7.48864C1.09849 7.75379 0.96591 8.08977 0.96591 8.49659C0.96591 8.90417 1.09849 9.24053 1.36364 9.50568L8.80682 16.9205L8.01136 17.7443L2.98295 12.7159C2.67992 12.4129 2.33409 12.2708 1.94546 12.2898C1.55758 12.3087 1.23106 12.4508 0.96591 12.7159C0.700758 12.9811 0.558712 13.308 0.539774 13.6966C0.520834 14.0845 0.66288 14.4299 0.96591 14.733L9.00568 22.7727C9.91477 23.6818 10.947 24.3636 12.1023 24.8182C13.2576 25.2727 14.4364 25.5 15.6386 25.5C16.8417 25.5 18.0208 25.2727 19.1761 24.8182C20.3314 24.3636 21.3636 23.6818 22.2727 22.7727Z"
                fill="#272727"
              />
            </svg>
            <p className="text-body2 ml-10">Hello! I am a digital product</p>
            <p className="text-body2">designer based in New Delhi.</p>

            <p className="text-body2 pt-4">
              I love to solve complex problems and enjoy creating seamless
              experiences across digital products.
            </p>
          </div>
          <div className="">
            <Image
              src="/images/hero.png"
              width={421.55}
              height={369.52}
              alt="hero"
            />
          </div>
        </section>
      </div>

      {/* MY STORY */}
      <section className={`${DEFAULT_MARGIN} mx-auto  mt-20 mb-80`}>
        <h1 className=" text-textBlack font-karla text-heading2 text-center  ">
          My Story
        </h1>
        <div className="flex mt-20 ">
          <div className="flex flex-col justify-center ">
            <div>
              <h1
                className="font-karla text-textBlack text-heading1 mt-10"
                style={{ lineHeight: "4.5rem" }}
              >
                Graduated as an <br />
                <span className="text-supportOrange ">
                  ENGINEER{" "}
                  <svg
                    className="inline-block pb-3"
                    xmlns="http://www.w3.org/2000/svg"
                    width="56"
                    height="57"
                    viewBox="0 0 56 57"
                    fill="none"
                  >
                    <g clip-path="url(#clip0_1219_1601)">
                      <path
                        d="M21.9333 39.2333L11.2 28.5L21.9333 17.7667L18.6666 14.5L4.66663 28.5L18.6666 42.5L21.9333 39.2333ZM34.0666 39.2333L44.8 28.5L34.0666 17.7667L37.3333 14.5L51.3333 28.5L37.3333 42.5L34.0666 39.2333Z"
                        fill="#E9B12F"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_1219_1601">
                        <rect
                          width="56"
                          height="56"
                          fill="white"
                          transform="translate(0 0.5)"
                        />
                      </clipPath>
                    </defs>
                  </svg>
                </span>
                but <br />
                found my way <br />
                into <br />
                <span className="text-supportBlue">
                  DESIGN{" "}
                  <svg
                    className="inline-block pb-3"
                    xmlns="http://www.w3.org/2000/svg"
                    width="48"
                    height="48"
                    viewBox="0 0 48 48"
                    fill="none"
                  >
                    <g clip-path="url(#clip0_1219_1609)">
                      <path
                        d="M32.48 23.0201L35.62 19.8801L28.12 12.3801L24.98 15.5201L16.7 7.26009C15.14 5.70009 12.6 5.70009 11.04 7.26009L7.24 11.0601C5.68 12.6201 5.68 15.1601 7.24 16.7201L15.5 24.9801L6 34.5001V42.0001H13.5L23.02 32.4801L31.28 40.7401C33.18 42.6401 35.74 41.9401 36.94 40.7401L40.74 36.9401C42.3 35.3801 42.3 32.8401 40.74 31.2801L32.48 23.0201ZM18.36 22.1401L10.08 13.8801L13.86 10.0801L16.4 12.6201L14.04 15.0001L16.86 17.8201L19.24 15.4401L22.14 18.3401L18.36 22.1401ZM34.12 37.9201L25.86 29.6601L29.66 25.8601L32.56 28.7601L30.18 31.1401L33 33.9601L35.38 31.5801L37.92 34.1201L34.12 37.9201Z"
                        fill="#2B9DE8"
                      />
                      <path
                        d="M41.42 14.08C42.2 13.3 42.2 12.04 41.42 11.26L36.74 6.57998C35.8 5.63998 34.5 5.99998 33.92 6.57998L30.26 10.24L37.76 17.74L41.42 14.08Z"
                        fill="#2B9DE8"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_1219_1609">
                        <rect width="48" height="48" fill="white" />
                      </clipPath>
                    </defs>
                  </svg>
                </span>
              </h1>
            </div>
          </div>
          <div className="flex justify-center items-center  w-5/12 ml-60">
            <div>
              <p className="text-black text-body2">
                I am an engineer turned self-taught designer who is passionate
                in HCI & transforming ideas into realities.
              </p>
              <p className="text-black text-body2  mt-6">
                I specializes in creating higly interactable prototypes,
                wireframing, Information architecture and UI design.
              </p>
              <p className="text-black text-body2  mt-6">
                Currently looking for new opportunities in NCR region or remote
                as a Product designer.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FEEL ALIVE */}
      <div className="bg-bgBlack">
        {/* HERO SECTION */}
        <section
          className={`${DEFAULT_MARGIN} mx-auto flex pt-56 pb-40 items-center`}
        >
          <div className="">
            <Image
              src="/images/feelAlive.png"
              width={421.55}
              height={369.52}
              alt="hero"
            />
          </div>
          <div className="w-5/12 text-textWhite ml-28">
            <h1 className="text-heading1 font-karla mb-6">
              My Source of Vitality
            </h1>

            <p className="text-body2 mt-6">
              I have a deep love for travel, a strong connection to music, a
              penchant for bending the rules now and then, a genuine passion for
              video games, a true appreciation for good food, a knack for
              creating illustrations, and the occasional joy of playing the
              piano.
            </p>
          </div>
        </section>
      </div>
    </>
  );
};

export default About;
