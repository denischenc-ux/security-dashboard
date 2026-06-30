// ─────────────────────────────────────────────────────────────────────────────
//  EPAM Physical Security Dashboard — data layer
//  Source: Revised_Control_Library.xlsx + Revised_Office_Tour_Checklist_Walkthrough.xlsx
//  (Audit Readiness Framework, June 2026)
// ─────────────────────────────────────────────────────────────────────────────

// ── Locations ────────────────────────────────────────────────────────────────
// class: 1 = >500 workplaces, 2 = medium, 3 = small  |  null = Not Rated
// country + city + cityLabel fields power the two-level location picker in Header.jsx
export const LOCATIONS = [
  { id: 'india-pune', country: 'India', city: 'Pune', cityLabel: 'Pune', label: 'Pune, India', address: 'India, Pune, 11th floor, Malphani Agile Building, Pan Card Club Rd,Baner, 411007', tz: 'Asia/Kolkata', class: 1 },
  { id: 'united-kingdom-newry', country: 'United Kingdom', city: 'Newry', cityLabel: 'Newry', label: 'Newry, United Kingdom', address: 'United Kingdom (UK), Newry, First Derivative, The Conlon Building, 1-2A Marcus Square', tz: 'Europe/London', class: 2 },
  { id: 'turkiye-antalya', country: 'Turkiye', city: 'Antalya', cityLabel: 'Antalya', label: 'Antalya, Turkiye', address: 'AOSB Teknopark, St. 40, 4, Dosemealti', tz: 'Europe/Istanbul', class: 2 },
  { id: 'argentina-buenos-aires-1', country: 'Argentina', city: 'Buenos Aires', cityLabel: 'Buenos Aires (Av. Caseros 3039 C1264)', label: 'Buenos Aires (Av. Caseros 3039 C1264), Argentina', address: 'Argentina, Buenos Aires, Av. Caseros 3039 C1264 AAK', tz: 'America/Argentina/Buenos_Aires', class: 2 },
  { id: 'argentina-cordoba', country: 'Argentina', city: 'Cordoba', cityLabel: 'Cordoba', label: 'Cordoba, Argentina', address: 'Argentina, Cordoba, Av Colon 778', tz: 'America/Argentina/Buenos_Aires', class: 1 },
  { id: 'argentina-rosario', country: 'Argentina', city: 'Rosario', cityLabel: 'Rosario', label: 'Rosario, Argentina', address: 'Argentina, Rosario, Av. Madres Plaza 25 de Mayo', tz: 'America/Argentina/Buenos_Aires', class: 2 },
  { id: 'argentina-buenos-aires-2', country: 'Argentina', city: 'Buenos Aires', cityLabel: 'Buenos Aires (Palermo)', label: 'Buenos Aires (Palermo), Argentina', address: 'Argentina. Buenos Aires, Palermo, Billinghurst 1833', tz: 'America/Argentina/Buenos_Aires', class: 3 },
  { id: 'armenia-gyumri', country: 'Armenia', city: 'Gyumri', cityLabel: 'Gyumri', label: 'Gyumri, Armenia', address: 'Armenia Gyumri / Garegin Nzhdeh str. 8/2', tz: 'Asia/Yerevan', class: 2 },
  { id: 'armenia-yerevan', country: 'Armenia', city: 'Yerevan', cityLabel: 'Yerevan', label: 'Yerevan, Armenia', address: 'Armenia Yerevan 15 Khorenatsi', tz: 'Asia/Yerevan', class: 2 },
  { id: 'australia-adelaide', country: 'Australia', city: 'Adelaide', cityLabel: 'Adelaide', label: 'Adelaide, Australia', address: 'Australia Adelaide 366 Kin William Street', tz: 'Australia/Adelaide', class: 3 },
  { id: 'australia-sydney', country: 'Australia', city: 'Sydney', cityLabel: 'Sydney', label: 'Sydney, Australia', address: 'Australia Sydney 20 Bond Street #501', tz: 'Australia/Sydney', class: 3 },
  { id: 'austria-wien', country: 'Austria', city: 'Wien', cityLabel: 'Wien', label: 'Wien, Austria', address: 'Austria, Wien, Am Belvedere 10', tz: 'Europe/Vienna', class: 3 },
  { id: 'belarus-brest', country: 'Belarus', city: 'Brest', cityLabel: 'Brest', label: 'Brest, Belarus', address: 'Belarus Brest Respubliki str. 1/2', tz: 'Europe/Minsk', class: 2 },
  { id: 'belarus-gomel', country: 'Belarus', city: 'Gomel', cityLabel: 'Gomel', label: 'Gomel, Belarus', address: 'Belarus Gomel 80 Rechitsky', tz: 'Europe/Minsk', class: 3 },
  { id: 'belarus-grodno', country: 'Belarus', city: 'Grodno', cityLabel: 'Grodno', label: 'Grodno, Belarus', address: 'Belarus Grodno 87 Yanka Kupala Avenue', tz: 'Europe/Minsk', class: 2 },
  { id: 'belarus-minsk-1', country: 'Belarus', city: 'Minsk', cityLabel: 'Minsk (1/1 Kuprevicha)', label: 'Minsk (1/1 Kuprevicha), Belarus', address: 'Belarus Minsk 1/1 Kuprevicha', tz: 'Europe/Minsk', class: 1 },
  { id: 'belarus-minsk-2', country: 'Belarus', city: 'Minsk', cityLabel: 'Minsk (3 Kuprevicha)', label: 'Minsk (3 Kuprevicha), Belarus', address: 'Belarus Minsk 3 Kuprevicha', tz: 'Europe/Minsk', class: 1 },
  { id: 'belarus-minsk-3', country: 'Belarus', city: 'Minsk', cityLabel: 'Minsk (3V Kuprevicha (transfo)', label: 'Minsk (3V Kuprevicha (transfo), Belarus', address: 'Belarus Minsk 3V Kuprevicha (transformer station)', tz: 'Europe/Minsk', class: 1 },
  { id: 'belarus-minsk-4', country: 'Belarus', city: 'Minsk', cityLabel: 'Minsk (Gazety Pravda)', label: 'Minsk (Gazety Pravda), Belarus', address: 'Belarus Minsk Gazety Pravda, 29', tz: 'Europe/Minsk', class: 2 },
  { id: 'belarus-mogilev', country: 'Belarus', city: 'Mogilev', cityLabel: 'Mogilev', label: 'Mogilev, Belarus', address: 'Belarus Mogilev 57 Pervomayskaya', tz: 'Europe/Minsk', class: 3 },
  { id: 'belarus-vitebsk', country: 'Belarus', city: 'Vitebsk', cityLabel: 'Vitebsk', label: 'Vitebsk, Belarus', address: 'Belarus Vitebsk 11A Stroiteley', tz: 'Europe/Minsk', class: 3 },
  { id: 'belgium-antwerpen', country: 'Belgium', city: 'Antwerpen', cityLabel: 'Antwerpen', label: 'Antwerpen, Belgium', address: 'Belgium Antwerpen 34 Zenobe Grammenstraat 2018', tz: 'Europe/Brussels', class: 3 },
  { id: 'belgium-brussels', country: 'Belgium', city: 'Brussels', cityLabel: 'Brussels', label: 'Brussels, Belgium', address: 'Belgium Brussels 25/6 Bd du Souverain 1170', tz: 'Europe/Brussels', class: 1 },
  { id: 'belgium-gent', country: 'Belgium', city: 'Gent', cityLabel: 'Gent', label: 'Gent, Belgium', address: 'Belgium Gent 70 Bus 201 Stapelplein 9000', tz: 'Europe/Brussels', class: 2 },
  { id: 'india-bengaluru', country: 'India', city: 'Bengaluru', cityLabel: 'Bengaluru', label: 'Bengaluru, India', address: 'Bengaluru east Taluk, Bengaluru, Bengaluru Urban, Karnataka, Bhoganahalli Village, Campus 32, RMZ Ecoworld Building 30 series, Unit Not 402, 4th Floor,', tz: 'Asia/Kolkata', class: 1 },
  { id: 'serbia-belgrade', country: 'Serbia', city: 'Belgrade', cityLabel: 'Belgrade', label: 'Belgrade, Serbia', address: 'Bulevar vojvode Misica 17', tz: 'Europe/Belgrade', class: 2 },
  { id: 'bulgaria-sofia', country: 'Bulgaria', city: 'Sofia', cityLabel: 'Sofia', label: 'Sofia, Bulgaria', address: 'Bulgaria Sofia 69 Bulgaria Blvd (Infinity Tower)', tz: 'Europe/Sofia', class: 1 },
  { id: 'canada-kitchener', country: 'Canada', city: 'Kitchener', cityLabel: 'Kitchener', label: 'Kitchener, Canada', address: 'Canada Kitchener/Waterloo 305 King Street West', tz: 'America/Toronto', class: 2 },
  { id: 'china-chengdu', country: 'China', city: 'Chengdu', cityLabel: 'Chengdu', label: 'Chengdu, China', address: 'China Chengdu 300 Jiaozi Ave, Building M3 (Huanhui Commercial Plaza)', tz: 'Asia/Shanghai', class: 3 },
  { id: 'china-guangzhou', country: 'China', city: 'Guangzhou', cityLabel: 'Guangzhou', label: 'Guangzhou, China', address: 'China Guangzhou #26 Huaxia Road, Agile Center, Tianhe District', tz: 'Asia/Shanghai', class: 3 },
  { id: 'china-shenzhen-1', country: 'China', city: 'Shenzhen', cityLabel: 'Shenzhen (9 Gaoxin 9th South Rd)', label: 'Shenzhen (9 Gaoxin 9th South Rd), China', address: 'China Shenzhen 9 Gaoxin 9th South Rd, (Viseen Business Park) Nanshan District', tz: 'Asia/Shanghai', class: 3 },
  { id: 'china-shenzhen-2', country: 'China', city: 'Shenzhen', cityLabel: 'Shenzhen (No. 3176)', label: 'Shenzhen (No. 3176), China', address: 'China Shenzhen No. 3176, Keyuan South Road, Nanshan District', tz: 'Asia/Shanghai', class: 1 },
  { id: 'china-suzhou', country: 'China', city: 'Suzhou', cityLabel: 'Suzhou', label: 'Suzhou, China', address: 'China Suzhou 328 Xinghu Street, Building 12 (Creative Park)', tz: 'Asia/Shanghai', class: 3 },
  { id: 'colombia-bogota', country: 'Colombia', city: 'Bogota', cityLabel: 'Bogota', label: 'Bogota, Colombia', address: 'Colombia Bogota Carrera 11 ·77a-99, Edificio Semana', tz: 'America/Bogota', class: 2 },
  { id: 'colombia-medellin', country: 'Colombia', city: 'Medellin', cityLabel: 'Medellin', label: 'Medellin, Colombia', address: 'Colombia, Medellin, FIC 48 Cra48 18A-14', tz: 'America/Bogota', class: 2 },
  { id: 'croatia-zagreb', country: 'Croatia', city: 'Zagreb', cityLabel: 'Zagreb', label: 'Zagreb, Croatia', address: 'Croatia Zagreb 11 Damira Tomljanovica Gavrana', tz: 'Europe/Zagreb', class: 2 },
  { id: 'cyprus-limassol', country: 'Cyprus', city: 'Limassol', cityLabel: 'Limassol', label: 'Limassol, Cyprus', address: 'Cyprus, Limassol, Soho, Anexartisias 187', tz: 'Asia/Nicosia', class: 3 },
  { id: 'cyprus-nicosia', country: 'Cyprus', city: 'Nicosia', cityLabel: 'Nicosia', label: 'Nicosia, Cyprus', address: 'Cyprus, Nicosia, Lemesou Avenue 85', tz: 'Asia/Nicosia', class: 2 },
  { id: 'czech-republic-prague', country: 'Czech Republic', city: 'Prague', cityLabel: 'Prague', label: 'Prague, Czech Republic', address: 'Czech Republic Prague Pod Drahou 1637/2', tz: 'Europe/Prague', class: 1 },
  { id: 'france-limoges', country: 'France', city: 'Limoges', cityLabel: 'Limoges', label: 'Limoges, France', address: 'France Limoges 4 Pl. Jourdan, 87000', tz: 'Europe/Paris', class: 3 },
  { id: 'france-paris', country: 'France', city: 'Paris', cityLabel: 'Paris', label: 'Paris, France', address: 'France Paris Rue de Milan 15', tz: 'Europe/Paris', class: 3 },
  { id: 'georgia-batumi', country: 'Georgia', city: 'Batumi', cityLabel: 'Batumi', label: 'Batumi, Georgia', address: 'Georgia Batumi Zgenti 1', tz: 'Asia/Tbilisi', class: 2 },
  { id: 'georgia-tbilisi', country: 'Georgia', city: 'Tbilisi', cityLabel: 'Tbilisi', label: 'Tbilisi, Georgia', address: 'Georgia Tbilisi 10 Kvernadze', tz: 'Asia/Tbilisi', class: 2 },
  { id: 'germany-berlin', country: 'Germany', city: 'Berlin', cityLabel: 'Berlin', label: 'Berlin, Germany', address: 'Germany Berlin 194 Kurfürstendamm', tz: 'Europe/Berlin', class: 1 },
  { id: 'germany-frankfurt', country: 'Germany', city: 'Frankfurt', cityLabel: 'Frankfurt', label: 'Frankfurt, Germany', address: 'Germany Frankfurt 49 MesseTurm, Friedrich-Ebert-Anlage 49', tz: 'Europe/Berlin', class: 1 },
  { id: 'germany-leipzig', country: 'Germany', city: 'Leipzig', cityLabel: 'Leipzig', label: 'Leipzig, Germany', address: 'Germany Leipzig Augustusplatz 9, Workflow Coworking Office Leipzig', tz: 'Europe/Berlin', class: 3 },
  { id: 'greece-athens', country: 'Greece', city: 'Athens', cityLabel: 'Athens', label: 'Athens, Greece', address: 'Greece Athens 53 Solonos Street 10672', tz: 'Europe/Athens', class: 3 },
  { id: 'hong-kong-hong-kong', country: 'Hong Kong', city: 'Hong Kong', cityLabel: 'Hong Kong', label: 'Hong Kong, Hong Kong', address: 'Hong Kong Hong Kong 198 Wellington Street', tz: 'Asia/Hong_Kong', class: 3 },
  { id: 'hungary-budapest', country: 'Hungary', city: 'Budapest', cityLabel: 'Budapest', label: 'Budapest, Hungary', address: 'Hungary Budapest 44-46 (C5-C6) Bókay János utca', tz: 'Europe/Budapest', class: 1 },
  { id: 'hungary-debrecen', country: 'Hungary', city: 'Debrecen', cityLabel: 'Debrecen', label: 'Debrecen, Hungary', address: 'Hungary Debrecen 4 Tuzer St.', tz: 'Europe/Budapest', class: 1 },
  { id: 'hungary-szeged', country: 'Hungary', city: 'Szeged', cityLabel: 'Szeged', label: 'Szeged, Hungary', address: 'Hungary Szeged 25 Felso Tisza-Part', tz: 'Europe/Budapest', class: 1 },
  { id: 'india-coimbatore', country: 'India', city: 'Coimbatore', cityLabel: 'Coimbatore', label: 'Coimbatore, India', address: 'India Coimbatore', tz: 'Asia/Kolkata', class: 1 },
  { id: 'india-gurgaon', country: 'India', city: 'Gurgaon', cityLabel: 'Gurgaon', label: 'Gurgaon, India', address: 'India Gurgaon DLF City, Phase - I, Sector 25A', tz: 'Asia/Kolkata', class: 2 },
  { id: 'india-hyderabad', country: 'India', city: 'Hyderabad', cityLabel: 'Hyderabad', label: 'Hyderabad, India', address: 'India Hyderabad 83/1 Salarpuria Sattva Knowledge City, Raidurgam Village', tz: 'Asia/Kolkata', class: 1 },
  { id: 'india-chennai', country: 'India', city: 'Chennai', cityLabel: 'Chennai', label: 'Chennai, India', address: 'India, Chennai, 6th (Sixth) Floor, Block 1 DT, DLF Downtown Taramani, Thiruvanmiyur Villages, Sholinganallur and Velachery Taluk, Chennai District – 600 113, Tamil Nadu,', tz: 'Asia/Kolkata', class: 2 },
  { id: 'ireland-dublin', country: 'Ireland', city: 'Dublin', cityLabel: 'Dublin', label: 'Dublin, Ireland', address: 'Ireland Dublin A94 FA39 Grattan House Temple Road Blackrock', tz: 'Europe/Dublin', class: 3 },
  { id: 'italy-milan', country: 'Italy', city: 'Milan', cityLabel: 'Milan', label: 'Milan, Italy', address: 'Italy Milan Via DellUnione, 1', tz: 'Europe/Rome', class: 3 },
  { id: 'turkiye-izmir-1', country: 'Turkiye', city: 'Izmir', cityLabel: 'Izmir', label: 'Izmir, Turkiye', address: 'Izmir Bilisim Vadisi, Icmeler St. 14/1, B07, Urla', tz: 'Europe/Istanbul', class: 2 },
  { id: 'japan-tokyo', country: 'Japan', city: 'Tokyo', cityLabel: 'Tokyo', label: 'Tokyo, Japan', address: 'Japan Tokyo 23F 4-1-1 Toranomon Kamiyacho Trust Tower', tz: 'Asia/Tokyo', class: null },
  { id: 'kazakhstan-almaty', country: 'Kazakhstan', city: 'Almaty', cityLabel: 'Almaty', label: 'Almaty, Kazakhstan', address: 'Kazakhstan Almaty 135/10a Zhibek Zholy', tz: 'Asia/Almaty', class: 1 },
  { id: 'kazakhstan-astana', country: 'Kazakhstan', city: 'Astana', cityLabel: 'Astana', label: 'Astana, Kazakhstan', address: 'Kazakhstan Astana 6 Saryarka', tz: 'Asia/Almaty', class: 1 },
  { id: 'kazakhstan-karaganda', country: 'Kazakhstan', city: 'Karaganda', cityLabel: 'Karaganda', label: 'Karaganda, Kazakhstan', address: 'Kazakhstan Karaganda 58/3 Ermekova Street', tz: 'Asia/Almaty', class: 1 },
  { id: 'kyrgyzstan-bishkek', country: 'Kyrgyzstan', city: 'Bishkek', cityLabel: 'Bishkek', label: 'Bishkek, Kyrgyzstan', address: 'Kyrgyzstan Bishkek 95 Kalyk Akiev', tz: 'Asia/Bishkek', class: 1 },
  { id: 'latvia-riga', country: 'Latvia', city: 'Riga', cityLabel: 'Riga', label: 'Riga, Latvia', address: 'Latvia Riga 74A Gustava Zemgala', tz: 'Europe/Riga', class: 3 },
  { id: 'lebanon-beirut', country: 'Lebanon', city: 'Beirut', cityLabel: 'Beirut', label: 'Beirut, Lebanon', address: 'Lebanon Beirut 3rd floor Sequoia Center Najib Azouri Street', tz: 'Asia/Beirut', class: 3 },
  { id: 'lithuania-kaunas', country: 'Lithuania', city: 'Kaunas', cityLabel: 'Kaunas', label: 'Kaunas, Lithuania', address: 'Lithuania Kaunas 38 Karaliaus Mindauga pr', tz: 'Europe/Vilnius', class: 3 },
  { id: 'lithuania-vilnius-1', country: 'Lithuania', city: 'Vilnius', cityLabel: 'Vilnius (19 Seimyniskiu Street)', label: 'Vilnius (19 Seimyniskiu Street), Lithuania', address: 'Lithuania Vilnius 19 Seimyniskiu Street', tz: 'Europe/Vilnius', class: 1 },
  { id: 'lithuania-vilnius-2', country: 'Lithuania', city: 'Vilnius', cityLabel: 'Vilnius (19B Seimyniskiu Street)', label: 'Vilnius (19B Seimyniskiu Street), Lithuania', address: 'Lithuania Vilnius 19B Seimyniskiu Street', tz: 'Europe/Vilnius', class: 2 },
  { id: 'malaysia-kuala-lumpur', country: 'Malaysia', city: 'Kuala Lumpur', cityLabel: 'Kuala Lumpur', label: 'Kuala Lumpur, Malaysia', address: 'Malaysia Kuala Lumpur 8 Jalan Kerinchi, Tower 2, Bangsar South', tz: 'Asia/Kuala_Lumpur', class: 3 },
  { id: 'malta-birkirkara', country: 'Malta', city: 'Birkirkara', cityLabel: 'Birkirkara', label: 'Birkirkara, Malta', address: 'Malta 33, Triq G.F. Agius De Soldanis, BKR 4850. Birkirkara', tz: 'Europe/Malta', class: 3 },
  { id: 'poland-poznan', country: 'Poland', city: 'Poznan', cityLabel: 'Poznan', label: 'Poznan, Poland', address: 'Malta Office Park, C1, Baraniaka 88, 61-131 Poznań', tz: 'Europe/Warsaw', class: 2 },
  { id: 'mexico-mexico-city', country: 'Mexico', city: 'Mexico City', cityLabel: 'Mexico City', label: 'Mexico City, Mexico', address: 'Mexico Guadalajara 1254 Avenida Americas', tz: 'America/Mexico_City', class: 1 },
  { id: 'montenegro-podgorica', country: 'Montenegro', city: 'Podgorica', cityLabel: 'Podgorica', label: 'Podgorica, Montenegro', address: 'Montenegro Herceg Novi Brace Pedisica bb', tz: 'Europe/Podgorica', class: 3 },
  { id: 'netherlands-amsterdam', country: 'Netherlands', city: 'Amsterdam', cityLabel: 'Amsterdam', label: 'Amsterdam, Netherlands', address: 'Netherlands Amsterdam 4 Danzigerkade', tz: 'Europe/Amsterdam', class: 2 },
  { id: 'netherlands-rijswijk', country: 'Netherlands', city: 'Rijswijk', cityLabel: 'Rijswijk', label: 'Rijswijk, Netherlands', address: 'Netherlands Rijswikj (JustBi) 37 Laan van Zuidhoorn', tz: 'Europe/Amsterdam', class: 3 },
  { id: 'netherlands-eindhoven', country: 'Netherlands', city: 'Eindhoven', cityLabel: 'Eindhoven', label: 'Eindhoven, Netherlands', address: 'Netherlands, Eindhoven, High Tech Campus 1 (The Strip)', tz: 'Europe/Amsterdam', class: 3 },
  { id: 'poland-gdansk', country: 'Poland', city: 'Gdansk', cityLabel: 'Gdansk', label: 'Gdansk, Poland', address: 'Poland Gdansk 472 Grunwaldzka Avenue, Olivia Prime A & B', tz: 'Europe/Warsaw', class: 1 },
  { id: 'poland-katowice', country: 'Poland', city: 'Katowice', cityLabel: 'Katowice', label: 'Katowice, Poland', address: 'Poland Katowice Global Office Park, Zabrska 19', tz: 'Europe/Warsaw', class: 2 },
  { id: 'poland-krakow', country: 'Poland', city: 'Krakow', cityLabel: 'Krakow', label: 'Krakow, Poland', address: 'Poland Krakow Fabryczna, 1A', tz: 'Europe/Warsaw', class: 1 },
  { id: 'poland-lodz', country: 'Poland', city: 'Lodz', cityLabel: 'Lodz', label: 'Lodz, Poland', address: 'Poland Lodz Ogrodowa 8, 91-062', tz: 'Europe/Warsaw', class: 3 },
  { id: 'poland-wroclaw', country: 'Poland', city: 'Wroclaw', cityLabel: 'Wroclaw', label: 'Wroclaw, Poland', address: 'Poland Wroclaw 45Traugutta Street', tz: 'Europe/Warsaw', class: 1 },
  { id: 'poland-warsaw', country: 'Poland', city: 'Warsaw', cityLabel: 'Warsaw', label: 'Warsaw, Poland', address: 'Poland, Warsaw, Aleja Solidarnosci 179, Building C', tz: 'Europe/Warsaw', class: 1 },
  { id: 'portugal-lisbon', country: 'Portugal', city: 'Lisbon', cityLabel: 'Lisbon', label: 'Lisbon, Portugal', address: 'Portugal, Lisbon, Av. Fontes Pereira de Melo 32, 5B', tz: 'Europe/Lisbon', class: null },
  { id: 'qatar-doha', country: 'Qatar', city: 'Doha', cityLabel: 'Doha', label: 'Doha, Qatar', address: 'Qatar Doha Jaidah Square', tz: 'Asia/Qatar', class: 3 },
  { id: 'romania-bucharest', country: 'Romania', city: 'Bucharest', cityLabel: 'Bucharest', label: 'Bucharest, Romania', address: 'Romania Bucharest 48 Iancu de Hunedoara Blvd', tz: 'Europe/Bucharest', class: 1 },
  { id: 'romania-cluj-napoca', country: 'Romania', city: 'Cluj-Napoca', cityLabel: 'Cluj-Napoca', label: 'Cluj-Napoca, Romania', address: 'Romania Cluj-Napoca 9 Ploiesti Street', tz: 'Europe/Bucharest', class: 3 },
  { id: 'romania-iasi', country: 'Romania', city: 'Iasi', cityLabel: 'Iasi', label: 'Iasi, Romania', address: 'Romania Iasi 7B-7C Palas Street, C1 building', tz: 'Europe/Bucharest', class: 3 },
  { id: 'uae-dubai-1', country: 'UAE', city: 'Dubai', cityLabel: 'Dubai', label: 'Dubai, UAE', address: 'Safa Plaza, Yenigun, Kizilirmak Cd. D, No 30, D', tz: 'Asia/Dubai', class: 3 },
  { id: 'saudi-arabia-al-khobar', country: 'Saudi Arabia', city: 'Al Khobar', cityLabel: 'Al Khobar', label: 'Al Khobar, Saudi Arabia', address: 'Saudi Arabia Al Khobar Gate Tower King Fahd Road/Level21', tz: 'Asia/Riyadh', class: 3 },
  { id: 'saudi-arabia-riyadh', country: 'Saudi Arabia', city: 'Riyadh', cityLabel: 'Riyadh', label: 'Riyadh, Saudi Arabia', address: 'Saudi Arabia Riyadh Office M09 Moon Tower AlRahmaniya', tz: 'Asia/Riyadh', class: 3 },
  { id: 'serbia-novi-sad', country: 'Serbia', city: 'Novi Sad', cityLabel: 'Novi Sad', label: 'Novi Sad, Serbia', address: 'Serbia Novi Sad Bulevar Oslobodjenja 29', tz: 'Europe/Belgrade', class: 2 },
  { id: 'singapore-singapore', country: 'Singapore', city: 'Singapore', cityLabel: 'Singapore', label: 'Singapore, Singapore', address: 'Singapore Singapore 75 High Street, 3F', tz: 'Asia/Singapore', class: 3 },
  { id: 'slovakia-bratislava', country: 'Slovakia', city: 'Bratislava', cityLabel: 'Bratislava', label: 'Bratislava, Slovakia', address: 'Slovakia Bratislava Bottova 2/A', tz: 'Europe/Bratislava', class: 3 },
  { id: 'slovakia-kosice', country: 'Slovakia', city: 'Kosice', cityLabel: 'Kosice', label: 'Kosice, Slovakia', address: 'Slovakia Kosice Magnezitarska Street 2/B', tz: 'Europe/Bratislava', class: 3 },
  { id: 'spain-caceres', country: 'Spain', city: 'Caceres', cityLabel: 'Caceres', label: 'Caceres, Spain', address: 'Spain Caceres Calle Santa Cristina, 3', tz: 'Europe/Madrid', class: 2 },
  { id: 'spain-malaga-1', country: 'Spain', city: 'Malaga', cityLabel: 'Malaga (16 Calle Pilar Lorenga)', label: 'Malaga (16 Calle Pilar Lorenga), Spain', address: 'Spain Malaga 16 Calle Pilar Lorengar (Bridgewater ODC)', tz: 'Europe/Madrid', class: 1 },
  { id: 'spain-malaga-2', country: 'Spain', city: 'Malaga', cityLabel: 'Malaga (19-21 Avenida Imperio)', label: 'Malaga (19-21 Avenida Imperio), Spain', address: 'Spain Malaga 19-21 Avenida Imperio Argentina', tz: 'Europe/Madrid', class: 1 },
  { id: 'spain-seville', country: 'Spain', city: 'Seville', cityLabel: 'Seville', label: 'Seville, Spain', address: 'Spain Seville Avenida de España 55, Dos Hermanas', tz: 'Europe/Madrid', class: 3 },
  { id: 'spain-madrid-1', country: 'Spain', city: 'Madrid', cityLabel: 'Madrid (Calle Musgo 2)', label: 'Madrid (Calle Musgo 2), Spain', address: 'Spain, Madrid, Calle Musgo 2', tz: 'Europe/Madrid', class: null },
  { id: 'spain-madrid-2', country: 'Spain', city: 'Madrid', cityLabel: 'Madrid (Maria de Portugal)', label: 'Madrid (Maria de Portugal), Spain', address: 'Spain, Madrid, Maria de Portugal, Edificio 2', tz: 'Europe/Madrid', class: 2 },
  { id: 'sweden-gothenburg', country: 'Sweden', city: 'Gothenburg', cityLabel: 'Gothenburg', label: 'Gothenburg, Sweden', address: 'Sweden Goteberg 2 Lilla Nygatan', tz: 'Europe/Stockholm', class: 3 },
  { id: 'sweden-stockholm', country: 'Sweden', city: 'Stockholm', cityLabel: 'Stockholm', label: 'Stockholm, Sweden', address: 'Sweden Stockholm Drottninggatan 55', tz: 'Europe/Stockholm', class: 3 },
  { id: 'switzerland-geneva', country: 'Switzerland', city: 'Geneva', cityLabel: 'Geneva', label: 'Geneva, Switzerland', address: 'Switzerland Geneva 13 Rue Le-Royer CH\'1227 Les Acacias', tz: 'Europe/Zurich', class: 3 },
  { id: 'switzerland-glattpark', country: 'Switzerland', city: 'Glattpark', cityLabel: 'Glattpark', label: 'Glattpark, Switzerland', address: 'Switzerland Glattpark 2 Boulevard Lilienthal, 8152', tz: 'Europe/Zurich', class: 2 },
  { id: 'switzerland-lausanne', country: 'Switzerland', city: 'Lausanne', cityLabel: 'Lausanne', label: 'Lausanne, Switzerland', address: 'Switzerland Lausanne 46b Avenue de Rhodanie CH- 1007', tz: 'Europe/Zurich', class: 3 },
  { id: 'switzerland-zurich', country: 'Switzerland', city: 'Zurich', cityLabel: 'Zurich', label: 'Zurich, Switzerland', address: 'Switzerland Zurich 1 Limmatquai, 8001', tz: 'Europe/Zurich', class: 3 },
  { id: 'turkiye-izmir-2', country: 'Turkiye', city: 'Izmir', cityLabel: 'Izmir (Ismir Adalet)', label: 'Izmir (Ismir Adalet), Turkiye', address: 'Turkiye Ismir Adalet, Şht. Polis Fethi Sekin Cd NO:4, 35580 Bayraklı', tz: 'Europe/Istanbul', class: 2 },
  { id: 'turkiye-izmir-3', country: 'Turkiye', city: 'Izmir', cityLabel: 'Izmir (Ismir Free Zone 31 Zaf)', label: 'Izmir (Ismir Free Zone 31 Zaf), Turkiye', address: 'Turkiye Ismir Free Zone 31 Zafer Serbest Bölge Mah. Nilüfer Sokak, 14-15', tz: 'Europe/Istanbul', class: 3 },
  { id: 'uae-dubai-2', country: 'UAE', city: 'Dubai', cityLabel: 'Dubai ((Emakina) Aurora tower)', label: 'Dubai ((Emakina) Aurora tower), UAE', address: 'UAE Dubai (Emakina) Aurora tower building, floor 22', tz: 'Asia/Dubai', class: 2 },
  { id: 'uae-dubai-3', country: 'UAE', city: 'Dubai', cityLabel: 'Dubai (Floor-21)', label: 'Dubai (Floor-21), UAE', address: 'UAE, Dubai, Floor-21, Office No.13, Unit 2107, Iris Bay Tower, Business Bay,', tz: 'Asia/Dubai', class: 3 },
  { id: 'uae-abu-dhabi', country: 'UAE', city: 'Abu Dhabi', cityLabel: 'Abu Dhabi', label: 'Abu Dhabi, UAE', address: 'UAE, Abu Dhabi, Hamdan Street, Hanging Garden Tower, 2nd Floor, Office 40', tz: 'Asia/Dubai', class: 3 },
  { id: 'united-kingdom-belfast', country: 'United Kingdom', city: 'Belfast', cityLabel: 'Belfast', label: 'Belfast, United Kingdom', address: 'UK, Belfast, The Weaving Works, Ormeau Avenue', tz: 'Europe/London', class: 3 },
  { id: 'ukraine-chernivtsi', country: 'Ukraine', city: 'Chernivtsi', cityLabel: 'Chernivtsi', label: 'Chernivtsi, Ukraine', address: 'Ukraine Chernivtsi 150 Geroiv Maidanu Street', tz: 'Europe/Kiev', class: 2 },
  { id: 'ukraine-dnipro', country: 'Ukraine', city: 'Dnipro', cityLabel: 'Dnipro', label: 'Dnipro, Ukraine', address: 'Ukraine Dnipro 16 Barikadna Street', tz: 'Europe/Kiev', class: 2 },
  { id: 'ukraine-ivano-frankivsk', country: 'Ukraine', city: 'Ivano-Frankivsk', cityLabel: 'Ivano-Frankivsk', label: 'Ivano-Frankivsk, Ukraine', address: 'Ukraine Ivano-Frankivsk 5 Saevich Street', tz: 'Europe/Kiev', class: 2 },
  { id: 'ukraine-khmelnitskyi', country: 'Ukraine', city: 'Khmelnitskyi', cityLabel: 'Khmelnitskyi', label: 'Khmelnitskyi, Ukraine', address: 'Ukraine Khmelnitskyi 1/1 S. Bandery Street', tz: 'Europe/Kiev', class: 3 },
  { id: 'ukraine-kyiv-1', country: 'Ukraine', city: 'Kyiv', cityLabel: 'Kyiv (30 Fizkultury Street)', label: 'Kyiv (30 Fizkultury Street), Ukraine', address: 'Ukraine Kyiv 30 Fizkultury Street', tz: 'Europe/Kiev', class: 1 },
  { id: 'ukraine-kyiv-2', country: 'Ukraine', city: 'Kyiv', cityLabel: 'Kyiv (4 Korolenkivska Street)', label: 'Kyiv (4 Korolenkivska Street), Ukraine', address: 'Ukraine Kyiv 4 Korolenkivska Street (New Building)', tz: 'Europe/Kiev', class: 1 },
  { id: 'ukraine-kyiv-3', country: 'Ukraine', city: 'Kyiv', cityLabel: 'Kyiv (54 Simi Prakhovyh Stre)', label: 'Kyiv (54 Simi Prakhovyh Stre), Ukraine', address: 'Ukraine Kyiv 54 Simi Prakhovyh Street', tz: 'Europe/Kiev', class: 1 },
  { id: 'ukraine-lviv-1', country: 'Ukraine', city: 'Lviv', cityLabel: 'Lviv (111 A Shevchenka Stree)', label: 'Lviv (111 A Shevchenka Stree), Ukraine', address: 'Ukraine Lviv 111 A Shevchenka Street', tz: 'Europe/Kiev', class: 1 },
  { id: 'ukraine-lviv-2', country: 'Ukraine', city: 'Lviv', cityLabel: 'Lviv (14-33 Ugorska Street)', label: 'Lviv (14-33 Ugorska Street), Ukraine', address: 'Ukraine Lviv 14-33 Ugorska Street', tz: 'Europe/Kiev', class: 1 },
  { id: 'ukraine-odessa', country: 'Ukraine', city: 'Odessa', cityLabel: 'Odessa', label: 'Odessa, Ukraine', address: 'Ukraine Odessa 7 Lekha Kachynskoho street', tz: 'Europe/Kiev', class: 2 },
  { id: 'ukraine-uzhhorod', country: 'Ukraine', city: 'Uzhhorod', cityLabel: 'Uzhhorod', label: 'Uzhhorod, Ukraine', address: 'Ukraine Uzhhorod 65 Voziednania Street', tz: 'Europe/Kiev', class: 2 },
  { id: 'ukraine-vinnytsya-1', country: 'Ukraine', city: 'Vinnytsya', cityLabel: 'Vinnytsya (2-Б Voinov-Internatial)', label: 'Vinnytsya (2-Б Voinov-Internatial), Ukraine', address: 'Ukraine Vinnytsya 2-Б Voinov-Internatialistov Street', tz: 'Europe/Kiev', class: 2 },
  { id: 'ukraine-vinnytsya-2', country: 'Ukraine', city: 'Vinnytsya', cityLabel: 'Vinnytsya (21 M.Ovodova Street)', label: 'Vinnytsya (21 M.Ovodova Street), Ukraine', address: 'Ukraine Vinnytsya 21 M.Ovodova Street', tz: 'Europe/Kiev', class: 2 },
  { id: 'ukraine-vinnytsya-3', country: 'Ukraine', city: 'Vinnytsya', cityLabel: 'Vinnytsya (51 M.Ovodova Street)', label: 'Vinnytsya (51 M.Ovodova Street), Ukraine', address: 'Ukraine Vinnytsya 51 M.Ovodova Street', tz: 'Europe/Kiev', class: 2 },
  { id: 'united-kingdom-london', country: 'United Kingdom', city: 'London', cityLabel: 'London', label: 'London, United Kingdom', address: 'United Kingdom (UK) London 9 Devonshire Square', tz: 'Europe/London', class: 1 },
  { id: 'united-kingdom-manchester', country: 'United Kingdom', city: 'Manchester', cityLabel: 'Manchester', label: 'Manchester, United Kingdom', address: 'United Kingdom (UK) Manchester Clockwise Manchester, Linley House, Dickinson St, Manchester, M1 4LF', tz: 'Europe/London', class: 3 },
  { id: 'united-kingdom-newcastle', country: 'United Kingdom', city: 'Newcastle', cityLabel: 'Newcastle', label: 'Newcastle, United Kingdom', address: 'United Kingdom (UK) Newcastle 55 Degrees North', tz: 'Europe/London', class: 2 },
  { id: 'united-states-bellevue', country: 'United States', city: 'Bellevue', cityLabel: 'Bellevue', label: 'Bellevue, United States', address: 'United States (US) Bellevue 10900 NE 8th Street, Ste 1680', tz: 'America/Los_Angeles', class: 3 },
  { id: 'united-states-boston', country: 'United States', city: 'Boston', cityLabel: 'Boston', label: 'Boston, United States', address: 'United States (US) Boston 21 Drydock Avenue, Suite 410 W', tz: 'America/New_York', class: 1 },
  { id: 'united-states-conshohocken', country: 'United States', city: 'Conshohocken', cityLabel: 'Conshohocken', label: 'Conshohocken, United States', address: 'United States (US) Conshohocken Suite 100 Spring Mill Ave 1020', tz: 'America/New_York', class: 2 },
  { id: 'united-states-los-angeles', country: 'United States', city: 'Los Angeles', cityLabel: 'Los Angeles', label: 'Los Angeles, United States', address: 'United States (US) Los Angeles 11601 Wilshire Blvd, Suite #350', tz: 'America/Los_Angeles', class: 3 },
  { id: 'united-states-new-york', country: 'United States', city: 'New York', cityLabel: 'New York', label: 'New York, United States', address: 'United States (US) New York 275 Seventh Avenue, 20th Floor', tz: 'America/New_York', class: 2 },
  { id: 'united-states-newtown', country: 'United States', city: 'Newtown', cityLabel: 'Newtown', label: 'Newtown, United States', address: 'United States (US) Newtown 41 University Drive', tz: 'America/New_York', class: 2 },
  { id: 'united-states-philadelphia', country: 'United States', city: 'Philadelphia', cityLabel: 'Philadelphia', label: 'Philadelphia, United States', address: 'United States (US) Philadelphia 30 South 15th Street (One Penn Square West)', tz: 'America/New_York', class: 2 },
  { id: 'united-states-san-jose', country: 'United States', city: 'San Jose', cityLabel: 'San Jose', label: 'San Jose, United States', address: 'United States (US) San Jose 2055 Gateway place, Suite 510', tz: 'America/Los_Angeles', class: 3 },
  { id: 'uzbekistan-tashkent-1', country: 'Uzbekistan', city: 'Tashkent', cityLabel: 'Tashkent (114 A Makhtumkuli)', label: 'Tashkent (114 A Makhtumkuli), Uzbekistan', address: 'Uzbekistan Tashkent 114 A Makhtumkuli', tz: 'Asia/Tashkent', class: 2 },
  { id: 'uzbekistan-tashkent-2', country: 'Uzbekistan', city: 'Tashkent', cityLabel: 'Tashkent (18/1 Aybek Street)', label: 'Tashkent (18/1 Aybek Street), Uzbekistan', address: 'Uzbekistan Tashkent 18/1 Aybek Street', tz: 'Asia/Tashkent', class: 3 },
  { id: 'turkiye-istanbul', country: 'Turkiye', city: 'Istanbul', cityLabel: 'Istanbul', label: 'Istanbul, Turkiye', address: 'Vadistanbul Park, Kemerburgaz St., Block 7A', tz: 'Europe/Istanbul', class: 3 },
  { id: 'vietnam-ho-chi-minh-city', country: 'Vietnam', city: 'Ho Chi Minh City', cityLabel: 'Ho Chi Minh City', label: 'Ho Chi Minh City, Vietnam', address: 'Vietnam Ho Chi Minh 259 Tran Hung Dao Street', tz: 'Asia/Ho_Chi_Minh', class: 2 },
]

