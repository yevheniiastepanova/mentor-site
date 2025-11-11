import imgHands from "../assets/images/team.png";

export default function Footer() {
  return (
    <footer
      className="relative w-full flex justify-center items-center overflow-hidden bg-black"
      style={{
        height: "auto",
      }}
    >
      {/* --- Фото фиксированного размера --- */}
      <img
        src={imgHands}
        alt="Team"
        className="relative mx-auto block"
        style={{
          marginTop: "120px",
          width: "1550px",
          height: "auto",
          opacity: 0.6,
          maxWidth: "100%",
          transition: "opacity 0.3s ease-in-out",
          objectFit: "cover",
          objectPosition: "center center",
          transform: "none", // ❗ оставляем без смещения
        }}
      />

      {/* --- Полупрозрачный слой поверх (по центру, только над фото) --- */}
      <div
        className="absolute inset-0 z-[1] flex justify-center"
        style={{
          background: "transparent",
        }}
      >
        <div
          style={{
            width: "1100px",
            maxWidth: "90%",
            backgroundColor: "rgba(255,255,255,0.25)",
            height: "100%",
            position: "absolute",
          }}
        ></div>
      </div>

      {/* --- Контент поверх фото --- */}
      <div
        className="absolute inset-0 z-[2] flex justify-between items-center max-w-[1100px] w-full mx-auto px-[40px]"
        style={{
          flexWrap: "wrap", // ✅ чтобы на узких экранах не вылазило
        }}
      >
        {/* Левая часть — контакты */}
        <div
          className="text-left text-[#0B0F1A] leading-[80%] w-[40%]"
          style={{
            transform: "translateY(290px) translateX(-140px)", // ✅ твоя оригинальная позиция
            position: "relative",
            transformOrigin: "left bottom",
            minWidth: "280px",
          }}
        >
          <p
            className="text-[15px]"
            style={{
              fontWeight: 700,
            }}
          >
            Company Name Changed
          </p>

          <p className="text-[14px]">San Diego, CA</p>
          <p className="text-[14px]">(619) 689-8100</p>
          <p className="text-[14px]">loremipsum.dolor@gmail.com</p>
          <p className="text-[14px] opacity-80 mt-[8px]">
            Lorem ipsum dolor sit amet, consectetur.
          </p>
        </div>

        {/* Правая часть — Em. и подпись */}
        <div
          className="flex flex-col items-center justify-center w-[40%]"
          style={{
            transform: "translateY(-25px) translateX(-290px)", // ✅ оставляем как было
            minWidth: "300px",
          }}
        >
          <h2
            className="leading-[100%]"
            style={{
              fontFamily: "Poppins, sans-serif",
              fontWeight: 700,
              fontSize: "128px",
              lineHeight: "100%",
              letterSpacing: "0",
              color: "transparent",
              WebkitTextStroke: "1.3px rgba(11,15,26,0.8)",
            }}
          >
            Em<span style={{ WebkitTextStroke: "1.3px rgba(11,15,26,0.8)" }}>.</span>
          </h2>

          <p
            className="text-[14px] leading-[100%] tracking-normal text-[#0B0F1A] font-['Poppins'] mt-[-115px]"
            style={{
              fontWeight: 600,
              opacity: 0.85,
            }}
          >
            we are here
          </p>
        </div>
      </div>
    </footer>
  );
}
