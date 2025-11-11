// 🖼 Імпорти зображень
import mentorDesk from "../assets/images/mentor-at-desk.png";
import mentorStanding from "../assets/images/mentor-standing.png";

export default function Mentors() {
  return (
    <section
      className="
        relative 
        max-w-[1100px] 
        mx-auto 
        mt-[100px] 
        flex 
        gap-[80px] 
        items-start 
        lg:flex-row 
        md:flex-col 
        md:items-center 
        md:gap-[40px]
        sm:gap-[20px]
      "
      style={{ fontFamily: "Poppins, sans-serif" }}
    >
      {/* --- Декоративні лінії зліва --- */}
      <div
        className="absolute flex flex-col items-center justify-between hidden md:hidden lg:flex"
        style={{
          width: "20px",
          height: "12px",
          top: "250px",
          left: "-55px",
          opacity: 1,
          transform: "rotate(0deg)",
          zIndex: 30,
        }}
      >
        <div
          className="rounded-full"
          style={{
            width: "20px",
            height: "3.2px",
            backgroundColor: "#0B0F1A",
          }}
        ></div>

        <div
          className="rounded-full"
          style={{
            width: "20px",
            height: "3.4px",
            backgroundColor: "#0B0F1A",
          }}
        ></div>
      </div>

      {/* --- Ліва колонка --- */}
      <div
        className="
          flex 
          flex-col 
          items-start 
          relative 
          ml-[10px] 
          min-w-[260px] 
          md:min-w-[220px] 
          sm:ml-0 
          sm:items-center
        "
        style={{
          transform: "translateY(-60px)",
          transition: "transform 0.3s ease",
        }}
      >
        {/* Programs */}
        <p
          className="
            font-['Poppins'] 
            font-semibold 
            text-[42px] 
            leading-[100%] 
            text-transparent 
            absolute 
            -top-[80px]
            sm:relative
            sm:top-0
            sm:text-[28px]
            sm:mb-[10px]
          "
          style={{
            WebkitTextStroke: "1.3px rgba(11, 15, 26, 0.25)",
            clipPath: "inset(45% 0 0 0)",
            top: "-125px",
          }}
        >
          Programs
        </p>

        {/* Mentor Center */}
        <div className="relative flex flex-col items-start mt-[40px] mb-[55px] sm:items-center sm:mt-[10px] sm:mb-[20px]">
          <div className="relative flex items-center">
            <h2 className="font-['Poppins'] font-semibold text-[40px] leading-[100%] text-[#0B0F1A] relative z-[2] sm:text-[26px]">
              Mentor Center
            </h2>

            {/* Напівпрозоре коло + Explore */}
            <div
              className="absolute rounded-full flex items-center justify-center sm:hidden"
              style={{
                width: "89px",
                height: "84px",
                top: "27px",
                left: "43px",
                backgroundColor: "#000AFF99",
                opacity: 0.4,
                border: "1px solid #000AFF99",
                zIndex: 1,
              }}
            >
              <span
                style={{
                  fontFamily: "Poppins",
                  fontWeight: 500,
                  fontSize: "12px",
                  color: "#000AFF80",
                  transform: "translateY(16px)",
                }}
              >
                Explore
              </span>
            </div>
          </div>

          {/* Точка */}
          <div
            className="w-[6px] h-[6px] bg-[#0B0F1A] rounded-full mt-[14px] sm:hidden"
            style={{ marginLeft: "135px" }}
          />
        </div>

        {/* Contact Us & Directory */}
        <div className="flex flex-col gap-[36px] sm:gap-[20px] sm:items-center">
          <p
            className="font-['Poppins'] font-semibold text-[42px] leading-[100%] text-transparent sm:text-[28px]"
            style={{ WebkitTextStroke: "1.3px rgba(11, 15, 26, 0.25)" }}
          >
            Contact Us
          </p>
          <p
            className="font-['Poppins'] font-semibold text-[42px] leading-[100%] text-transparent sm:text-[28px]"
            style={{ WebkitTextStroke: "1.3px rgba(11, 15, 26, 0.25)" }}
          >
            Directory
          </p>
        </div>
      </div>

      {/* --- Права колонка --- */}
      <div
        className="
          flex 
          flex-col 
          relative 
          right-[-190px] 
          max-w-[680px] 
          md:right-0 
          sm:items-center 
          sm:max-w-full 
          sm:px-[20px]
        "
      >
        {/* Текстовий блок */}
        <div className="border-t border-[#EDEDED] pt-[25px] sm:text-center sm:pt-[15px]">
          <h3 className="text-[20px] font-semibold text-[#0B0F1A] mb-[10px] sm:text-[18px]">
            Education By A Mentor
          </h3>
          <p className="text-[13px] text-[#5C5F6A] leading-[160%] mb-[18px] max-w-[640px] sm:text-[12px] sm:leading-[150%]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque
            accumsan mauris, sed vehicula lacus tincidunt sit amet. Praesent
            fermentum nisl at orci pharetra, a tincidunt odio ultricies. Fusce at
            ligula nec nunc volutpat semper et non arcu. Proin vitae suscipit quam,
            et venenatis purus.
          </p>

          {/* Кнопки ← → */}
          <div className="flex gap-[8px] mb-[30px] justify-start sm:justify-center">
            <button className="w-[22px] h-[22px] rounded-full border border-[#0B0F1A]/40 text-[#0B0F1A] flex items-center justify-center text-[10px]">
              ←
            </button>
            <button className="w-[22px] h-[22px] rounded-full border border-[#0B0F1A]/40 text-[#0B0F1A] flex items-center justify-center text-[10px]">
              →
            </button>
          </div>
        </div>

        {/* Фото */}
        <div
          className="
            flex 
            items-end 
            gap-[18px] 
            mt-[20px] 
            sm:flex-col 
            sm:items-center 
            sm:gap-[12px]
          "
        >
          <img
            src={mentorDesk}
            alt="Mentor at desk"
            className="w-[355px] h-[205px] object-cover sm:w-[80%] sm:h-auto"
          />
          <img
            src={mentorStanding}
            alt="Mentor standing"
            className="w-[235px] h-[260px] object-cover sm:w-[70%] sm:h-auto"
          />
        </div>
      </div>
    </section>
  );
}
