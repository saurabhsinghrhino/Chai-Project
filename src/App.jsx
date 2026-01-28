import {
  Coffee,
  Sprout,
  Timer,
  Instagram,
  Linkedin,
  Twitter,
} from "lucide-react";

export default function LandingPage() {
  return (
    <section className="min-h-screen bg-[url(./assets/bg-chai.png)] bg-cover bg-top bg-no-repeat">
      <div className="max-w-7xl mx-auto px-6 py-24 flex flex-col lg:flex-row items-center gap-16">
        <div className="flex-1 text-center lg:text-left">
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-serif text-[#4a2c12] leading-tight">
            Brew <i>the</i>
            <br />
            <span className="font-bold bg-gradient-to-r from-[#c89b3c] to-[#b88a2e] bg-clip-text text-transparent">
              Royal Tradition
            </span>
          </h1>

          <p className="mt-8 text-base sm:text-lg text-[#5c3a1e] max-w-xl mx-auto lg:mx-0">
            Premium instant chai premix inspired by royal Indian households.
            Experience the authentic flavors of tradition in every sip.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 max-w-md mx-auto lg:mx-0">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg border border-[#caa46a] bg-white/80 focus:ring-2 focus:ring-[#c89b3c] outline-none"
            />
            <button className="px-6 py-3 bg-[#c89b3c] text-white rounded-lg font-semibold hover:bg-[#b88a2e] transition">
              Notify Me
            </button>
          </div>

          <div className="mt-6 inline-block bg-white/80 px-5 py-2 rounded-full text-sm text-[#6b3e1e] shadow">
            🚀 Launching Soon • 2026
          </div>
        </div>

        <div className="flex-1 flex justify-center">
          <img
            src="https://imgs.search.brave.com/lU0sSc0ULaaa15tsRCrb0_RBte7rf_R3WryLETHaZxo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9maWxl/LmFpcXVpY2tkcmF3/LmNvbS9pbWdjb21w/cmVzc2VkL2ltZy9j/b21wcmVzc2VkX2Mw/OTBiZjM4NTY2OTAz/YTYyMGY2Y2IxZmRj/YmFkZTI4LndlYnA"
            alt="Royal chai"
            className="max-w-[280px] sm:max-w-sm md:max-w-md lg:max-w-lg drop-shadow-2xl"
          />
        </div>
      </div>
      \
      <div className="py-20 px-6">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-serif text-[#4a2c12]">
            Rooted in Royal Indian Tradition
          </h2>
          <p className="mt-6 text-base sm:text-lg text-[#5c3a1e]">
            Chai Culture brings the richness of traditional Indian tea
            ceremonies into a modern, effortless experience — crafted with
            authenticity, warmth, and elegance.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
          <FeatureCard
            icon={<Coffee size={30} />}
            title="Authentic Royal Taste"
            text="Experience the rich, regal flavors of India in every sip."
          />
          <FeatureCard
            icon={<Sprout size={30} />}
            title="Premium Ingredients"
            text="Only the finest spices and teas, blended to perfection."
          />
          <FeatureCard
            icon={<Timer size={30} />}
            title="Ready in Seconds"
            text="Enjoy authentic chai quickly and effortlessly."
          />
        </div>
      </div>
      <footer className="py-20 px-6 text-center">
        <h3 className="text-2xl sm:text-4xl font-serif text-[#4a2c12]">
          Thanks For Visiting Our Website
        </h3>
        <p className="mt-3 text-lg text-[#5c3a1e]">
          Kindly share your experience
        </p>

        <div className="mt-8 flex justify-center gap-6">
          <SocialIcon icon={<Instagram />} />
          <SocialIcon icon={<Linkedin />} />
          <SocialIcon icon={<Twitter />} />
        </div>

        <p className="mt-10 text-[#c67f44]">
          © 2026 Chai Culture. All rights reserved
        </p>
      </footer>
    </section>
  );
}

function FeatureCard({ icon, title, text }) {
  return (
    <div className="bg-white/70 backdrop-blur-md p-6 rounded-2xl text-center flex flex-col items-center gap-4 border border-[#d6b27c] shadow-[0_20px_40px_rgba(180,120,50,0.35)] hover:scale-105 transition">
      <div className="bg-[#f5e2c6] p-4 rounded-full shadow-md text-[#a25d20]">
        {icon}
      </div>
      <h4 className="text-xl font-serif text-[#4a2c12] font-semibold">
        {title}
      </h4>
      <p className="text-sm text-[#5c3a1e]">{text}</p>
    </div>
  );
}

function SocialIcon({ icon }) {
  return (
    <div className="bg-[#f5e2c6] p-4 rounded-full shadow-md text-[#a25d20] hover:scale-110 transition">
      {icon}
    </div>
  );
}