// ── Status constants ──────────────────────────────────────────────────────────
export const STATUS = {
  OK:      'operational',
  WARN:    'warning',
  FAULT:   'fault',
  OFFLINE: 'offline',
  UNKNOWN: 'unknown',
}

export const CHECK_STATUS = {
  DONE:     'completed',
  PENDING:  'pending',
  OVERDUE:  'overdue',
  FAILED:   'failed',
  UPCOMING: 'upcoming',
}

// ── Control domain categories (replaces mock SYSTEMS) ────────────────────────
// Maps to the 8 domains in Revised_Control_Library.xlsx
export const SYSTEMS = [
  {
    id:       'perimeter',
    label:    'Physical Perimeter',
    icon:     'shield',
    schedule: 'Q (office tours) + T (after construction changes)',
    team:     'Facilities Management',
  },
  {
    id:       'access',
    label:    'Access Control',
    icon:     'card',
    schedule: 'C (ongoing) + M (key seals) + A (admin review)',
    team:     'Facilities Management',
  },
  {
    id:       'cctv',
    label:    'Video Surveillance (CCTV)',
    icon:     'camera',
    schedule: 'Q (tours) + H (retention check) + A (admin review)',
    team:     'Facilities & IT Security',
  },
  {
    id:       'assets',
    label:    'Asset Protection',
    icon:     'lock',
    schedule: 'Q (clear desk tours) + A (inventory reconciliation)',
    team:     'Facilities Management',
  },
  {
    id:       'infrastructure',
    label:    'Infrastructure & Technical',
    icon:     'power',
    schedule: 'Q (visual checks) + A (maintenance plan + UPS test)',
    team:     'IT Infrastructure / Facilities',
  },
  {
    id:       'hse',
    label:    'Health, Safety & Environment',
    icon:     'fire',
    schedule: 'Q (Class 1) / H (Class 2) / A (Class 3) + A (certifications)',
    team:     'Fire Safety Officer / Facilities',
  },
  {
    id:       'vendor',
    label:    'Vendor Management',
    icon:     'users',
    schedule: 'A (annual review) + T (new vendor onboarding)',
    team:     'Facilities Management',
  },
  {
    id:       'governance',
    label:    'Security Operations & Governance',
    icon:     'report',
    schedule: 'T (onboarding/offboarding events) + A (BCP review)',
    team:     'Local Security Coordinator',
  },
]

