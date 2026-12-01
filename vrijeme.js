const express = require('express');
const axios = require('axios');
const app = express();
const PORT=3000;

const API_KEY = '0ca185e42c456f4e2deb1d6ea39cb77f';
const URL="https://api.openweathermap.org/data/2.5/weather";

// ruta 1 - dohvat prognoze za određeni grad
app.get('/prognoza/:grad ', async (req, res) => 
    {
        try{
            const grad = req.params.grad;
            const rezultat = await axios.get(`${URL}?q=${grad}&appid=${API_KEY}`);
            const temperatura = rezultat.data.main.temp;

            res.json({"Temperatura je": temperatura} );
        }
catch (error) {
        res.status(500).json({ error: 'Greška prilikom spajanja.' });
    }
});

app.listen(PORT, () => {
    console.log(`Server radi na portu ${PORT}`)
});