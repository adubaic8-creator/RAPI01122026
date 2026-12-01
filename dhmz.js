const express = require('express');
const axios = require('axios');
const xml2js = require('xml2js');
const app = express();
const PORT = 3000;

const URL = 'https://vrijeme.hr/hrvatska_n.xml';

// ruta 1 - dohvat svih vremenskih podataka
app.get('/sve', async (req, res) => {
    try 
    {
        const rezultat = await axios.get(URL);
        const parser = new xml2js.Parser({explicitArray: false});
        const data = await parser.parseStringPromise(rezultat.data);
        const sviPodaci=data;
        res.json(sviPodaci);
    
    }
    catch (error) {
        res.status(500).send({ error: 'Greška prilikom dohvata podataka.' });
    }    
});

// ruta 2 - dohvat svih gradova i njuhovih temperatura
app.get('/temperature', async (req, res) => {
    const rezultat = await axios.get(URL);
    const parser = new xml2js.Parser({explicitArray: false});
    const data = await parser.parseStringPromise(rezultat.data);

    const lista=data.Hrvatska.Grad.map(g=>({
        grad: g.GradIme,
        temperatura: g.Podatci.Temp
    }));

    res.json(lista);
});



app.listen(PORT, () => {
    console.log(`Server radi na portu ${PORT}`);
});