// ── Complete control library ──────────────────────────────────────────────────
// Source: Revised_Control_Library.xlsx — Main sheet
// Fields: no, domain, desc, freq, class1, class2, class3, scope, notes
// class values: 'M'=Mandatory, 'O'=Optional, 'N/A'=Not Applicable, '—'=Not required
export const CONTROLS = [
  // ── 1. Physical Perimeter Protection ──────────────────────────────────────
  { no: '1.1',  domain: 'perimeter',      desc: 'Closed physical perimeter (walls, doors, barriers) for all EPAM premises and every protected area',                                    freq: 'Q + T',  class1: 'M', class2: 'M', class3: 'M',   scope: 'CLASS',      notes: 'Covers every protected area regardless of office class' },
  { no: '1.2',  domain: 'perimeter',      desc: 'Enhanced controls for protected areas: dedicated access list, access control mechanism, auto-closing door, and CCTV coverage',         freq: 'A + Q',  class1: 'M', class2: 'M', class3: 'M',   scope: 'AREA',       notes: 'Mandatory wherever a protected area exists' },
  { no: '1.3',  domain: 'perimeter',      desc: 'Fire-proof walls/floors/doors or fire suppression system for data centers',                                                             freq: 'A + T',  class1: 'M', class2: 'M', class3: 'M',   scope: 'AREA',       notes: 'M only if DC present; else N/A' },
  { no: '1.4',  domain: 'perimeter',      desc: 'Emergency exits and inactive doors secured with at least one control: alarm, guard check, or electronic lock',                          freq: 'Q + W',  class1: 'M', class2: 'M', class3: '—',   scope: 'CLASS',      notes: 'Class 1 and Class 2 only' },
  { no: '1.5',  domain: 'perimeter',      desc: 'Loading and receiving areas secured with at least one protective measure (where applicable)',                                           freq: 'Q + T',  class1: 'M', class2: 'M', class3: 'M',   scope: 'CLASS+cond', notes: 'Only if loading area exists; else N/A' },
  { no: '1.6',  domain: 'perimeter',      desc: 'Power, telecom, and security cables protected from physical damage or interception (trunking, conduit, or ducts)',                      freq: 'Q + T',  class1: 'M', class2: 'O', class3: 'O',   scope: 'CLASS',      notes: 'Class 1 mandatory; Class 2–3 optional' },

  // ── 2.1. AACS ─────────────────────────────────────────────────────────────
  { no: '2.1.1',  domain: 'access', desc: 'Access performed using individually issued access cards; no shared credentials',                                   freq: 'C + A',  class1: 'M', class2: 'M', class3: 'M*',  scope: 'SYS', notes: '*if AACS used' },
  { no: '2.1.2',  domain: 'access', desc: 'Master/emergency cards available, sealed, and protected from unauthorized use',                                    freq: 'M + T',  class1: 'M', class2: 'M', class3: 'M*',  scope: 'SYS', notes: '*if AACS used' },
  { no: '2.1.3',  domain: 'access', desc: 'AACS admin list maintained, approved, and reviewed at least annually',                                             freq: 'A + T',  class1: 'M', class2: 'M', class3: 'M*',  scope: 'SYS', notes: 'N/A if Landlord-maintained' },
  { no: '2.1.4',  domain: 'access', desc: 'AACS admins have individual user IDs and passwords',                                                               freq: 'A + T',  class1: 'M', class2: 'M', class3: 'M*',  scope: 'SYS', notes: 'N/A if Landlord-maintained' },
  { no: '2.1.5',  domain: 'access', desc: 'AACS configuration changes performed only by authorized admins',                                                   freq: 'A + C',  class1: 'M', class2: 'M', class3: 'M*',  scope: 'SYS', notes: 'N/A if Landlord-maintained' },
  { no: '2.1.6',  domain: 'access', desc: 'AACS logs all admin actions, card registrations/deactivations, and access events',                                 freq: 'A + C',  class1: 'M', class2: 'M', class3: 'M*',  scope: 'SYS', notes: 'N/A if Landlord-maintained' },
  { no: '2.1.7',  domain: 'access', desc: 'AACS logs stored for a minimum of 6 months',                                                                       freq: 'H',      class1: 'M', class2: 'M', class3: 'M*',  scope: 'SYS', notes: 'if AACS used' },
  { no: '2.1.8',  domain: 'access', desc: 'AACS critical elements connected to UPS and/or diesel generator backup',                                           freq: 'A + Q',  class1: 'M', class2: 'M', class3: 'M*',  scope: 'SYS', notes: 'if AACS used' },
  { no: '2.1.9',  domain: 'access', desc: 'AACS time synchronized with a trustworthy time source (NTP)',                                                      freq: 'A + Q',  class1: 'M', class2: 'M', class3: 'M*',  scope: 'SYS', notes: 'if AACS used' },
  { no: '2.1.10', domain: 'access', desc: 'AACS server placed in a protected area to prevent unauthorized access',                                            freq: 'A + T',  class1: 'M', class2: 'M', class3: 'M*',  scope: 'SYS', notes: 'if AACS used' },
  { no: '2.1.11', domain: 'access', desc: 'AACS database and log data backed up',                                                                             freq: 'A + T',  class1: 'M', class2: 'M', class3: 'M*',  scope: 'SYS', notes: 'N/A if Landlord-maintained' },
  { no: '2.1.12', domain: 'access', desc: 'Separate network segment for AACS (logical or physical segregation from corporate LAN)',                           freq: 'A',      class1: 'M', class2: 'M', class3: 'M*',  scope: 'SYS', notes: 'N/A if landlord-managed' },
  { no: '2.1.13', domain: 'access', desc: 'All AACS-secured doors have a manual override mechanism for emergency exit',                                       freq: 'A + Q',  class1: 'M', class2: 'M', class3: 'M*',  scope: 'SYS', notes: 'if AACS used' },

  // ── 2.2. Mechanical Access Control ────────────────────────────────────────
  { no: '2.2.1', domain: 'access', desc: 'Authorized user list for mechanical keys reviewed annually by manager with sign-off',                               freq: 'A + T',  class1: 'M*', class2: 'M*', class3: 'M*', scope: 'SYS', notes: '*if mechanical keys used' },
  { no: '2.2.2', domain: 'access', desc: 'Key register used for every key issue and return',                                                                  freq: 'C',      class1: 'M*', class2: 'M*', class3: 'M*', scope: 'SYS', notes: 'if mechanical keys used' },
  { no: '2.2.3', domain: 'access', desc: 'Key register retained for at least 1 year',                                                                        freq: 'A',      class1: 'M*', class2: 'M*', class3: 'M*', scope: 'SYS', notes: 'if mechanical keys used' },
  { no: '2.2.4', domain: 'access', desc: 'Mechanical keys stored in a locked box/cabinet when not in use',                                                   freq: 'Q',      class1: 'M*', class2: 'M*', class3: 'M*', scope: 'SYS', notes: 'if mechanical keys used' },
  { no: '2.2.5', domain: 'access', desc: 'Every key labelled with room/lock number only (no sensitive area names)',                                           freq: 'A',      class1: 'M*', class2: 'M*', class3: 'M*', scope: 'SYS', notes: 'Use room/lock number only' },
  { no: '2.2.6', domain: 'access', desc: 'Emergency mechanical keys available, sealed, and protected from unauthorized access',                               freq: 'M + T',  class1: 'M*', class2: 'M*', class3: 'M*', scope: 'SYS', notes: 'if mechanical keys used' },

  // ── 2.3. Visitor & Temporary Access ────────────────────────────────────────
  { no: '2.3.1', domain: 'access', desc: 'Visitor and temporary card log maintained (paper or electronic registry) for every visit',                          freq: 'C + H',  class1: 'M', class2: 'M', class3: 'M',  scope: 'CLASS', notes: 'Education class optional' },
  { no: '2.3.2', domain: 'access', desc: 'Visitor identity confirmed upon entry (ID document checked)',                                                       freq: 'C',      class1: 'M', class2: 'M', class3: 'M',  scope: 'ALL',   notes: 'No exceptions' },
  { no: '2.3.3', domain: 'access', desc: 'Visitor log captures: name, organisation, date/time, host, badge number',                                          freq: 'C + H',  class1: 'M', class2: 'M', class3: 'M',  scope: 'ALL',   notes: 'All fields required; no blanks' },
  { no: '2.3.4', domain: 'access', desc: 'Visitor logs reviewed and retained per policy',                                                                     freq: 'H + C',  class1: 'M', class2: 'M', class3: 'M',  scope: 'ALL',   notes: '' },
  { no: '2.3.5', domain: 'access', desc: 'Visitors escorted by staff with relevant access rights at all times in protected areas',                            freq: 'C + Q',  class1: 'M', class2: 'M', class3: 'M',  scope: 'AREA',  notes: 'Wherever protected areas exist' },

  // ── 3. Video Surveillance (CCTV / VSS) ────────────────────────────────────
  { no: '3.1',   domain: 'cctv', desc: 'CCTV/VSS admin list maintained, approved, and reviewed at least annually',                                            freq: 'A + T',  class1: 'M', class2: 'M', class3: 'M*', scope: 'SYS', notes: 'N/A if Landlord; *if VSS used' },
  { no: '3.2',   domain: 'cctv', desc: 'CCTV recording equipment and cameras on backup power (UPS/generator)',                                                freq: 'A + Q',  class1: 'M', class2: 'M', class3: 'M*', scope: 'SYS', notes: 'N/A if Landlord' },
  { no: '3.3',   domain: 'cctv', desc: 'CCTV recording equipment (NVR/DVR) located in a secure, protected area',                                             freq: 'A + T',  class1: 'M', class2: 'M', class3: 'M*', scope: 'SYS', notes: 'N/A if Landlord' },
  { no: '3.4',   domain: 'cctv', desc: 'All recorded video has accurate timestamps',                                                                          freq: 'H + T',  class1: 'M', class2: 'M', class3: 'M*', scope: 'SYS', notes: 'N/A if Landlord' },
  { no: '3.5',   domain: 'cctv', desc: 'CCTV system time synchronized with a trustworthy time source (NTP)',                                                  freq: 'A + Q',  class1: 'M', class2: 'M', class3: 'M*', scope: 'SYS', notes: 'N/A if Landlord' },
  { no: '3.6',   domain: 'cctv', desc: 'Clearly visible CCTV warning signs at all monitored entrances and areas',                                             freq: 'Q + T',  class1: 'M', class2: 'M', class3: 'M*', scope: 'SYS', notes: 'If VSS installed (legal-driven)' },
  { no: '3.7',   domain: 'cctv', desc: 'CCTV network logically or physically segregated from EPAM corporate LAN',                                             freq: 'A',      class1: 'M', class2: 'M', class3: 'M*', scope: 'SYS', notes: 'N/A if Landlord' },
  { no: '3.8',   domain: 'cctv', desc: 'CCTV admins have individual user IDs and passwords',                                                                  freq: 'A',      class1: 'M', class2: 'M', class3: 'M*', scope: 'SYS', notes: 'N/A if Landlord' },
  { no: '3.9',   domain: 'cctv', desc: 'CCTV cameras positioned to record individuals entering the monitored area',                                           freq: 'Q + T',  class1: 'M', class2: 'M', class3: 'M*', scope: 'SYS', notes: 'if VSS used' },
  { no: '3.10',  domain: 'cctv', desc: 'Sufficient lighting in place for all cameras without built-in night vision',                                          freq: 'Q',      class1: 'M', class2: 'M', class3: 'M*', scope: 'SYS', notes: 'N/A if Landlord; *if VSS used' },
  { no: '3.11',  domain: 'cctv', desc: 'CCTV monitor screens not visible to unauthorised staff or visitors',                                                  freq: 'Q',      class1: 'M', class2: 'M', class3: 'M*', scope: 'SYS', notes: 'if monitors in EPAM premises' },
  { no: '3.12',  domain: 'cctv', desc: 'Access to CCTV recording system strictly controlled (locked room / login)',                                           freq: 'A + C',  class1: 'M', class2: 'M', class3: 'M*', scope: 'SYS', notes: 'N/A if Landlord' },
  { no: '3.13',  domain: 'cctv', desc: 'CCTV footage retained for a minimum of 30 days (subject to local law)',                                               freq: 'H',      class1: 'M', class2: 'M', class3: 'M*', scope: 'SYS', notes: 'Subject to local privacy law' },
  { no: '3.14',  domain: 'cctv', desc: 'Access to CCTV footage granted only per EPAM global rules; access request process in place',                         freq: 'A + T',  class1: 'M', class2: 'M', class3: 'M*', scope: 'SYS', notes: 'N/A if Landlord' },

  // ── 4. Asset Protection ────────────────────────────────────────────────────
  { no: '4.1.1', domain: 'assets', desc: 'Facility assets (owned/managed by FA) inventoried and tracked; annual physical reconciliation',                     freq: 'A + T',  class1: 'M', class2: 'M', class3: 'M',  scope: 'CLASS', notes: 'Physical spot-check only' },
  { no: '4.1.2', domain: 'assets', desc: 'Facility-related risks (physical security, environmental threats) identified and assessed annually',                 freq: 'A + T',  class1: 'M', class2: 'M', class3: 'M',  scope: 'ALL',   notes: '' },
  { no: '4.2.1', domain: 'assets', desc: 'Equipment placed and protected per EPAM requirements, customer requirements, and local regulations',                freq: 'Q',      class1: 'M', class2: '—', class3: '—',  scope: 'CLASS', notes: 'Class 1 only' },
  { no: '4.2.2', domain: 'assets', desc: 'Equipment manufacturer requirements implemented and maintained',                                                     freq: 'A',      class1: 'M', class2: 'M', class3: 'M',  scope: 'ALL',   notes: '' },
  { no: '4.3.1', domain: 'assets', desc: 'Clear Desk/Screen tours conducted at required frequency (Q=Class 1, H=Class 2, A=Class 3)',                         freq: 'Q/H/A',  class1: 'M', class2: 'M', class3: 'M',  scope: 'CLASS', notes: 'Cadence is the class differentiator' },
  { no: '4.3.2', domain: 'assets', desc: 'Workspaces free of sensitive information; unattended screens locked; no visible passwords',                          freq: 'Q/H/A',  class1: 'M', class2: 'M', class3: 'M',  scope: 'ALL',   notes: 'Verified during clear desk tours' },
  { no: '4.3.3', domain: 'assets', desc: 'Shredders or shred bins available near all shared printers',                                                        freq: 'Q',      class1: 'M', class2: 'M', class3: 'M',  scope: 'ALL',   notes: '' },
  { no: '4.4.1', domain: 'assets', desc: 'Asset transfer to third parties documented; data wipe confirmed; secure packaging used',                            freq: 'T',      class1: 'M', class2: 'M', class3: 'M',  scope: 'ALL',   notes: 'On each transfer event' },
  { no: '4.4.2', domain: 'assets', desc: 'Property removal register maintained for all assets leaving EPAM premises',                                         freq: 'C + H',  class1: 'M', class2: '—', class3: '—',  scope: 'CLASS', notes: 'Class 1 only' },

  // ── 5. Infrastructure & Technical Environment ──────────────────────────────
  { no: '5.1.1', domain: 'infrastructure', desc: 'UPS backup for all security systems (AACS, CCTV, IDS) and critical communications',                         freq: 'A + Q',  class1: 'M', class2: 'M', class3: 'M',  scope: 'AREA/SYS', notes: 'Wherever security systems or protected areas exist' },
  { no: '5.1.2', domain: 'infrastructure', desc: 'Two independent power sources for data centers',                                                             freq: 'A',      class1: 'M', class2: 'M', class3: 'M',  scope: 'AREA',     notes: 'M only if Data Center present' },
  { no: '5.1.3', domain: 'infrastructure', desc: 'EPAM-owned diesel generator (if any) secured, fuelled, and on maintenance schedule',                        freq: 'A + Q',  class1: 'M', class2: 'M', class3: 'M',  scope: 'SYS',      notes: 'M only if EPAM generator exists' },
  { no: '5.2.1', domain: 'infrastructure', desc: 'Air conditioning and ventilation system in place and maintained',                                            freq: 'A + Q',  class1: 'M', class2: '—', class3: '—',  scope: 'CLASS',    notes: 'M Class 1; also M in IT protected areas any class' },
  { no: '5.2.2', domain: 'infrastructure', desc: 'Heating system in place (where required by local climate)',                                                  freq: 'A + Q',  class1: 'M', class2: '—', class3: '—',  scope: 'CLASS',    notes: 'M Class 1 where weather requires' },
  { no: '5.3',   domain: 'infrastructure', desc: 'No water pipes above server/comms racks; proper drainage; no general storage in technical rooms',           freq: 'Q',      class1: 'M', class2: 'M', class3: 'M',  scope: 'AREA',     notes: 'Wherever server/comms rooms exist' },
  { no: '5.4',   domain: 'infrastructure', desc: 'Temperature and humidity monitored daily in EPAM-owned data centres and server rooms',                       freq: 'C + Q',  class1: 'M', class2: 'M', class3: 'M',  scope: 'AREA',     notes: 'M for EPAM-owned spaces' },
  { no: '5.5.1', domain: 'infrastructure', desc: 'EPAM premises, protected areas, and assets covered with monitoring activities',                              freq: 'C + Q',  class1: 'M', class2: 'M', class3: 'M',  scope: 'ALL',      notes: '' },
  { no: '5.5.2', domain: 'infrastructure', desc: 'Monitoring includes: natural surveillance, guard patrols, CCTV review, and alarm monitoring',               freq: 'C',      class1: 'M', class2: 'M', class3: 'M',  scope: 'ALL',      notes: '' },
  { no: '5.6.1', domain: 'infrastructure', desc: 'Key security infrastructure systems on a formal maintenance plan',                                           freq: 'A',      class1: 'M', class2: 'M', class3: '—',  scope: 'CLASS',    notes: 'Class 1 and 2 only' },
  { no: '5.6.2', domain: 'infrastructure', desc: 'Maintenance activities planned, performed, and tracked in maintenance report',                               freq: 'Per plan + A', class1: 'M', class2: 'M', class3: 'O', scope: 'CLASS', notes: 'Plan+report mandatory Class 1 & 2' },
  { no: '5.6.3', domain: 'infrastructure', desc: 'Local Security Coordinator informed of maintenance activities and status quarterly',                          freq: 'Q + T',  class1: 'M', class2: 'M', class3: 'M',  scope: 'ALL',      notes: '' },

  // ── 6. Health, Safety & Environmental ─────────────────────────────────────
  { no: '6.1.1', domain: 'hse', desc: 'Fire alarm system with smoke/heat detectors in all premises and protected areas; annual certification',                 freq: 'A + Q',  class1: 'M', class2: 'M', class3: 'M',  scope: 'CLASS', notes: '' },
  { no: '6.1.2', domain: 'hse', desc: 'Firefighting equipment (extinguishers, systems) inspected, tagged, and recharged at required intervals',               freq: 'A + Q',  class1: 'M', class2: 'M', class3: 'M',  scope: 'CLASS', notes: 'Formal inspection mandatory all classes' },
  { no: '6.1.3', domain: 'hse', desc: 'Local fire safety law requirements met; valid compliance certificates in place',                                        freq: 'A',      class1: 'M', class2: 'M', class3: 'M',  scope: 'ALL',   notes: '' },
  { no: '6.2.1', domain: 'hse', desc: 'Evacuation routes clear and marked with visible signs at all times',                                                   freq: 'Q + C',  class1: 'M', class2: 'M', class3: 'M',  scope: 'ALL',   notes: '' },
  { no: '6.2.2', domain: 'hse', desc: 'Emergency voice alarm communication system in place and tested annually (Class 1, >500 workplaces)',                   freq: 'A + Q',  class1: 'M', class2: '—', class3: '—',  scope: 'CLASS', notes: 'Class 1 only (>500 workplaces)' },
  { no: '6.2.3', domain: 'hse', desc: 'Fire/evacuation drills conducted at least annually per local law or BCP schedule',                                     freq: 'A',      class1: 'M', class2: 'M', class3: 'M',  scope: 'ALL',   notes: '' },
  { no: '6.3',   domain: 'hse', desc: 'Compliance with local environmental regulations (waste, hazardous materials, energy)',                                  freq: 'A + C',  class1: 'M', class2: 'M', class3: 'M',  scope: 'ALL',   notes: 'Confirm scope with Legal/HSE' },
  { no: '6.4',   domain: 'hse', desc: 'Annual physical security training for security guards, cleaners, and external service providers',                       freq: 'A + T',  class1: 'M', class2: 'M', class3: 'M',  scope: 'ALL',   notes: 'N/A if landlord guards outside EPAM perimeter' },
  { no: '6.5',   domain: 'hse', desc: 'Routine safety inspections at same cadence as office tours (physical hazards, floor integrity, safety equipment)',      freq: 'Q/H/A',  class1: 'M', class2: 'M', class3: 'M',  scope: 'CLASS', notes: 'Cadence tied to office tours' },

  // ── 7. Vendor Management ──────────────────────────────────────────────────
  { no: '7.1', domain: 'vendor', desc: 'Maintained list of all facility-related vendors with service scope',                                                   freq: 'A + T',  class1: 'M', class2: 'M', class3: 'M',  scope: 'ALL', notes: '' },
  { no: '7.2', domain: 'vendor', desc: 'All facility vendor contracts signed by both parties and not expired',                                                 freq: 'A + T',  class1: 'M', class2: 'M', class3: 'M',  scope: 'ALL', notes: '' },
  { no: '7.3', domain: 'vendor', desc: 'NDA / confidentiality clause present in vendor contracts or as a separate agreement',                                  freq: 'A + T',  class1: 'M', class2: 'M', class3: 'M',  scope: 'ALL', notes: '' },
  { no: '7.4', domain: 'vendor', desc: 'Documented SLAs and responsibilities for all landlord-provided facility services',                                     freq: 'A + T',  class1: 'M', class2: 'M', class3: 'M',  scope: 'ALL', notes: 'If landlord provides services' },
  { no: '7.5', domain: 'vendor', desc: 'Formal annual review of vendor SLA adherence, incident handling, and performance',                                     freq: 'A + C',  class1: 'M', class2: 'M', class3: 'M',  scope: 'ALL', notes: '' },

  // ── 8. Security Operations & Governance ───────────────────────────────────
  { no: '8.1.1', domain: 'governance', desc: 'Security awareness communication sent to all employees before audits or at least annually',                      freq: 'T + A',  class1: 'M', class2: 'M', class3: 'M',  scope: 'ALL', notes: '' },
  { no: '8.2.1', domain: 'governance', desc: 'Access lists for AACS and protected areas updated on every employee onboarding and offboarding',                 freq: 'T',      class1: 'M', class2: 'M', class3: 'M',  scope: 'ALL', notes: 'If protected areas exist' },
  { no: '8.2.2', domain: 'governance', desc: 'AACS/CCTV admin access updated on admin staff onboarding/offboarding',                                          freq: 'T',      class1: 'M', class2: 'M', class3: 'M',  scope: 'SYS', notes: 'If EPAM-managed systems' },
  { no: '8.2.3', domain: 'governance', desc: 'Keys and assets returned during offboarding and recorded in registry',                                           freq: 'T',      class1: 'M', class2: 'M', class3: 'M',  scope: 'ALL', notes: '' },
  { no: '8.3.1', domain: 'governance', desc: 'Business Continuity / Disaster Recovery Plan maintained and reviewed annually',                                  freq: 'A',      class1: 'M', class2: 'M', class3: 'M',  scope: 'ALL', notes: 'If applicable; confirm with BCPD' },
  { no: '8.3.2', domain: 'governance', desc: 'Business Continuity testing performed per approved schedule',                                                    freq: 'Per schedule', class1: 'M', class2: 'M', class3: 'M', scope: 'ALL', notes: 'If applicable; per schedule' },
]

