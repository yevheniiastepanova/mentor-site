import Header from "./components/Header";
import Hero from "./components/Hero";
import Mentors from "./components/Mentors";
import Footer from "./components/Footer";
import Stats from "./components/Stats";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col font-['Inter'] bg-white text-[#0B0F1A]">
      {/* --- Header --- */}
      <Header />

      <main className="flex-grow">
        {/* --- Hero Section --- */}
        <Hero />

        {/* --- Em. Section --- */}
        <section
          className="
            text-center 
            bg-[#FFFFFF] 
            mx-auto 
            max-w-[800px]
            px-6 
            sm:max-w-[90%] 
            md:max-w-[600px]
          "
          style={{
            paddingTop: "110px",
            paddingBottom: "120px",
          }}
        >
          {/* Заголовок Em. */}
          <h2
            style={{
              fontFamily: "Poppins, sans-serif",
              fontWeight: 700,
              fontSize: "24px",
              lineHeight: "100%",
              color: "#0B0F1A",
              marginBottom: "42px",
            }}
          >
            Em<span>.</span>
          </h2>

          {/* Описание */}
          <p
            style={{
              fontFamily: "'Roboto Slab', serif",
              fontWeight: 300,
              fontSize: "20px",
              lineHeight: "100%",
              letterSpacing: "0",
              textAlign: "center",
              color: "#0B0F1A",
              marginTop: "12px",
              opacity: 0.9,
              width: "760px",
              maxWidth: "100%", // ✅ добавлено, чтобы текст не вылазил
              marginLeft: "auto",
              marginRight: "auto",
            }}
          >
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Dolore
            magna aliqua.
          </p>

          {/* Кнопка */}
          <button
            className="
              bg-[#35388E] 
              font-['Poppins'] 
              font-semibold 
              text-[14px] 
              leading-[100%] 
              tracking-[0.1em]
              uppercase 
              rounded-[10px] 
              shadow-md 
              hover:bg-[#2E317A] 
              transition-all
            "
            style={{
              width: "185px",
              height: "41px",
              marginTop: "32px",
              color: "#FFFFFF", // ✅ текст остался белым
              zIndex: 50,
              position: "relative",
            }}
          >
            Explore
          </button>
        </section>

        {/* --- Mentors Section --- */}
        <Mentors />

        {/* --- Stats Section --- */}
        <Stats />
      </main>

      {/* --- Footer --- */}
      <Footer />
    </div>
  );
}
