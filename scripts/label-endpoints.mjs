import fs from "node:fs"

const csvPath = "data/routes.csv"
const raw = fs.readFileSync(csvPath, "utf8")
const crlf = raw.includes("\r\n")
const lines = raw.replace(/^\uFEFF/, "").split(/\r?\n/).filter((l) => l !== "")
const header = lines[0].split(",")

const IDX = Object.fromEntries(header.map((h, i) => [h, i]))

const START = {
  "kl-kls-pj-01": "KL Sentral Bus Terminal",
  "kl-kls-mv-02": "KL Sentral Bus Terminal",
  "kl-klcc-bb-03": "Suria KLCC Bus Stop",
  "kl-titiwangsa-04": "Titiwangsa Bus Hub",
  "kl-sentul-05": "Sentul LRT Bus Stop",
  "kl-kepong-06": "Kepong Sentral Bus Stop",
  "kl-cheras-07": "Cheras Bus Terminal",
  "kl-chowkit-08": "Chow Kit Bus Stop",
  "pj-asiajaya-01": "Asia Jaya LRT Bus Stop",
  "pj-ss2-02": "SS2 Commercial Centre Bus Stop",
  "pj-bandarutama-03": "1 Utama / Bandar Utama Bus Hub",
  "pj-kotadamansara-04": "Kota Damansara Bus Stop (Sunway Giza)",
  "pj-tropicana-05": "Tropicana Gardens Bus Stop",
  "pj-seksyen17-06": "Section 17 Commercial Area Bus Stop",
  "klang-klangsentral-01": "Klang Sentral Bus Terminal",
  "klang-portklang-02": "Klang Bus Station",
  "klang-setiaalam-03": "Setia Alam Bus Stop (Setia City Mall)",
  "klang-meru-04": "Meru Bus Stop",
  "klang-banting-05": "Klang Bus Station",
  "sa-sentral-01": "Shah Alam Sentral Bus Terminal",
  "sa-uitm-02": "Section 13 Bus Stop",
  "sa-klang-03": "Shah Alam Bus Terminal",
  "sa-kotakemuning-04": "Kota Kemuning Bus Stop",
  "sa-bukitjelutong-05": "Bukit Jelutong Bus Stop",
  "sj-subangjaya-01": "Subang Jaya Komuter Bus Stand",
  "sj-usj-02": "USJ 7 Bus Stop",
  "sj-ss15-03": "SS15 Bus Stop",
  "sj-putraheights-04": "Putra Heights LRT Bus Stop",
  "sj-bandarsunway-05": "Bandar Sunway Bus Stop (Sunway Pyramid)",
  "puchong-ioi-01": "Puchong Bus Terminal",
  "puchong-kinrara-02": "Kinrara BK5 Bus Stop",
  "puchong-seripetaling-03": "Puchong Bus Terminal",
  "puchong-putraperdana-04": "Putra Perdana Bus Stop",
  "puchong-bandarbukitpuchong-05": "Bandar Bukit Puchong Bus Stop",
  "pjaya-sentral-01": "Putrajaya Sentral Bus Terminal",
  "pjaya-bangunan-02": "Presint 2 Bus Stop",
  "pjaya-ioi-03": "Putrajaya Sentral Bus Terminal",
  "pjaya-presint15-04": "Presint 9 Bus Stop",
  "cyber-sentral-01": "Cyberjaya Bus Terminal",
  "cyber-mmc-02": "Cyberjaya Bus Terminal",
  "cyber-gem-03": "Cyberjaya Bus Terminal",
  "cyber-selatan-04": "Cyberjaya Selatan Bus Stop",
  "kajang-sentral-01": "Kajang Bus Terminal",
  "kajang-ukm-02": "Kajang Bus Terminal",
  "kajang-semenyih-03": "Kajang Bus Terminal",
  "kajang-putrajaya-04": "Kajang Bus Terminal",
  "ampang-sentral-01": "Ampang Point Bus Terminal",
  "ampang-pandanindah-02": "Pandan Indah Bus Stop",
  "ampang-ukay-03": "Ampang Point Bus Terminal",
  "ampang-hulu-04": "Ampang Point Bus Terminal",
  "gombak-sentral-01": "Gombak LRT Bus Terminal",
  "gombak-batucaves-02": "Batu Caves Bus Stop",
  "gombak-selayang-03": "Gombak LRT Bus Terminal",
  "gombak-rawang-04": "Selayang Bus Terminal",
  "cheras-maluri-01": "Maluri MRT Bus Stop",
  "cheras-tamantun-02": "Taman Tun Perak Bus Stop",
  "cheras-sungaisi-03": "Cheras Bus Terminal",
  "cheras-balakong-04": "Cheras Bus Terminal",
  "cheras-kajang-05": "Cheras Bus Terminal",
  "kl-pasar-09": "Pasar Seni Bus Hub",
  "kl-tunrazakexchange-10": "Tun Razak Exchange MRT Bus Stop",
  "kl-sungaiwong-11": "Sungai Besi Bus Stop",
  "pj-seksyen14-07": "Section 14 Bus Stop",
  "sj-usj1-06": "USJ 1 Bus Stop",
  "puchong-seri-05": "Puchong Perdana Bus Stop",
}

