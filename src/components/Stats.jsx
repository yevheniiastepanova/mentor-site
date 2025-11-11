// 🖼 Import images
import imgHands from "../assets/images/hands.png";        // руки
import imgGirls from "../assets/images/meetups.png";      // девушки
import imgBW from "../assets/images/attendees.png";       // черно-белое фото

export default function Stats() {
  return (
    <section
      className="
        relative 
        max-w-[1100px] 
        mx-auto 
        mt-[220px] 
        mb-[160px] 
        flex 
        flex-col 
        items-center 
        overflow-visible
        md:mt-[160px]
        sm:mt-[100px]
      "
      style={{ fontFamily: "Poppins, sans-serif", backgroundColor: "transparent" }}
    >
      {/* ВЕРХНИЙ БЛОК — девушки */}
      <div
        className="
          relative 
          flex 
          flex-col 
          items-center 
          text-center 
          mb-[120px] 
          translate-x-[60px] 
          translate-y-[160px]
          md:translate-x-0 
          md:translate-y-[100px]
          sm:translate-y-[60px]
          sm:mb-[60px]
        "
      >
        {/* Паттерн под фото */}
        <div
          className="absolute -bottom-[-15px] -right-[100px] grid grid-cols-10 gap-[6px] opacity-25 z-[1] hidden sm:hidden md:grid"
          style={{ width: "263px", height: "218px" }}
        >
          {[...Array(100)].map((_, i) => (
            <div key={i} className="w-[6px] h-[6px] bg-[#35388E] rounded-full" />
          ))}
        </div>

        {/* Фото девушек */}
        <img
          src={imgGirls}
          alt="D&I Meetups Held"
          className="relative z-[2] rounded-[8px] object-cover"
          style={{
            width: "380px",
            maxWidth: "90%",
            height: "auto",
            filter: "drop-shadow(0px 10px 25px rgba(0,0,0,0.15))",
          }}
        />

        {/* Горизонтальная полоска справа */}
        <div className="absolute right-[-250px] top-[52%] w-[100px] h-[3px] bg-[#2E3890] opacity-60 z-[3] md:hidden"></div>
      </div>

      {/* Надпись сбоку (вертикально) */}
      <p
        className="
          absolute 
          left-[-65px] 
          top-[92%] 
          -rotate-90 
          text-[14px] 
          leading-[100%] 
          tracking-normal 
          text-[#0B0F1A] 
          font-['Poppins']
          md:hidden
        "
        style={{ fontWeight: 600 }}
      >
        We are here.
      </p>

      {/* НИЖНИЙ РЯД */}
      <div
        className="
          relative 
          flex 
          justify-center 
          items-start 
          w-full 
          gap-[160px] 
          bg-transparent 
          overflow-visible
          md:flex-wrap 
          md:gap-[60px] 
          md:justify-center
          sm:gap-[40px]
        "
      >
        {/* Левая фотография — руки */}
        <div
          className="
            relative 
            flex 
            flex-col 
            items-center 
            text-center 
            translate-x-[-60px]
            md:translate-x-0
          "
        >
          {/* Паттерн под фото */}
          <div
            className="absolute -bottom-[-10px] -right-[40px] grid grid-cols-10 gap-[6px] opacity-25 z-[1] hidden sm:hidden md:grid"
            style={{ width: "263px", height: "218px" }}
          >
            {[...Array(100)].map((_, i) => (
              <div key={i} className="w-[6px] h-[6px] bg-[#35388E] rounded-full" />
            ))}
          </div>

          {/* Цифра и подпись */}
          <p
            className="z-[3] mb-[4px]"
            style={{
              fontFamily: "Poppins",
              fontWeight: 400,
              fontSize: "40px",
              color: "#2E3890",
            }}
          >
            64
          </p>
          <p
            className="mb-[12px] z-[3]"
            style={{
              fontFamily: "Poppins",
              fontWeight: 500,
              fontSize: "14px",
              color: "#0B0F1A",
              opacity: 0.8,
            }}
          >
            D&I Meetups Held
          </p>

          <img
            src={imgHands}
            alt="Mentorship"
            className="relative z-[2] rounded-[8px] object-cover"
            style={{
              width: "380px",
              maxWidth: "90%",
              height: "auto",
              filter: "drop-shadow(0px 10px 25px rgba(0,0,0,0.15))",
            }}
          />
        </div>

        {/* Центр — 400 */}
        <div
          className="
            absolute 
            left-[52%] 
            top-[52%] 
            text-center 
            -translate-y-1/2 
            z-[5]
            md:static 
            md:translate-y-0 
            md:left-0
          "
        >
          <p
            style={{
              fontFamily: "Poppins",
              fontWeight: 400,
              fontSize: "40px",
              color: "#2E3890",
            }}
          >
            400
          </p>
          <p
            style={{
              fontFamily: "Poppins",
              fontWeight: 500,
              fontSize: "14px",
              color: "#0B0F1A",
              opacity: 0.8,
            }}
          >
            Attendees
          </p>
        </div>

        {/* Правая фотография — ч/б */}
        <div
          className="
            relative 
            flex 
            flex-col 
            items-center 
            text-center 
            translate-x-[210px]
            md:translate-x-0
          "
        >
          <div
            className="absolute -bottom-[-10px] -right-[40px] grid grid-cols-10 gap-[6px] opacity-25 z-[1] hidden sm:hidden md:grid"
            style={{ width: "263px", height: "218px" }}
          >
            {[...Array(100)].map((_, i) => (
              <div key={i} className="w-[6px] h-[6px] bg-[#35388E] rounded-full" />
            ))}
          </div>

          <p
            className="z-[3] mb-[4px]"
            style={{
              fontFamily: "Poppins",
              fontWeight: 400,
              fontSize: "40px",
              color: "#2E3890",
            }}
          >
            22
          </p>
          <p
            className="mb-[12px] z-[3]"
            style={{
              fontFamily: "Poppins",
              fontWeight: 500,
              fontSize: "14px",
              color: "#0B0F1A",
              opacity: 0.8,
            }}
          >
            Sponsors
          </p>

          <img
            src={imgBW}
            alt="Sponsors"
            className="relative z-[2] rounded-[8px] object-cover"
            style={{
              width: "380px",
              maxWidth: "90%",
              height: "auto",
              filter: "drop-shadow(0px 10px 25px rgba(0,0,0,0.15))",
            }}
          />
        </div>
      </div>
    </section>
  );
}