// ── Office Tour Checklist — 7 phases, 39 items ────────────────────────────────
// Source: Revised_Office_Tour_Checklist_Walkthrough.xlsx — Main sheet
export const TOUR_PHASES = [
  {
    id: 'phase1',
    label: 'Phase 1 — Reception & Entrance',
    instruction: 'Walk in as a visitor would. Observe how reception manages access.',
    items: [
      { row: 1,  controlRef: '2.3.2',  domain: 'access',  check: 'Visitor ID verification',                   goodLooksLike: 'Reception asks for ID document and records it before granting access' },
      { row: 2,  controlRef: '2.3.5',  domain: 'access',  check: 'Visitor escort in place',                   goodLooksLike: 'Every visitor in a protected area is accompanied by an EPAM staff member' },
      { row: 3,  controlRef: '2.1.1',  domain: 'access',  check: 'Individual badge use at entry',             goodLooksLike: 'Each person taps individual card; no shared or held-open access observed' },
    ],
  },
  {
    id: 'phase2',
    label: 'Phase 2 — Office Perimeter & Entry Points',
    instruction: 'Walk the full outer boundary. Check all doors, barriers, and signage.',
    items: [
      { row: 4,  controlRef: '1.1',    domain: 'perimeter', check: 'Closed physical perimeter intact',        goodLooksLike: 'Solid walls, all doors closed or controlled; no unmonitored gaps' },
      { row: 5,  controlRef: '1.4',    domain: 'perimeter', check: 'Emergency exits & inactive doors secured', goodLooksLike: 'Each door has at minimum one control (alarm / guard / electronic lock)' },
      { row: 6,  controlRef: '1.5',    domain: 'perimeter', check: 'Loading/receiving area controls in place', goodLooksLike: 'Minimum one security measure present (camera, guard, lock, intercom)' },
      { row: 7,  controlRef: '3.6',    domain: 'cctv',      check: 'CCTV warning signs visible',              goodLooksLike: 'Sign at eye level, readable, at each monitored entrance' },
    ],
  },
  {
    id: 'phase3',
    label: 'Phase 3 — General Office Floor',
    instruction: 'Walk all open areas, corridors, meeting rooms, and print stations.',
    items: [
      { row: 8,  controlRef: '1.6',    domain: 'perimeter', check: 'Cable protection — all runs in trunking or conduit',      goodLooksLike: 'No exposed or unsecured cable runs in accessible areas' },
      { row: 9,  controlRef: '4.3.1',  domain: 'assets',    check: 'Clear desk tour being conducted at required frequency',   goodLooksLike: 'Evidence of recent tour record; cadence matches office class' },
      { row: 10, controlRef: '4.3.2a', domain: 'assets',    check: 'Sensitive papers absent from desks',                     goodLooksLike: 'All desks clear of sensitive documents; drawers/cabinets locked' },
      { row: 11, controlRef: '4.3.2b', domain: 'assets',    check: 'Unattended screens locked',                              goodLooksLike: 'All unattended screens show lock screen; no active sessions visible' },
      { row: 12, controlRef: '4.3.2c', domain: 'assets',    check: 'No passwords or credentials visible',                    goodLooksLike: 'No sticky notes, whiteboards, or visible credentials anywhere' },
      { row: 13, controlRef: '4.3.3',  domain: 'assets',    check: 'Shredder / shred bin near shared printers',              goodLooksLike: 'Shredder present, functional, and not overflowing' },
      { row: 14, controlRef: '4.2.1',  domain: 'assets',    check: 'Equipment safely placed and secured',                    goodLooksLike: 'All equipment cable-locked or in secured furniture; no loose servers' },
      { row: 15, controlRef: '3.9',    domain: 'cctv',      check: 'Camera condition and coverage correct',                  goodLooksLike: 'All cameras operational, lenses clean, aimed at entry/key zones' },
      { row: 16, controlRef: '3.10',   domain: 'cctv',      check: 'Lighting adequate for cameras',                          goodLooksLike: 'Adequate lighting in all camera zones; no dark blind spots' },
      { row: 17, controlRef: '3.11',   domain: 'cctv',      check: 'CCTV monitor screens not visible to unauthorised people', goodLooksLike: 'Monitor screens face away from public areas or are privacy-screened' },
      { row: 18, controlRef: '6.1.1',  domain: 'hse',       check: 'Smoke/heat detectors present and unobstructed',          goodLooksLike: 'Detector present in every zone; no items hung from or blocking detector' },
      { row: 19, controlRef: '6.1.2',  domain: 'hse',       check: 'Fire extinguishers in place, tagged, and in-date',       goodLooksLike: 'Unblocked, tagged with valid inspection date, pressure gauge in green' },
      { row: 20, controlRef: '6.2.1',  domain: 'hse',       check: 'Evacuation routes clear and marked',                    goodLooksLike: 'Routes completely clear; green exit signs illuminated and visible' },
      { row: 21, controlRef: '6.2.2',  domain: 'hse',       check: 'Voice alarm speakers present (Class 1 offices)',         goodLooksLike: 'Speakers present in all areas; last test date on record' },
      { row: 22, controlRef: '6.5',    domain: 'hse',       check: 'Physical hazards and floor safety',                     goodLooksLike: 'No hazards; floor intact; safety equipment accessible' },
    ],
  },
  {
    id: 'phase4',
    label: 'Phase 4 — Protected Areas',
    instruction: 'Visit each protected area (server room, comms room, ODC). Repeat these checks for each.',
    items: [
      { row: '23a', controlRef: '1.2',    domain: 'perimeter', check: 'Dedicated access list for protected area in place',    goodLooksLike: 'Written list on file with named individuals; reviewed within last 12 months' },
      { row: '23b', controlRef: '1.2',    domain: 'access',    check: 'Access control mechanism on protected area door',      goodLooksLike: 'Card reader or equivalent; reader responds to authorised card only' },
      { row: '23c', controlRef: '1.2',    domain: 'access',    check: 'Door auto-closes and self-latches',                   goodLooksLike: 'Door swings shut completely and latches without manual assistance' },
      { row: '23d', controlRef: '1.2',    domain: 'access',    check: 'If no auto-close: additional compensating control',   goodLooksLike: 'If door does not auto-close, a compensating control (guard, alarm) is present' },
      { row: 24,    controlRef: '2.1.13', domain: 'access',    check: 'Manual exit override mechanism accessible from inside', goodLooksLike: 'Physical green break-glass or push-bar for emergency exit from inside' },
      { row: 25,    controlRef: '2.1.10', domain: 'access',    check: 'AACS card readers intact and tamper-evident',         goodLooksLike: 'Readers intact, flush to wall; no signs of tampering or forced access' },
      { row: 26,    controlRef: '2.1.10', domain: 'access',    check: 'AACS server in locked, protected location',           goodLooksLike: 'Server in a locked room or secure cabinet; access restricted to admins' },
      { row: 27,    controlRef: '3.3',    domain: 'cctv',      check: 'CCTV NVR/DVR in a locked, secure room',              goodLooksLike: 'NVR in a locked room; access log or key register for entry' },
      { row: 28,    controlRef: '5.3',    domain: 'infrastructure', check: 'No water pipes above racks; no general storage', goodLooksLike: 'No water-bearing pipes directly above racks; room used only for IT equipment' },
      { row: 29,    controlRef: '5.4',    domain: 'infrastructure', check: 'Temperature and humidity monitoring in place',   goodLooksLike: 'Thermometer + hygrometer present; readings within safe range (18–27°C, 40–60% RH)' },
    ],
  },
  {
    id: 'phase5',
    label: 'Phase 5 — Key Storage',
    instruction: 'Visit the location where mechanical keys are stored.',
    items: [
      { row: 30, controlRef: '2.2.4', domain: 'access', check: 'Key cabinet/box locked and secured',   goodLooksLike: 'Cabinet LOCKED; location in a secure area; key register present alongside' },
      { row: 31, controlRef: '2.2.5', domain: 'access', check: 'Keys labelled with room/lock number',  goodLooksLike: 'All keys tagged with room or lock number only; no sensitive area names on labels' },
    ],
  },
  {
    id: 'phase6',
    label: 'Phase 6 — Infrastructure & Utilities',
    instruction: 'Visit UPS locations, generator room (if present), and HVAC areas.',
    items: [
      { row: 32, controlRef: '5.1.1', domain: 'infrastructure', check: 'UPS for security systems healthy',          goodLooksLike: 'UPS green indicator; runtime ≥60 min on battery; no alarms' },
      { row: 33, controlRef: '3.2',   domain: 'infrastructure', check: 'UPS for CCTV/NVR healthy',                 goodLooksLike: 'CCTV UPS green; runtime ≥60 min on battery; no error codes' },
      { row: 34, controlRef: '5.1.3', domain: 'infrastructure', check: 'Diesel generator secured and fuelled',     goodLooksLike: 'Generator secured; fuelled; no alarms; maintenance log up-to-date (if present)' },
      { row: 35, controlRef: '5.2.1', domain: 'infrastructure', check: 'AC / Ventilation operational',             goodLooksLike: 'AC running, quiet, no warning lights; airflow confirmed in server areas' },
      { row: 36, controlRef: '5.2.2', domain: 'infrastructure', check: 'Heating system operational (if required)', goodLooksLike: 'Heating working where applicable; no cold spots in protected areas' },
    ],
  },
  {
    id: 'phase7',
    label: 'Phase 7 — Security System Quick Checks',
    instruction: 'Sit at the CCTV / AACS workstation. Verify system health and configuration.',
    items: [
      { row: 37, controlRef: '3.4',  domain: 'cctv', check: 'CCTV timestamps visible and correct',           goodLooksLike: 'Timestamp clearly visible on all live feeds; time matches actual time (±1 min)' },
      { row: 38, controlRef: '3.12', domain: 'cctv', check: 'CCTV access requires login',                    goodLooksLike: 'System accessible only after username + password authentication' },
      { row: 39, controlRef: '3.5',  domain: 'cctv', check: 'CCTV retention period ≥30 days confirmed',     goodLooksLike: 'Oldest stored footage ≥30 days old (or maximum allowed by local law)' },
    ],
  },
]

