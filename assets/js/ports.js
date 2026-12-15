/* Port registry: drives the home cards, the comparison table, the port switcher
   and the corridor builder. Add a port here and create its folder. */
const PORTS = [
  { slug:"barcelona", name:"Barcelona", region:"Western Mediterranean · Spain", tagline:"Mediterranean Gateway to Europe",
    image:"image/card-barcelona.jpg", pos:"center 55%", status:["Live","ok"],
    stats:[["31","Mapped members"],["10","Terminals"],["3.73M","TEU · 2025"]],
    compare:{ tonnes:"70M", pax:"5.4M", rail:"12% of containers" } },
  { slug:"palermo", name:"Palermo", region:"Central Mediterranean · Italy", tagline:"The Crossroads of the Mediterranean",
    image:"image/card-palermo.jpg", pos:"center 45%", status:["Live","ok"],
    stats:[["27","Mapped members"],["8","Terminals"],["620K","TEU · PVW dataset"]],
    compare:{ tonnes:"6.2M", pax:"5.8M", rail:"Under 5%" } },
  { slug:"civitavecchia", name:"Civitavecchia", region:"Tyrrhenian Sea · Italy", tagline:"The Port of Emperors",
    image:"image/card-civitavecchia.jpg", pos:"center 42%", status:["Pilot","info"],
    stats:[["6","Mapped members"],["6","Terminals"],["114.7K","TEU · 2025"]],
    compare:{ tonnes:"8.13M (2025)", pax:"5.11M (2025)", rail:null } },
  { slug:"rotterdam", name:"Rotterdam", region:"North Sea · Netherlands", tagline:"Europe's Smart Logistics Hub",
    image:"image/card-rotterdam.jpg", pos:"center 58%", status:["Data pending","warn"],
    stats:[["—","Mapped members"],["8","Terminals"],["14.25M","TEU · 2025"]],
    compare:{ tonnes:"428.4M (2025)", pax:null, rail:"~10% of containers (2023)" } },
  { slug:"genoa", name:"Genoa", region:"Ligurian Sea · Italy", tagline:"The reference community for the metamodel",
    image:"image/card-genoa.jpg", pos:"center 58%", status:["In development","warn"],
    stats:[["—","Mapped members"],["14","Terminals"],["2.4M","TEU · 2025"]],
    compare:{ tonnes:null, pax:null, rail:null } }
];