const END = {
  "kl-kls-pj-01": "Petaling Jaya (Amcorp Mall) Bus Stop",
  "kl-kls-mv-02": "Mid Valley Megamall Bus Stop",
  "kl-klcc-bb-03": "Bukit Bintang MRT Bus Stop",
  "kl-titiwangsa-04": "KL Sentral Bus Terminal",
  "kl-sentul-05": "Suria KLCC Bus Stop",
  "kl-kepong-06": "Bandar Utama Bus Hub",
  "kl-cheras-07": "Pudu Sentral Bus Terminal",
  "kl-chowkit-08": "Masjid India Bus Stop",
  "pj-asiajaya-01": "Sunway Pyramid Bus Stop",
  "pj-ss2-02": "Kelana Jaya LRT Bus Stop",
  "pj-bandarutama-03": "Damansara Utama (Uptown) Bus Stop",
  "pj-kotadamansara-04": "1 Utama Bus Hub",
  "pj-tropicana-05": "Kelana Jaya LRT Bus Stop",
  "pj-seksyen17-06": "Asia Jaya LRT Bus Stop",
  "klang-klangsentral-01": "Bukit Tinggi Bus Stop",
  "klang-portklang-02": "Port Klang Komuter Bus Stop",
  "klang-setiaalam-03": "Klang Sentral Bus Terminal",
  "klang-meru-04": "Aeon Bukit Raja Bus Stop",
  "klang-banting-05": "Banting Bus Terminal",
  "sa-sentral-01": "i-City Bus Stop",
  "sa-uitm-02": "UiTM Shah Alam Bus Stop",
  "sa-klang-03": "Klang Bus Station",
  "sa-kotakemuning-04": "Shah Alam Sentral Bus Terminal",
  "sa-bukitjelutong-05": "Shah Alam Bus Terminal",
  "sj-subangjaya-01": "Sunway Pyramid Bus Stop",
  "sj-usj-02": "USJ Taipan Bus Stop",
  "sj-ss15-03": "Subang Parade Bus Stop",
  "sj-putraheights-04": "Subang Jaya Komuter Bus Stand",
  "sj-bandarsunway-05": "Puchong Bus Terminal",
  "puchong-ioi-01": "IOI Mall Puchong Bus Stop",
  "puchong-kinrara-02": "Puchong Bus Terminal",
  "puchong-seripetaling-03": "Seri Kembangan Bus Stop",
  "puchong-putraperdana-04": "Puchong Jaya Bus Stop",
  "puchong-bandarbukitpuchong-05": "Putra Heights LRT Bus Stop",
  "pjaya-sentral-01": "Presint 1 Bus Stop",
  "pjaya-bangunan-02": "Bangunan Kerajaan (Dataran Putra) Bus Stop",
  "pjaya-ioi-03": "IOI City Mall Bus Stop",
  "pjaya-presint15-04": "Presint 15 Bus Stop",
  "cyber-sentral-01": "Putrajaya Sentral Bus Terminal",
  "cyber-mmc-02": "Multimedia University Bus Stop",
  "cyber-gem-03": "Gem In Mall Bus Stop",
  "cyber-selatan-04": "Cyberjaya Utara Bus Stop",
  "kajang-sentral-01": "Bandar Baru Bangi Bus Stop",
  "kajang-ukm-02": "UKM Bangi Bus Stop",
  "kajang-semenyih-03": "Semenyih Bus Terminal",
  "kajang-putrajaya-04": "Putrajaya Sentral Bus Terminal",
  "ampang-sentral-01": "Suria KLCC Bus Stop",
  "ampang-pandanindah-02": "Ampang Point Bus Terminal",
  "ampang-ukay-03": "Ukay Perdana Bus Stop",
  "ampang-hulu-04": "Ulu Klang Bus Stop",
  "gombak-sentral-01": "Titiwangsa Bus Hub",
  "gombak-batucaves-02": "Gombak LRT Bus Terminal",
  "gombak-selayang-03": "Selayang Bus Terminal",
  "gombak-rawang-04": "Rawang Bus Terminal",
  "cheras-maluri-01": "Cheras Bus Terminal",
  "cheras-tamantun-02": "Maluri MRT Bus Stop",
  "cheras-sungaisi-03": "Sungai Besi Bus Stop",
  "cheras-balakong-04": "Balakong Bus Stop",
  "cheras-kajang-05": "Kajang Bus Terminal",
  "kl-pasar-09": "Bukit Bintang MRT Bus Stop",
  "kl-tunrazakexchange-10": "Maluri MRT Bus Stop",
  "kl-sungaiwong-11": "Pudu Sentral Bus Terminal",
  "pj-seksyen14-07": "Section 19 Bus Stop",
  "sj-usj1-06": "Subang Jaya Komuter Bus Stand",
  "puchong-seri-05": "Puchong Bus Terminal",
}