// ── Checklist templates (used in Maintenance section expandable cards) ────────
// Organised by domain → frequency period → actionable checklist items
// Items reference the Office Tour walkthrough and recurring control review tasks
export const CHECKLISTS = {
  perimeter: {
    officeTour: [
      'Walk the full office perimeter — confirm walls, barriers, and all doors are intact and secure (Control 1.1)',
      'Check every emergency exit and inactive door for at least one functioning control: alarm, guard, or electronic lock (Control 1.4)',
      'If loading/receiving area exists: verify at least one security measure is in place and functioning (Control 1.5)',
      'Inspect all visible cable runs — confirm power, telecom, and security cables are in trunking, conduit, or ducts (Control 1.6)',
    ],
    annual: [
      'Verify fire-proof walls/doors/suppression system certification for any data centre (Control 1.3)',
      'After any construction or layout change: reassess perimeter integrity and update assessment record (Control 1.1 triggered)',
    ],
  },
  access: {
    officeTour: [
      'Confirm visitor ID is checked at reception before granting access; review visitor log entry completeness (Control 2.3.2 / 2.3.3)',
      'Verify visitors in protected areas are escorted by authorised staff at all times (Control 2.3.5)',
      'Observe entry in action: confirm individual card tap is used — no tailgating or shared access observed (Control 2.1.1)',
      'Inspect each protected area door: access control reader present, door auto-closes, auto-latches (Control 1.2 / 2.1.13)',
      'Verify AACS card readers are intact and show no signs of tampering (Control 2.1.10)',
      'Confirm AACS server is in a locked, protected room or cabinet (Control 2.1.10)',
      'Check key cabinet is locked; key register is present and current (Control 2.2.4)',
      'Confirm all keys are labelled with room/lock number only — no sensitive area names (Control 2.2.5)',
    ],
    monthly: [
      'Check emergency master card seal integrity — seal must be unbroken; record check date (Control 2.1.2)',
      'Check emergency mechanical key seal — unbroken seal confirms key has not been used (Control 2.2.6)',
    ],
    semiAnnual: [
      'Verify AACS logs are stored and accessible; confirm oldest records are at least 6 months old (Control 2.1.7)',
      'Review visitor log for completeness and confirm logs are retained per policy (Control 2.3.4)',
    ],
    annual: [
      'Conduct formal AACS admin list review with manager sign-off; deactivate access for leavers (Control 2.1.3)',
      'Review authorized mechanical key user list with manager sign-off; update for any changes (Control 2.2.1)',
      'Confirm AACS database and logs are backed up and recovery has been tested (Control 2.1.11)',
      'Verify AACS is on a segregated network — confirm with IT team (Control 2.1.12)',
      'Test manual emergency override on all AACS-secured doors (Control 2.1.13)',
      'Confirm key register records are available going back at least 1 year (Control 2.2.3)',
    ],
  },
  cctv: {
    officeTour: [
      'Walk all camera zones: confirm each camera is operational, lens clean, and aimed at the correct area (Control 3.9)',
      'Check lighting in all camera zones: confirm adequate light for cameras without night vision (Control 3.10)',
      'Confirm CCTV warning signs are posted at all monitored entrances at eye level (Control 3.6)',
      'Verify CCTV monitor screens are not visible to unauthorised staff or visitors (Control 3.11)',
      'Confirm NVR/DVR is located in a locked, secured room or cabinet (Control 3.3)',
      'At CCTV workstation: verify timestamps on all feeds are correct (±1 minute of actual time) (Control 3.4)',
      'Confirm CCTV system login requires username and password (Control 3.12)',
      'Confirm oldest stored footage is at least 30 days old (subject to local law) (Control 3.5 / 3.13)',
    ],
    semiAnnual: [
      'Check CCTV footage retention: confirm minimum 30-day retention (or maximum permitted by local law) (Control 3.13)',
    ],
    annual: [
      'Conduct formal CCTV admin list review with sign-off; remove access for leavers (Control 3.1)',
      'Perform annual UPS load test for CCTV/NVR power backup; confirm ≥60 min runtime (Control 3.2)',
      'Verify CCTV network is logically or physically segregated from corporate LAN — confirm with IT (Control 3.7)',
      'Review and confirm CCTV footage access request process is in place (Control 3.14)',
    ],
  },
  assets: {
    officeTour: [
      'Conduct clear desk tour: check all desks for visible sensitive documents, unlocked screens, or exposed credentials (Controls 4.3.1 / 4.3.2)',
      'Confirm shredders or shred bins are present and accessible near every shared printer (Control 4.3.3)',
      'Inspect equipment placement: confirm servers, workstations, and specialist equipment are secured against theft (Control 4.2.1)',
    ],
    annual: [
      'Perform full asset inventory reconciliation: compare physical assets against asset register (Control 4.1.1)',
      'Conduct annual facility risk assessment covering physical security and environmental threats (Control 4.1.2)',
      'Review equipment manufacturer requirements: confirm all maintenance requirements are implemented (Control 4.2.2)',
      'Review property removal register: confirm all asset transfers were documented and data wipe confirmed (Control 4.4.1 / 4.4.2)',
    ],
  },
  infrastructure: {
    officeTour: [
      'Check UPS for security systems (AACS/CCTV/IDS): green indicator light, no error codes, confirm runtime ≥60 min (Control 5.1.1)',
      'Inspect server/comms room: no water-bearing pipes directly above racks; no general storage in room (Control 5.3)',
      'Check temperature/humidity display: readings within safe range (18–27°C, 40–60% RH) (Control 5.4)',
      'Check HVAC/AC unit in server areas: running, no warning lights, airflow confirmed (Control 5.2.1)',
      'Check heating system where required: functional, no alarms (Control 5.2.2)',
      'Check diesel generator (if present): secured, fuelled, no alarms, maintenance log current (Control 5.1.3)',
    ],
    annual: [
      'Annual UPS load test to rated capacity; replace battery if capacity below 80% (Control 5.1.1)',
      'Verify two independent power sources for data centre — confirm with landlord/provider (Control 5.1.2)',
      'Create or update the annual security infrastructure maintenance plan (Control 5.6.1)',
      'Annual review of maintenance plan completeness and tracking (Control 5.6.2)',
      'Quarterly update to Local Security Coordinator on maintenance status (Control 5.6.3)',
    ],
  },
  hse: {
    officeTour: [
      'Check smoke/heat detectors in all zones: present, unobstructed, no fault indicator lights (Control 6.1.1)',
      'Check fire extinguishers: in place, unblocked, valid inspection tag, pressure gauge in green zone (Control 6.1.2)',
      'Walk all evacuation routes: completely clear, green exit signs illuminated, directional arrows visible (Control 6.2.1)',
      'Verify emergency voice alarm speakers present in all areas (Class 1 offices, >500 workplaces) (Control 6.2.2)',
      'Check for physical hazards: floor integrity, no obstructions, safety equipment accessible (Control 6.5)',
    ],
    annual: [
      'Annual fire alarm system test and certification by qualified engineer (Control 6.1.1)',
      'Annual formal inspection of all firefighting equipment by certified provider; recharge where needed (Control 6.1.2)',
      'Confirm local fire safety certificate is valid and in scope (Control 6.1.3)',
      'Conduct fire/evacuation drill; record participation; review with Fire Safety Officer (Control 6.2.3)',
      'Deliver annual physical security awareness training to security guards, cleaners, and contractors (Control 6.4)',
      'Review compliance with local environmental regulations (waste, hazardous materials) (Control 6.3)',
    ],
  },
  vendor: {
    annual: [
      'Review and update the list of all facility-related vendors with service scope (Control 7.1)',
      'Check contract expiry dates for all facility vendors; renew or flag for legal review (Control 7.2)',
      'Confirm NDA / confidentiality clause is present in every vendor contract (Control 7.3)',
      'Review documentation of SLAs and responsibilities for landlord-provided services (Control 7.4)',
      'Conduct formal vendor performance review: SLA adherence, incident handling, response times (Control 7.5)',
    ],
    triggered: [
      'On new vendor onboarding: verify contract is signed, NDA in place, and vendor added to list (Controls 7.1–7.3)',
    ],
  },
  governance: {
    triggered: [
      'Before each audit (or at least annually): send security awareness communication to all staff (Control 8.1.1)',
      'On every employee onboarding/offboarding: update AACS access lists and physical area lists (Control 8.2.1)',
      'On admin staff change: update AACS and CCTV admin accounts; deactivate departing admin (Control 8.2.2)',
      'On every offboarding: collect and record return of all keys, access cards, and EPAM assets (Control 8.2.3)',
    ],
    annual: [
      'Review and re-approve the Business Continuity / Disaster Recovery Plan (Control 8.3.1)',
      'Conduct Business Continuity test per approved schedule; document results (Control 8.3.2)',
    ],
  },
}

