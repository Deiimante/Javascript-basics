const katalogas = [
    {
        pavadinimas: "Informacinės technologijos",
        knygos: [
            { ISBN: "IT-12345", leidimoMetai: 2025, pavadinimas: "Programavimas linksmai", puslapiuSkaicius: 250, kiekis: 12, kaina: 25 },
            { ISBN: "IT-12346", leidimoMetai: 2018, pavadinimas: "WEB technologijos", puslapiuSkaicius: 350, kiekis: 50, kaina: 30 },
            { ISBN: "IT-12347", leidimoMetai: 2022, pavadinimas: "Duomenų bazės", puslapiuSkaicius: 400, kiekis: 20, kaina: 40 },
            { ISBN: "IT-12348", leidimoMetai: 2025, pavadinimas: "Dirbtinis intelektas", puslapiuSkaicius: 300, kiekis: 15, kaina: 45 },
            { ISBN: "IT-12349", leidimoMetai: 2020, pavadinimas: "Programavimo pagrindai", puslapiuSkaicius: 200, kiekis: 30, kaina: 20 }
        ]
    },

    {
        pavadinimas: "Fantastika",
        knygos: [
            { ISBN: "F-22345", leidimoMetai: 2023, pavadinimas: "Žvaigždžių karai", puslapiuSkaicius: 320, kiekis: 25, kaina: 28 },
            { ISBN: "F-22346", leidimoMetai: 2025, pavadinimas: "Hobitas", puslapiuSkaicius: 280, kiekis: 40, kaina: 35 },
            { ISBN: "F-22347", leidimoMetai: 2021, pavadinimas: "Haris Poteris", puslapiuSkaicius: 500, kiekis: 60, kaina: 45 },
            { ISBN: "F-22348", leidimoMetai: 2019, pavadinimas: "Narnijos kronikos", puslapiuSkaicius: 350, kiekis: 15, kaina: 32 },
            { ISBN: "F-22349", leidimoMetai: 2020, pavadinimas: "Vaiduoklių sala", puslapiuSkaicius: 300, kiekis: 20, kaina: 30 }
        ]
    },
    {
        pavadinimas: "Romanai",
        knygos: [
            { ISBN: "R-32345", leidimoMetai: 2024, pavadinimas: "Meilės istorija", puslapiuSkaicius: 220, kiekis: 18, kaina: 25 },
            { ISBN: "R-32346", leidimoMetai: 2025, pavadinimas: "Gyvenimo vingiai", puslapiuSkaicius: 300, kiekis: 22, kaina: 30 },
            { ISBN: "R-32347", leidimoMetai: 2019, pavadinimas: "Slaptas laiškas", puslapiuSkaicius: 260, kiekis: 10, kaina: 28 },
            { ISBN: "R-32348", leidimoMetai: 2021, pavadinimas: "Vilties kelias", puslapiuSkaicius: 310, kiekis: 14, kaina: 32 },
            { ISBN: "R-32349", leidimoMetai: 2020, pavadinimas: "Prarasta siela", puslapiuSkaicius: 290, kiekis: 16, kaina: 29 }
        ]
    }
];
const einamiejiMetai = new Date().getFullYear();
katalogas.forEach(kategorija => {
    console.log(`Kategorijos pavadinimas: ${kategorija.pavadinimas}`);
    kategorija.knygos.forEach(knyga => {
        const naujaKnyga = knyga.leidimoMetai === einamiejiMetai ? " (knyga nauja)" : "";
        console.log(` ISBN: ${knyga.ISBN}`);
        console.log(` Leidimo metais: ${knyga.leidimoMetai}${naujaKnyga}`);
        console.log(` Pavadinimas: "${knyga.pavadinimas}"`);
        console.log(` Puslapių skaičius: ${knyga.puslapiuSkaicius}`);
        console.log(` Kiekis: ${knyga.kiekis}`);
        console.log(` Kaina: ${knyga.kaina} EUR`);
        console.log("-----------------------------------------------------------------------------------------------------------------------------------------");
    });
});
 