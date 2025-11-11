export default function Header() {
  return (
    <header className="w-full border-b border-[#EAEAEA] bg-white">
      <div
        className="
          max-w-[1180px] 
          mx-auto 
          px-6 
          flex 
          items-center 
          justify-between 
          h-[70px]
          flex-wrap 
          md:flex-nowrap
        "
        style={{ fontFamily: "Poppins, sans-serif" }}
      >
        {/* --- Логотип --- */}
        <div
          className="text-[20px] text-[#0B0F1A] tracking-tight font-bold whitespace-nowrap"
          style={{ fontWeight: 700, lineHeight: "100%", letterSpacing: "0" }}
        >
          App.<span className="text-[#2A46F4]"></span>
        </div>

        {/* --- Навигация --- */}
        <nav
          className="
            flex 
            flex-1 
            justify-start 
            ml-[60px] 
            md:ml-[60px] 
            sm:ml-[20px] 
            max-[640px]:hidden
          "
        >
          <ul
            className="
              flex 
              items-center 
              gap-[55px] 
              list-none 
              text-[#0B0F1A] 
              flex-wrap
            "
          >
            {["Home", "About Us", "Directory", "Programs", "Contact Us"].map(
              (item, i) => (
                <li
                  key={i}
                  className="
                    text-[14px] 
                    font-medium 
                    cursor-pointer 
                    transition-colors 
                    hover:text-[#2A46F4]
                    whitespace-nowrap
                  "
                  style={{
                    fontWeight: 500,
                    lineHeight: "100%",
                    letterSpacing: "0",
                  }}
                >
                  {item}
                </li>
              )
            )}
          </ul>
        </nav>

        {/* --- Support Us --- */}
        <div
          className="
            text-[14px] 
            font-medium 
            text-[#0B0F1A] 
            cursor-pointer 
            transition-colors 
            hover:text-[#2A46F4]
            whitespace-nowrap
            mt-2 
            md:mt-0
          "
          style={{
            fontWeight: 500,
            lineHeight: "100%",
            letterSpacing: "0",
          }}
        >
          Support Us
        </div>

        {/* --- Мобильное меню-гамбургер --- */}
        <div className="hidden max-[640px]:flex flex-col gap-[4px] cursor-pointer">
          <div className="w-[20px] h-[2px] bg-[#0B0F1A] rounded-full"></div>
          <div className="w-[20px] h-[2px] bg-[#0B0F1A] rounded-full"></div>
          <div className="w-[20px] h-[2px] bg-[#0B0F1A] rounded-full"></div>
        </div>
      </div>
    </header>
  );
}