// ── Physical security devices (per location) ──────────────────────────────────
// Devices represent monitored physical/technical equipment mapped to control domains
function makeDevices(locId) {
  const seed = locId.charCodeAt(0)
  const r    = (n) => (seed * 31 + n) % 4  // pseudo-random 0–3

  return [
    // Perimeter sensors & doors
    { id: `${locId}-door-01`,    system: 'perimeter',      label: 'Main Entrance Door Sensor',    status: STATUS.OK,                                         lastSeen: minsAgo(2)   },
    { id: `${locId}-door-02`,    system: 'perimeter',      label: 'Emergency Exit Door A',         status: r(5) === 0 ? STATUS.FAULT : STATUS.OK,             lastSeen: minsAgo(r(5) === 0 ? 180 : 5)  },
    { id: `${locId}-door-03`,    system: 'perimeter',      label: 'Emergency Exit Door B',         status: STATUS.OK,                                         lastSeen: minsAgo(8)   },
    { id: `${locId}-sensor-01`,  system: 'perimeter',      label: 'Perimeter Zone 1 Sensor',       status: r(0) === 3 ? STATUS.WARN : STATUS.OK,              lastSeen: minsAgo(r(0) === 3 ? 75 : 5)   },
    { id: `${locId}-sensor-02`,  system: 'perimeter',      label: 'Loading Bay Door Sensor',        status: STATUS.OK,                                         lastSeen: minsAgo(10)  },

    // Access control readers
    { id: `${locId}-cr-01`,      system: 'access',         label: 'Main Entrance Card Reader',     status: STATUS.OK,                                         lastSeen: minsAgo(1)   },
    { id: `${locId}-cr-02`,      system: 'access',         label: 'Server Room Card Reader',        status: STATUS.OK,                                         lastSeen: minsAgo(2)   },
    { id: `${locId}-cr-03`,      system: 'access',         label: 'Data Centre Card Reader',        status: r(3) === 2 ? STATUS.OFFLINE : STATUS.OK,           lastSeen: minsAgo(r(3) === 2 ? 1200 : 5) },

    // CCTV cameras
    { id: `${locId}-cam-01`,     system: 'cctv',           label: 'Lobby Camera 1',                status: STATUS.OK,                                         lastSeen: minsAgo(3)   },
    { id: `${locId}-cam-02`,     system: 'cctv',           label: 'Lobby Camera 2',                status: r(1) === 0 ? STATUS.FAULT : STATUS.OK,             lastSeen: minsAgo(r(1) === 0 ? 140 : 1)  },
    { id: `${locId}-cam-03`,     system: 'cctv',           label: 'Car Park Camera',               status: STATUS.OK,                                         lastSeen: minsAgo(2)   },
    { id: `${locId}-cam-04`,     system: 'cctv',           label: 'Server Room Camera',            status: STATUS.OK,                                         lastSeen: minsAgo(1)   },
    { id: `${locId}-cam-05`,     system: 'cctv',           label: 'Emergency Exit Camera',         status: r(2) === 1 ? STATUS.WARN : STATUS.OK,              lastSeen: minsAgo(r(2) === 1 ? 60 : 2)  },
    { id: `${locId}-nvr-01`,     system: 'cctv',           label: 'NVR Recording Unit',            status: STATUS.OK,                                         lastSeen: minsAgo(30)  },

    // Infrastructure — UPS & HVAC
    { id: `${locId}-ups-01`,     system: 'infrastructure', label: 'UPS — Security Systems',        status: STATUS.OK,                                         lastSeen: minsAgo(30)  },
    { id: `${locId}-ups-02`,     system: 'infrastructure', label: 'UPS — CCTV / NVR',             status: r(4) === 1 ? STATUS.WARN : STATUS.OK,              lastSeen: minsAgo(r(4) === 1 ? 90 : 30) },
    { id: `${locId}-hvac-01`,    system: 'infrastructure', label: 'HVAC Unit (Server Room)',       status: STATUS.OK,                                         lastSeen: minsAgo(15)  },

    // HSE — fire detection & emergency lighting
    { id: `${locId}-fire-01`,    system: 'hse',            label: 'Fire Detection Panel',          status: STATUS.OK,                                         lastSeen: daysAgo(1)   },
    { id: `${locId}-em-01`,      system: 'hse',            label: 'Emergency Lighting — Floor 1',  status: STATUS.OK,                                         lastSeen: minsAgo(10)  },
    { id: `${locId}-em-02`,      system: 'hse',            label: 'Emergency Lighting — Floor 2',  status: r(1) === 2 ? STATUS.FAULT : STATUS.OK,             lastSeen: minsAgo(r(1) === 2 ? 200 : 8) },
  ]
}

