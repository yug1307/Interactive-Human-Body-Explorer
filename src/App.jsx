import OrgansData from "./components/organsData"

function App() {

  return (
    <>
      <section>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700;900&family=Open+Sans:wght@300;400;500;600;700;800&display=swap');

          .roboto { font-family: 'Roboto', sans-serif; font-weight: 700; }
          .open-sans { font-family: 'Open Sans', sans-serif; font-weight: 400; }
          .nl:hover::after { transform: scaleX(1); }
        `}</style>

        {/* Hero Section */}
        <div className="human-body-hero relative overflow-hidden flex items-center min-h-[36.7vh] md:min-h-[100vh]">
          <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover">
            <source src="/images/humanbody.mp4" type="video/mp4" />
          </video>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 max-w-8xl mx-auto gap-5 p-8 md:p-12 lg:p-16">

            <div className="max-w-2xl">

              <div className="inline-flex items-center gap-2 bg-cyan-400/10 border border-cyan-400/20 rounded-full px-4 py-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />

                <span className="open-sans text-cyan-400 text-xs font-semibold tracking-widest uppercase">
                  HUMAN BODY EXPLORATION
                </span>
              </div>

              <div className="my-5">
                <h2 className="roboto text-cyan-400 text-2xl leading-relaxed">
                  Interactive Human Body Explorer – Discover the Amazing World Inside You.
                </h2>

                <p className="open-sans text-white my-3">
                  Explore the fascinating structure and functions of the human body through our interactive 
                  Human Body Explorer project. This educational IT project takes students on an exciting journey through the 
                  major organs, bones, muscles, and body systems. Discover how the brain controls our activities, how the heart
                  pumps blood, how the lungs help us breathe, and how the digestive system processes food. Learn about the skeletal, muscular,
                  nervous, respiratory, circulatory, and digestive systems through engaging visuals, interactive illustrations, and interesting facts.
                </p>

                <span className="roboto text-2xl font-bold text-cyan-400">
                  Explore Organs. Discover Systems. Understand Your Body.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <OrgansData />
    </>
  ) 
}

export default App
