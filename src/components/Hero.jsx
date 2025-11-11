import { useEffect } from "react";
import heroImg from "../assets/images/hero-bg.png";
import facebookIcon from "../assets/images/Vector.png";
import instagramIcon from "../assets/images/mentors-group.png";
import searchIcon from "../assets/images/el_search-alt.png";

export default function Hero() {
  useEffect(() => {
    function updateScale() {
      const baseWidth = 1440;
      const currentWidth = window.innerWidth;
      const scale = Math.min(currentWidth / baseWidth, 1);
      document.documentElement.style.setProperty("--hero-scale", scale);
    }
    updateScale();
    window.addEventListener("resize", updateScale);
    return () => window.removeEventListener("resize", updateScale);
  }, []);

  return (
    <section
      className="flex justify-center items-start relative w-full overflow-hidden"
      style={{
        transformOrigin: "top center",
        transform: "scale(var(--hero-scale, 1))",
      }}
    >
      <div
        className="relative max-w-[1200px] mt-10 rounded-[8px] shadow-[0_8px_20px_rgba(0,0,0,0.08)] bg-white overflow-hidden"
        style={{ width: "100%", height: "auto" }}
      >
        {/* --- Фон --- */}
        <img
          src={heroImg}
          alt="Hero background"
          className="w-full h-[600px] object-cover"
        />

        {/* --- Градиент поверх фото --- */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent z-10" />

        {/* --- Основной текстовый блок --- */}
        <div className="absolute top-[40px] left-[140px] text-[#0B0F1A] z-20 max-w-[480px] sm:left-[40px] sm:top-[60px]">
          <h1 className="font-['Poppins'] font-semibold text-[34px] leading-[100%] mb-4 tracking-[0.01em] sm:text-[28px] xs:text-[22px]">
            Really <br />
            Cool Websites <br />
            From App To Match
          </h1>

          <p className="font-['Poppins'] font-normal text-[14px] leading-[130%] mb-6 text-[#0B0F1A]/90 sm:text-[13px] xs:text-[12px]">
            Consistent Support. Opportunity. Access to <br /> Resources.
          </p>

          <button
            className="bg-[#35388E] font-['Poppins'] font-semibold text-[14px] leading-[100%] tracking-[0.1em] uppercase rounded-[10px] shadow-md hover:bg-[#2E317A] transition-all"
            style={{
              width: "185px",
              height: "41px",
              color: "#FFFFFF",
              marginTop: "20px",
            }}
          >
            Learn More
          </button>
        </div>

        {/* --- Линии и иконки справа --- */}
        <div
          className="absolute z-[120] sm:hidden"
          style={{ right: "80px", bottom: "190px" }}
        >
          <div
            className="bg-[#FFFFFF]"
            style={{
              width: "160px",
              height: "1px",
              marginBottom: "12px",
              position: "relative",
              top: "158px",
              left: "70px",
              transform: "translateY(1px)",
            }}
          ></div>

          <div className="flex flex-col items-center">
            <div
              className="bg-[#DADADA]"
              style={{
                width: "1.5px",
                height: "95px",
                position: "relative",
                top: "146px",
                left: "150px",
              }}
            ></div>

            <div
              className="flex flex-col items-center gap-[8px] py-[6px] opacity-90"
              style={{
                position: "relative",
                top: "160px",
                left: "150px",
              }}
            >
              <a href="#" aria-label="Facebook">
                <img
                  src={facebookIcon}
                  alt="facebook"
                  className="w-[14px] h-[14px] object-contain hover:opacity-100 transition-all duration-200"
                  style={{ transform: "translateY(1px)" }}
                />
              </a>

              <a href="#" aria-label="Instagram">
                <img
                  src={instagramIcon}
                  alt="instagram"
                  className="w-[14px] h-[14px] object-contain hover:opacity-100 transition-all duration-200"
                  style={{ transform: "translateY(1px)" }}
                />
              </a>
            </div>

            <div
              className="bg-[#DADADA]"
              style={{
                width: "1.5px",
                height: "70px",
                position: "relative",
                top: "170px",
                left: "150px",
              }}
            ></div>
          </div>
        </div>

        {/* --- Белая карточка поверх фото --- */}
        <div
          className="absolute bg-white z-[200] flex flex-col justify-between sm:relative sm:mt-[40px] sm:mx-auto sm:w-[90%]"
          style={{
            width: "450px",
            height: "200px",
            top: "360px",
            right: "20px",
            borderRadius: "10px",
            boxShadow: "10px 10px 20px 0px #00000026",
            padding: "10px 30px 20px 30px",
            backgroundColor: "#FFFFFF",
          }}
        >
          <h3
            className="font-['Poppins'] text-[#0B0F1A]"
            style={{
              fontWeight: 600,
              fontSize: "24px",
              lineHeight: "100%",
              marginBottom: "6px",
            }}
          >
            About App To Match <br /> Apps and Websites
          </h3>

          <p
            className="font-['Poppins'] text-[#5C5F6A]"
            style={{
              fontWeight: 400,
              fontSize: "12px",
              lineHeight: "150%",
              marginBottom: "16px",
            }}
          >
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem
            ipsum dolor sit amet, consectetur adipiscing elit.
          </p>

          <div
            className="relative flex items-center"
            style={{
              width: "380px",
              height: "51px",
              borderRadius: "100px",
              background:
                "linear-gradient(90deg, rgba(192,188,188,0.6) 0%, rgba(161,161,161,0.3) 70%, rgba(255,255,255,0.05) 100%)",
              overflow: "hidden",
            }}
          >
            <select
              className="font-['Poppins'] text-[10px] text-[#0B0F1A] font-normal w-[46%] pl-[24px] bg-transparent outline-none border-none appearance-none"
              defaultValue="Virtual Mentorships Network"
            >
              <option>Virtual Mentorships Network</option>
            </select>

            <div
              style={{
                width: "8px",
                height: "51px",
                backgroundColor: "#FFFCFC",
              }}
            ></div>

            <input
              type="text"
              placeholder="What do you need help with?"
              className="font-['Poppins'] text-[8px] text-[#5C5F6A] bg-transparent flex-grow pl-[16px] outline-none border-none placeholder:text-[#5C5F6A]"
            />

            <button
              className="absolute flex items-center justify-center bg-transparent hover:scale-105 transition-all focus:outline-none border-none"
              style={{
                width: "48px",
                height: "48px",
                right: "8px",
                top: "0px",
                outline: "none",
                border: "none",
                boxShadow: "none",
              }}
            >
              <img
                src={searchIcon}
                alt="search"
                className="w-[34px] h-[34px]"
                style={{
                  filter: "invert(0)",
                  transform: "translateY(-3px)",
                }}
              />
            </button>
          </div>
        </div>

        {/* --- Блок “We are here” --- */}
        <div className="absolute left-[-8px] top-[170px] flex flex-col items-center z-30 sm:hidden">
          <div className="flex flex-col items-center gap-[5px] mb-[200px]">
            <div className="w-[18px] h-[2.5px] bg-[#0B0F1A]/90 rounded-full"></div>
            <div className="w-[18px] h-[2.5px] bg-[#0B0F1A]/90 rounded-full"></div>
          </div>

          <p
            className="-rotate-90 text-[14px] leading-[100%] tracking-normal text-[#0B0F1A] font-['Poppins']"
            style={{ fontWeight: 600, marginTop: "90px" }}
          >
            We are here.
          </p>
        </div>
      </div>
    </section>
  );
}