// ── Scheduled checks (per location) ──────────────────────────────────────────
// Based on control review frequencies in Revised_Control_Library.xlsx
// controlRef field is new — links each check back to the source control number
export function makeChecks(locId) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const checks = []
  let seq = 1

  function add(system, label, freq, dueOffset, assignee, status = CHECK_STATUS.UPCOMING, controlRef = '') {
    const due = new Date(today)
    due.setDate(due.getDate() + dueOffset)
    checks.push({
      id:          `${locId}-chk-${seq++}`,
      system,
      label,
      frequency:   freq,
      dueDate:     due.toISOString(),
      assignee,
      status,
      controlRef,
      completedAt: status === CHECK_STATUS.DONE ? new Date(due.getTime() - 3_600_000).toISOString() : null,
      notes:       '',
    })
  }

  // ── Perimeter (2.1) ──────────────────────────────────────────────────────
  add('perimeter', 'Office tour: Physical perimeter integrity check',             'Quarterly',  0,  'Facility Manager',         CHECK_STATUS.PENDING,  '1.1')
  add('perimeter', 'Office tour: Emergency exit & inactive door controls',        'Quarterly',  5,  'Facility Manager',         CHECK_STATUS.UPCOMING, '1.4')
  add('perimeter', 'Office tour: Cable protection inspection',                    'Quarterly', -3,  'Facility Manager',         CHECK_STATUS.OVERDUE,  '1.6')

  // ── Access Control (2.2) ─────────────────────────────────────────────────
  add('access',    'Office tour: Visitor ID verification at reception',           'Quarterly',  0,  'Security Guard',           CHECK_STATUS.PENDING,  '2.3.2')
  add('access',    'Office tour: AACS server in protected area verified',         'Quarterly',  5,  'IT Security',              CHECK_STATUS.UPCOMING, '2.1.10')
  add('access',    'Monthly master card & emergency key seal integrity check',    'Monthly',   -1,  'Facility Manager',         CHECK_STATUS.DONE,     '2.1.2 / 2.2.6')
  add('access',    'Semi-annual AACS log storage verification (min 6 months)',    'Semi-Annual',-7, 'IT Security',              CHECK_STATUS.OVERDUE,  '2.1.7')
  add('access',    'Annual AACS admin list review and sign-off',                  'Annual',    90,  'Facility Manager',         CHECK_STATUS.UPCOMING, '2.1.3')
  add('access',    'Annual mechanical key authorized user list review',           'Annual',   120,  'Facility Manager',         CHECK_STATUS.UPCOMING, '2.2.1')

  // ── CCTV (2.3) ──────────────────────────────────────────────────────────
  add('cctv',      'Office tour: Camera condition, coverage, and warning signs',  'Quarterly',  0,  'Security Guard',           CHECK_STATUS.PENDING,  '3.6 / 3.9 / 3.11')
  add('cctv',      'Office tour: CCTV NVR/DVR in secure location confirmed',     'Quarterly',  5,  'IT Security',              CHECK_STATUS.UPCOMING, '3.3')
  add('cctv',      'Office tour: CCTV timestamps and login verification',         'Quarterly', -2,  'IT Security',              CHECK_STATUS.DONE,     '3.4 / 3.12')
  add('cctv',      'Semi-annual footage retention check (min 30 days)',           'Semi-Annual',45, 'IT Security',              CHECK_STATUS.UPCOMING, '3.13')
  add('cctv',      'Annual CCTV admin list review and sign-off',                  'Annual',   120,  'IT Security',              CHECK_STATUS.UPCOMING, '3.1')

  // ── Asset Protection (2.4) ──────────────────────────────────────────────
  add('assets',    'Office tour: Clear desk and screen tour',                     'Quarterly',  0,  'Facility Manager',         CHECK_STATUS.PENDING,  '4.3.1 / 4.3.2')
  add('assets',    'Office tour: Equipment placement and security check',         'Quarterly',  5,  'Facility Manager',         CHECK_STATUS.UPCOMING, '4.2.1')
  add('assets',    'Annual asset inventory reconciliation',                       'Annual',    60,  'Facility Manager',         CHECK_STATUS.UPCOMING, '4.1.1')
  add('assets',    'Annual facility risk assessment (physical + environmental)',  'Annual',    90,  'Facility Manager',         CHECK_STATUS.UPCOMING, '4.1.2')

  // ── Infrastructure (2.5) ────────────────────────────────────────────────
  add('infrastructure', 'Office tour: UPS health check for security systems',    'Quarterly',  0,  'IT Infrastructure',        CHECK_STATUS.PENDING,  '5.1.1')
  add('infrastructure', 'Office tour: Server room conditions and water risk',     'Quarterly',  5,  'IT Infrastructure',        CHECK_STATUS.UPCOMING, '5.3')
  add('infrastructure', 'Office tour: Temperature and humidity check',            'Quarterly', -1,  'IT Infrastructure',        CHECK_STATUS.DONE,     '5.4')
  add('infrastructure', 'Annual UPS load test to rated capacity',                 'Annual',   120,  'IT Infrastructure',        CHECK_STATUS.UPCOMING, '5.1.1')
  add('infrastructure', 'Annual security infrastructure maintenance plan review', 'Annual',    30,  'Facility Manager',         CHECK_STATUS.UPCOMING, '5.6.1 / 5.6.2')

  // ── Health, Safety & Environment (2.6) ──────────────────────────────────
  add('hse',       'Office tour: Fire detectors, extinguishers, evacuation routes','Quarterly', 0, 'Fire Safety Officer',      CHECK_STATUS.PENDING,  '6.1.1 / 6.1.2 / 6.2.1')
  add('hse',       'Office tour: Physical hazards and floor safety inspection',   'Quarterly',  5,  'Facility Manager',         CHECK_STATUS.UPCOMING, '6.5')
  add('hse',       'Annual fire alarm system test and certification',             'Annual',    -5,  'Fire Safety Officer',      CHECK_STATUS.FAILED,   '6.1.1')
  add('hse',       'Annual firefighting equipment formal inspection',             'Annual',    45,  'Fire Safety Officer',      CHECK_STATUS.UPCOMING, '6.1.2')
  add('hse',       'Annual fire/evacuation drill',                               'Annual',    60,  'Facility Manager',         CHECK_STATUS.UPCOMING, '6.2.3')

  // ── Vendor Management (2.7) ─────────────────────────────────────────────
  add('vendor',    'Annual vendor list and contract review',                      'Annual',    -2,  'Facility Manager',         CHECK_STATUS.DONE,     '7.1 / 7.2 / 7.3')
  add('vendor',    'Annual SLA adherence and vendor performance review',          'Annual',    45,  'Facility Manager',         CHECK_STATUS.UPCOMING, '7.5')

  // ── Security Operations & Governance (2.8) ──────────────────────────────
  add('governance','Security awareness communication to staff',                  'Triggered',   0,  'Local Security Coord.',    CHECK_STATUS.PENDING,  '8.1.1')
  add('governance','Annual Business Continuity Plan review and re-approval',     'Annual',    90,  'Local Security Coord.',    CHECK_STATUS.UPCOMING, '8.3.1')

  return checks
}

// ── Alerts / CAPA items ───────────────────────────────────────────────────────
// Reference control numbers to link findings back to the control library
export function makeAlerts(locId) {
  return [
    {
      id:         `${locId}-alt-01`,
      severity:   'critical',
      system:     'cctv',
      controlRef: '3.13',
      message:    'Control 3.13: CCTV footage retention is below the 30-day minimum — immediate remediation required',
      ts:         minsAgo(137),
      ack:        false,
    },
    {
      id:         `${locId}-alt-02`,
      severity:   'critical',
      system:     'hse',
      controlRef: '6.1.1',
      message:    'Control 6.1.1: Annual fire alarm system certification is OVERDUE — test not completed by deadline',
      ts:         daysAgo(5),
      ack:        false,
    },
    {
      id:         `${locId}-alt-03`,
      severity:   'high',
      system:     'access',
      controlRef: '2.1.7',
      message:    'Control 2.1.7: AACS log storage verification 7 days OVERDUE — semi-annual due date passed',
      ts:         daysAgo(7),
      ack:        false,
    },
    {
      id:         `${locId}-alt-04`,
      severity:   'high',
      system:     'perimeter',
      controlRef: '1.4',
      message:    'Control 1.4: Emergency exit door (Floor 2) reported unsecured — no functioning control detected',
      ts:         daysAgo(1),
      ack:        false,
    },
    {
      id:         `${locId}-alt-05`,
      severity:   'medium',
      system:     'cctv',
      controlRef: '3.9',
      message:    'Control 3.9: Camera blind spot identified at server room entrance — repositioning required',
      ts:         minsAgo(75),
      ack:        false,
    },
    {
      id:         `${locId}-alt-06`,
      severity:   'medium',
      system:     'infrastructure',
      controlRef: '5.1.1',
      message:    'Control 5.1.1: UPS battery runtime below 60-minute minimum threshold — replacement due',
      ts:         minsAgo(90),
      ack:        false,
    },
    {
      id:         `${locId}-alt-07`,
      severity:   'low',
      system:     'access',
      controlRef: '2.2.4',
      message:    'Control 2.2.4: Key cabinet found unlocked during monthly check — staff reminded, re-locked',
      ts:         minsAgo(1200),
      ack:        true,
    },
    {
      id:         `${locId}-alt-08`,
      severity:   'info',
      system:     'governance',
      controlRef: '8.1.1',
      message:    'Control 8.1.1: Pre-audit security awareness communication due before upcoming ISO 27001 review',
      ts:         minsAgo(60),
      ack:        false,
    },
  ]
}