const END_PREFERRED_LAST = {
  "pj-bandarutama-03": "Damansara Utama (Uptown) Bus Stop",
  "ampang-hulu-04": "Ulu Klang Bus Stop",
  "pj-seksyen14-07": "Section 19 Bus Stop",
}

function splitCsvLine(line) {
  const out = []
  let field = ""
  let inQuotes = false
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i]
    if (inQuotes) {
      if (ch === '"' && line[i + 1] === '"') {
        field += '"'
        i += 1
      } else if (ch === '"') inQuotes = false
      else field += ch
    } else if (ch === '"') inQuotes = true
    else if (ch === ",") {
      out.push(field)
      field = ""
    } else field += ch
  }
  out.push(field)
  return out
}

const quote = (v) => (/[",\r\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v)

const problems = []
const updated = []

for (const line of lines.slice(1)) {
  const cells = splitCsvLine(line)
  const id = cells[IDX.id]
  const start = START[id]
  const end = END[id]
  if (!start || !end) {
    problems.push(`Missing mapping for ${id}`)
    continue
  }
  const stops = cells[IDX.stops].split("|").map((s) => s.trim())
  if (stops[0] !== start) stops.unshift(start)
  const preferred = END_PREFERRED_LAST[id]
  if (preferred) {
    const filtered = stops.filter((s) => s !== preferred)
    filtered.push(preferred)
    stops.length = 0
    stops.push(...filtered)
  }
  if (stops[stops.length - 1] !== end) {
    if (stops.includes(end)) {
      const rest = stops.filter((s) => s !== end)
      rest.push(end)
      stops.length = 0
      stops.push(...rest)
    } else stops.push(end)
  }
  cells[IDX.stops] = stops.join(" | ")
  updated.push(cells.map(quote).join(","))
}

if (problems.length) {
  console.error(problems.join("\n"))
  process.exit(1)
}

const body = header.join(",") + (crlf ? "\r\n" : "\n") +
  updated.join(crlf ? "\r\n" : "\n") + (crlf ? "\r\n" : "\n")
fs.writeFileSync(csvPath, "\uFEFF" + body, "utf8")
console.log(`Updated ${updated.length} routes with specific start/end points.`)
