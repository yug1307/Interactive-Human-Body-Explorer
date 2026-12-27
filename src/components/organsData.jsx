
const organs = [
  {
    id: 1,
    imgSrc: "/images/brain.png",
    name: "Brain",
    system: "Nervous System",
    weight: "Approx. 1.3–1.4 kg",
    location: "Inside the skull",
    function: "Controls thoughts, memory, emotions, movement, and body activities.",
    facts: "The brain contains approximately 86 billion neurons.",
    description:
      "The control center of the human body that processes information and coordinates almost every activity."
  },
  {
    id: 2,
    imgSrc: "/images/heart.png",
    name: "Heart",
    system: "Circulatory System",
    weight: "Approx. 250–350 g",
    location: "Chest, slightly left of center",
    function: "Pumps blood throughout the body.",
    facts: "The heart beats around 100,000 times per day on average.",
    description:
      "A muscular organ that continuously pumps oxygen-rich blood and nutrients to different parts of the body."
  },
  {
    id: 3,
    imgSrc: "/images/lungs.png",
    name: "Lungs",
    system: "Respiratory System",
    weight: "Varies by individual",
    location: "Inside the chest",
    function: "Take in oxygen and remove carbon dioxide.",
    facts: "The right lung has three lobes, while the left lung has two.",
    description:
      "A pair of respiratory organs that help us breathe by exchanging oxygen and carbon dioxide."
  },
  {
    id: 4,
    imgSrc: "/images/liver.png",
    name: "Liver",
    system: "Digestive System",
    weight: "Approx. 1.4–1.8 kg",
    location: "Upper right abdomen",
    function: "Processes nutrients, produces bile, and removes harmful substances.",
    facts: "The liver can regenerate a significant amount of its lost tissue.",
    description:
      "The largest internal organ that performs several important functions related to digestion, metabolism, and detoxification."
  },
  {
    id: 5,
    imgSrc: "/images/stomach.png",
    name: "Stomach",
    system: "Digestive System",
    weight: "Varies by individual",
    location: "Upper left abdomen",
    function: "Mixes food with digestive juices and helps break it down.",
    facts: "The stomach produces gastric acid to help digest food.",
    description:
      "A muscular organ that stores food temporarily and breaks it down before it moves into the small intestine."
  },
  {
    id: 6,
    imgSrc: "/images/kidneys.png",
    name: "Kidneys",
    system: "Urinary System",
    weight: "Approx. 125–175 g each",
    location: "Back of the upper abdomen",
    function: "Filter blood and produce urine.",
    facts: "Each kidney contains approximately one million nephrons.",
    description:
      "A pair of bean-shaped organs that remove waste products, balance fluids, and regulate minerals in the body."
  },
  {
    id: 7,
    imgSrc: "/images/small-intestine.png",
    name: "Small Intestine",
    system: "Digestive System",
    weight: "Varies by individual",
    location: "Central abdomen",
    function: "Digests food and absorbs nutrients.",
    facts: "The small intestine is approximately 6 metres long in adults.",
    description:
      "A long, coiled digestive organ where most nutrient absorption takes place."
  },
  {
    id: 8,
    imgSrc: "/images/large-intestine.png",
    name: "Large Intestine",
    system: "Digestive System",
    weight: "Varies by individual",
    location: "Around the small intestine",
    function: "Absorbs water and forms solid waste.",
    facts: "The large intestine is approximately 1.5 metres long in adults.",
    description:
      "The final major section of the digestive tract that absorbs water and helps eliminate waste."
  },
  {
    id: 9,
    imgSrc: "/images/pancreas.png",
    name: "Pancreas",
    system: "Endocrine & Digestive Systems",
    weight: "Approx. 70–100 g",
    location: "Behind the stomach",
    function: "Produces digestive enzymes and hormones such as insulin.",
    facts: "Insulin helps regulate blood sugar levels.",
    description:
      "An important gland that supports digestion and controls blood glucose levels."
  },
  {
    id: 10,
    imgSrc: "/images/spleen.png",
    name: "Spleen",
    system: "Lymphatic System",
    weight: "Approx. 150 g",
    location: "Upper left abdomen",
    function: "Filters blood and supports immune defense.",
    facts: "The spleen helps remove old and damaged red blood cells.",
    description:
      "An organ that filters blood, recycles blood cells, and helps the body fight infections."
  },
  {
    id: 11,
    imgSrc: "/images/bladder.png",
    name: "Urinary Bladder",
    system: "Urinary System",
    weight: "Varies by individual",
    location: "Lower pelvis",
    function: "Stores urine before it leaves the body.",
    facts: "The bladder expands as it fills with urine.",
    description:
      "A hollow muscular organ that temporarily stores urine produced by the kidneys."
  },
  {
    id: 12,
    imgSrc: "/images/skin.png",
    name: "Skin",
    system: "Integumentary System",
    weight: "Varies by individual",
    location: "Covers the entire body",
    function: "Protects the body and helps regulate temperature.",
    facts: "Skin is the largest organ of the human body.",
    description:
      "The body's outer protective covering that prevents water loss, senses the environment, and helps control body temperature."
  }
]

const OrgansData = () => {
  return (  
    <section className="relative overflow-hidden bg-[#080d1d] px-5 py-16 md:px-10 lg:px-16">

      {/* Background Effect */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-teal-600/10 blur-[100px]" />

      {/* Section Heading */}
      <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.35em] text-teal-400">
            Discover the human body
          </p>

          <h2 className="text-3xl font-black tracking-tight text-white md:text-5xl">
            Explore the organs
          </h2>
        </div>

        <p className="max-w-md text-sm leading-6 text-slate-400">
          Discover the amazing organs that keep our body alive.
          Explore their functions, locations, and fascinating facts.
        </p>
      </div>

      {/* Organs Grid */}
      <div className="relative z-10 mx-auto grid max-w-8xl grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {organs.map((organ) => (

          <div key={organ.id}
            className="group rounded-xl border-2 border-teal-500/40 bg-[#111a2e] p-4 text-white transition-all 
            duration-300 hover:-translate-y-2 hover:border-teal-400 hover:shadow-xl hover:shadow-teal-500/10">

            {/* Organ Image */}
            <div className="mb-4 flex h-64 items-center justify-center overflow-hidden rounded-lg bg-[#18243b] sm:h-72 lg:h-[35vh]">
              <img src={organ.imgSrc} alt={organ.name} className="h-full w-full object-contain p-3 transition-transform duration-500 group-hover:scale-110"/>
            </div> 

            {/* Organ Name */}
            <h2 className="mb-2 text-2xl font-bold text-teal-300">
              {organ.name}
            </h2>

            {/* Organ Information */}
            <div className="space-y-2 text-sm text-slate-300">
              <div>
                <span className="font-semibold text-white">System:</span>{" "}
                {organ.system}
              </div>

              <div>
                <span className="font-semibold text-white">Location:</span>{" "}
                {organ.location}
              </div>

              <div>
                <span className="font-semibold text-white">Weight:</span>{" "}
                {organ.weight}
              </div>

              <div>
                <span className="font-semibold text-white">Function:</span>{" "}
                {organ.function}
              </div>

              <div className="border-t border-slate-700 pt-3">
                <span className="font-semibold text-amber-400">
                  Did You Know?
                </span>

                <p className="mt-1 leading-6 text-slate-400">
                  {organ.facts}
                </p>
              </div>
            </div>

            {/* Description */}
            <p className="mt-4 border-t border-slate-700 pt-3 text-sm leading-6 text-slate-400">
              {organ.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default OrgansData