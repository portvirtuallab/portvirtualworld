/* Port registry: drives the home cards, the comparison table, the port switcher
   and the corridor builder. Add a port here and create its folder. */
const PORTS = [
  { slug:"barcelona", name:"Barcelona", region:"Western Mediterranean · Spain", tagline:"Mediterranean Gateway to Europe",
    image:"image/card-barcelona.jpg", pos:"center 55%", status:["Live","ok"],
    stats:[["~500","Community organisations"],["30+","Specialised terminals"],["3.7M","TEU · 2025"]],
    compare:{ tonnes:"69.5M (2025)", pax:"5.8M (2025)", rail:"10% of containers (2024)" } },
  { slug:"palermo", name:"Palermo", region:"Central Mediterranean · Italy", tagline:"The Crossroads of the Mediterranean",
    image:"image/card-palermo.jpg", pos:"center 45%", status:["Live","ok"],
    stats:[["—","Member companies"],["7","Terminals mapped"],["6,741","TEU · 2025"]],
    compare:{ tonnes:"7.95M (2025)", pax:"2.65M (2025)", rail:null } },
  { slug:"civitavecchia", name:"Civitavecchia", region:"Tyrrhenian Sea · Italy", tagline:"The Port of Emperors",
    image:"image/card-civitavecchia.jpg", pos:"center 42%", status:["Pilot","info"],
    stats:[["—","Member companies"],["—","Terminal operators"],["114,662","TEU · 2025"]],
    compare:{ tonnes:"8,125,234 (2025)", pax:"5,105,809 (2025)", rail:null } },
  { slug:"rotterdam", name:"Rotterdam", region:"North Sea · Netherlands", tagline:"Europe's Smart Logistics Hub",
    image:"image/card-rotterdam.jpg", pos:"center 58%", status:["Data pending","warn"],
    stats:[["700+","Member companies"],["8","Terminal types mapped"],["14.2M","TEU · 2025"]],
    compare:{ tonnes:"428.4M (2025)", pax:"~500K cruise (2025)", rail:"~11% of containers (2022)" } },
  { slug:"genoa", name:"Genoa", region:"Ligurian Sea · Italy", tagline:"The reference community for the metamodel",
    image:"image/card-genoa.jpg", pos:"center 58%", status:["In development","warn"],
    stats:[["—","Member companies"],["14","Terminals mapped"],["2.4M","TEU · 2025"]],
    compare:{ tonnes:null, pax:"3.88M (2025)", rail:null } }
];