// ── Visitor log ───────────────────────────────────────────────────────────────
// Shape matches Template_Visitors&TempCardRegistry.xlsx
export function makeVisitors(locId) {
  return [
    { id: `${locId}-v01`, name: 'Anna Nowak',     company: 'Accenture',   host: 'Marek Kowalski',    purpose: 'Business Meeting',  checkedIn: minsAgo(40),  checkedOut: null,      badge: 'V-2340' },
    { id: `${locId}-v02`, name: 'James O\'Brien',  company: 'Microsoft',   host: 'Sarah Johnson',     purpose: 'Interview',         checkedIn: minsAgo(90),  checkedOut: minsAgo(30), badge: 'V-2339' },
    { id: `${locId}-v03`, name: 'Elena Petrov',   company: 'Client Corp', host: 'Dmytro Shevchenko', purpose: 'Client Workshop',   checkedIn: minsAgo(120), checkedOut: null,      badge: 'V-2338' },
    { id: `${locId}-v04`, name: 'Lucas Müller',   company: 'SAP',         host: 'Kat Schmidt',       purpose: 'Technical Review',  checkedIn: null,         checkedOut: null,      badge: null, expected: tomorrow(10, 0) },
    { id: `${locId}-v05`, name: 'Priya Sharma',   company: 'Infosys',     host: 'Raj Patel',         purpose: 'Partnership Sync',  checkedIn: null,         checkedOut: null,      badge: null, expected: tomorrow(14, 0) },
    { id: `${locId}-v06`, name: 'Thomas Dupont',  company: 'Contractor',  host: 'Facilities Desk',   purpose: 'HVAC Maintenance',  checkedIn: minsAgo(200), checkedOut: minsAgo(10), badge: 'V-2337' },
  ]
}

// ── Compliance report (last 30 days) ─────────────────────────────────────────
export function makeReport(locId) {
  return {
    period:      'Last 30 days',
    totalChecks: 86,
    completed:   73,
    failed:       5,
    overdue:      8,
    compliance:   85,  // percent — reflects real-world pattern with some gaps
    bySystem: SYSTEMS.map((s, i) => ({
      system:    s.id,
      label:     s.label,
      total:     8 + i,
      completed: 7 + (i % 3 === 0 ? -1 : i % 2),
      failed:    i % 5 === 0 ? 1 : 0,
      overdue:   i % 3 === 0 ? 1 : 0,
    })),
  }
}

// ── Time helpers ──────────────────────────────────────────────────────────────
function minsAgo(n) {
  return new Date(Date.now() - n * 60_000).toISOString()
}
function daysAgo(n) {
  return new Date(Date.now() - n * 86_400_000).toISOString()
}
function tomorrow(h = 9, m = 0) {
  const d = new Date()
  d.setDate(d.getDate() + 1)
  d.setHours(h, m, 0, 0)
  return d.toISOString()
}

// ── Class applicability helpers ───────────────────────────────────────────────
export const CLASS_INFO = {
  1: { label: 'Class 1', shortLabel: 'C1', desc: 'Large office (>500 workplaces)' },
  2: { label: 'Class 2', shortLabel: 'C2', desc: 'Medium office'                  },
  3: { label: 'Class 3', shortLabel: 'C3', desc: 'Small office'                   },
}

// Returns 'M' | 'M*' | 'O' | 'N/A' | '—' | null
export function getApplicability(control, classNum) {
  if (!classNum) return null
  return control[`class${classNum}`] || '—'
}

export const APPL_META = {
  'M':   { label: 'Mandatory',         color: 'var(--c-ok)',    bg: 'var(--c-ok-dim)'      },
  'M*':  { label: 'Mandatory (cond.)', color: '#10b981',        bg: 'rgba(16,185,129,.12)' },
  'O':   { label: 'Optional',          color: 'var(--c-epam)',  bg: 'var(--c-epam-dim)'    },
  'N/A': { label: 'Not Applicable',    color: 'var(--c-text3)', bg: 'var(--c-surface3)'    },
  '—':   { label: 'Not Required',      color: 'var(--c-text3)', bg: 'var(--c-surface3)'    },
}

// ── Evidence / audit-check status metadata ───────────────────────────────────
export const EVIDENCE_STATUS = {
  compliant:    { label: 'Compliant',     color: 'var(--c-ok)',     bg: 'var(--c-ok-dim)'     },
  partial:      { label: 'Partial',       color: 'var(--c-warn)',   bg: 'var(--c-warn-dim)'   },
  noncompliant: { label: 'Non-compliant', color: 'var(--c-danger)', bg: 'var(--c-danger-dim)' },
  naconfirmed:  { label: 'N/A Confirmed', color: 'var(--c-text3)',  bg: 'var(--c-surface3)'   },
}

// ── Protected area types (Appendix B, EPAM Physical & Infrastructural Security Policy) ──
export const PROTECTED_AREA_TYPES = [
  // IT Areas
  { key: 'dataCentre',    label: 'Data Center',              group: 'IT Areas',          desc: 'Outsourced or EPAM-maintained data center' },
  { key: 'serverRoom',    label: 'Server Room',              group: 'IT Areas',          desc: 'EPAM or Customer production / customer-data servers' },
  { key: 'commRoom',      label: 'Communication Room',       group: 'IT Areas',          desc: 'EPAM infrastructure servers, network & security equipment' },
  { key: 'backupTapes',   label: 'Backup Tape Storage',      group: 'IT Areas',          desc: 'Physical storage for backup tapes (separate room or locked cabinet)' },
  // ODCs
  { key: 'physODC',       label: 'Physical ODC',             group: 'ODCs',              desc: 'Physically segregated area for a production project / account' },
  // R&D
  { key: 'rdLab',         label: 'R&D Laboratory',           group: 'R&D',               desc: 'Lab with physical equipment, measuring instruments, or prototypes' },
  // Stocks & Archives
  { key: 'valuableStock', label: 'Stock (>$100K assets)',    group: 'Stocks & Archives', desc: 'Physically segregated area with assets exceeding $100K USD' },
  { key: 'archive',       label: 'Paper Archive',            group: 'Stocks & Archives', desc: 'Accounting and People Management document storage' },
  // Other
  { key: 'freestdRack',   label: 'Freestanding Rack / Box', group: 'Other',             desc: 'Cabinet with switching, VSS / CCTV, or AACS equipment' },
  { key: 'dieselGen',     label: 'Generator Area',           group: 'Other',             desc: 'Enclosed area housing an EPAM-owned diesel generator' },
]

// ── Office Profile defaults (per location, configurable by FM) ───────────────
export const PROFILE_DEFAULTS = {
  aacs:                 'none',  // 'epam' | 'landlord' | 'none'
  cctv:                 'none',  // 'epam' | 'landlord' | 'none'
  ids:                  'none',  // 'epam' | 'landlord' | 'none' — IDS when installed
  mechKeys:             false,   // mechanical key system present
  generator:            false,   // EPAM-owned diesel generator
  guardService:         'none',  // 'inhouse' | 'contracted' | 'none'
  staffCount:           0,       // employee count — determines guard service threshold (Class 1 >500)
  protectedAreas:       [],      // array of PROTECTED_AREA_TYPES keys present at this office
  loadingBay:           false,   // loading or receiving bay (control 1.5)
  backupTapeLocation:   '',      // description of backup tape storage location
  scheduledAudits:      [],      // [{ id, standard, confirmedDate, notes }] office-specific confirmed dates
  lastAuditDate:        '',      // ISO date of last internal physical security audit
  auditReportAvailable: false,   // whether the audit report is on file
  assessorName:         '',      // name of person conducting this assessment
  assessedAt:           '',      // ISO date of this assessment
  notes:                '',
  savedAt:              null,
}

// Two-step applicability: (1) class threshold, then (2) system/facility scope.
// Returns { appl, reason } where reason is a human-readable string when a
// profile condition (not class) drives a control to N/A.
export function resolveApplicability(control, classNum, profile) {
  const no = control.no

  // ── Step 1: class threshold ──────────────────────────────────────────────
  const classVal = classNum ? (control[`class${classNum}`] || '—') : null
  if (classVal === '—') return { appl: '—', reason: 'Not required for this class' }
  if (!classVal)         return { appl: null, reason: null }        // Not Rated
  if (!profile)          return { appl: classVal, reason: null }    // no profile set

  // ── Step 2: system / facility scope ─────────────────────────────────────
  // AACS controls (2.1.x)
  if (no.startsWith('2.1.')) {
    if (profile.aacs === 'none')
      return { appl: 'N/A', reason: 'No AACS installed at this office' }
    const landlordOnly = ['2.1.3','2.1.4','2.1.5','2.1.6','2.1.11','2.1.12']
    if (profile.aacs === 'landlord' && landlordOnly.includes(no))
      return { appl: 'N/A', reason: 'AACS maintained by building landlord' }
  }

  // Mechanical key controls (2.2.x)
  if (no.startsWith('2.2.') && !profile.mechKeys)
    return { appl: 'N/A', reason: 'No mechanical key system used' }

  // CCTV controls (3.x)
  if (no.startsWith('3.')) {
    if (profile.cctv === 'none')
      return { appl: 'N/A', reason: 'No CCTV system installed' }
    const landlordOnly = ['3.1','3.2','3.3','3.4','3.5','3.7','3.8','3.10','3.12','3.14']
    if (profile.cctv === 'landlord' && landlordOnly.includes(no))
      return { appl: 'N/A', reason: 'CCTV maintained by building landlord' }
  }

  // Derive booleans from the new protectedAreas array
  // (backwards-compatible: also accept old boolean fields from saved sessions)
  const areas          = profile.protectedAreas || []
  const hasDataCentre  = areas.includes('dataCentre') || areas.includes('serverRoom')
                         || !!profile.dataCentre   // legacy session fallback
  const hasProtArea    = areas.length > 0
                         || !!profile.protectedArea  // legacy session fallback

  // Individual conditional controls (area / facility driven)
  const condFailed = {
    '1.2':   !hasProtArea,
    '1.3':   !hasDataCentre,
    '1.5':   !profile.loadingBay,
    '2.3.5': !hasProtArea,
    '5.1.1': profile.aacs === 'none' && profile.cctv === 'none' && !hasProtArea,
    '5.1.2': !hasDataCentre,
    '5.1.3': !profile.generator,
    '5.3':   !hasDataCentre && !hasProtArea,
    '5.4':   !hasDataCentre,
  }
  const condReason = {
    '1.2':   'No protected areas configured at this office',
    '1.3':   'No data center or server room at this office',
    '1.5':   'No loading/receiving bay',
    '2.3.5': 'No protected areas at this office',
    '5.1.1': 'No security systems or protected areas requiring backup power',
    '5.1.2': 'No data center or server room at this office',
    '5.1.3': 'No EPAM-owned generator',
    '5.3':   'No server/comms room or protected area at this office',
    '5.4':   'No data center or server room at this office',
  }
  if (no in condFailed && condFailed[no])
    return { appl: 'N/A', reason: condReason[no] }

  // M* → resolved to Mandatory now that system presence is confirmed
  return { appl: classVal === 'M*' ? 'M' : classVal, reason: null }
}

// ── Assemble full location data ───────────────────────────────────────────────
export function buildLocationData(locId) {
  return {
    devices:  makeDevices(locId),
    checks:   makeChecks(locId),
    alerts:   makeAlerts(locId),
    visitors: makeVisitors(locId),
    report:   makeReport(locId),
  }
}

// ── Evidence expiry helpers ─────────────────────────────────────────────────
// Returns ISO expiry date based on the shortest formal review period in `freq`.
// Formal periods: M=30d, Q=90d, H=180d, A=365d.
// C alone (continuous) → 30d re-check; T alone (triggered) → null (no expiry).
export function evidenceExpiry(freq, checkedAt) {
  if (!checkedAt || !freq) return null
  const tokens = freq.toUpperCase().split(/[^A-Z]+/)
  const periods = { M: 30, Q: 90, H: 180, A: 365 }
  let days = null
  for (const t of tokens) {
    if (periods[t] !== undefined) {
      days = days === null ? periods[t] : Math.min(days, periods[t])
    }
  }
  if (days === null && tokens.includes('C')) days = 30
  if (days === null && tokens.includes('PER')) days = 365
  if (days === null) return null
  const d = new Date(checkedAt)
  d.setDate(d.getDate() + days)
  return d.toISOString()
}

// Returns { expired, daysLeft, label, css } for UI display.
// css: 'expired' | 'soon' | 'ok' | null
export function expiryInfo(freq, checkedAt) {
  const expiry = evidenceExpiry(freq, checkedAt)
  if (!expiry) return { expired: false, daysLeft: null, label: null, css: null }
  const daysLeft = Math.ceil((new Date(expiry) - Date.now()) / 86400000)
  if (daysLeft < 0)  return { expired: true,  daysLeft, label: 'Expired',       css: 'expired' }
  if (daysLeft <= 30) return { expired: false, daysLeft, label: `${daysLeft}d left`, css: 'soon'    }
  return                     { expired: false, daysLeft, label: `Valid ${daysLeft}d`, css: 'ok'      }
}

// ── Role-based tab visibility ────────────────────────────────────────────────
export const ROLE_TABS = {
  member:  ['tasks', 'tours', 'alerts', 'controls', 'profile', 'evidence'],
  manager: ['overview', 'portfolio', 'alerts', 'reports', 'controls'],
  both:    ['overview', 'tasks', 'tours', 'alerts', 'reports', 'controls', 'portfolio', 'profile', 'evidence'],
}

// ── Domain-level evidence guidance ─────────────────────────────────────────
export const DOMAIN_EVIDENCE_GUIDE = {
  perimeter: {
    icon:   'shield',
    action: 'Walk the perimeter and document findings',
    submit: 'Office tour checklist, photo evidence, or physical security assessment report',
  },
  access: {
    icon:   'card',
    action: 'Review access lists, registers, and system logs',
    submit: 'AACS admin list with manager sign-off, visitor log, key register, or access review report',
  },
  cctv: {
    icon:   'camera',
    action: 'Check CCTV system health and retention settings',
    submit: 'CCTV health-check report, screenshot of recording settings, or system configuration record',
  },
  assets: {
    icon:   'badge',
    action: 'Inspect assets and confirm secure storage',
    submit: 'Asset register, clear-desk tour record, or equipment inventory log',
  },
  infrastructure: {
    icon:   'power',
    action: 'Inspect infrastructure systems (UPS, AC, generator)',
    submit: 'Technical inspection report, maintenance log, or system-health screenshot',
  },
  hse: {
    icon:   'fire',
    action: 'Inspect safety equipment and verify certifications',
    submit: 'Fire safety certificate, evacuation drill record, or inspection-tag photo',
  },
  vendor: {
    icon:   'users',
    action: 'Review vendor agreements and SLAs',
    submit: 'Vendor contract, NDA record, or SLA review document',
  },
  governance: {
    icon:   'report',
    action: 'Verify policies and communication records',
    submit: 'Security-awareness email, BCP document, policy acknowledgement, or offboarding checklist',
  },
}
