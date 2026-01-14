const express = require('express');
const dotenv = require('dotenv');
const fetch = require('node-fetch');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static('public'));

app.get('/api/search', async (req, res) => {
    try {
        const movieName = req.query.movie;
        if (!movieName) {
            return res.status(400).json({ message: 'Название фильма не указано' });
        }
        const API_KEY = process.env.API_KEY;

        const searchUrl = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${movieName}&language=ru-RU`;
        const searchResponse = await fetch(searchUrl);
        
        if (!searchResponse.ok) {
             return res.status(searchResponse.status).json({ message: 'Ошибка от TheMovieDB API.' });
        }

        const searchData = await searchResponse.json();

        if (!searchData.results || searchData.results.length === 0) {
            return res.status(404).json({ message: 'Фильм не найден' });
        }
        const movieId = searchData.results[0].id;

        const videoUrl = `https://api.themoviedb.org/3/movie/${movieId}/videos?api_key=${API_KEY}&language=ru-RU`;
        const videoResponse = await fetch(videoUrl);
        const videoData = await videoResponse.json();
        
        res.json({
            movieDetails: searchData.results[0],
            videoData: videoData
        });

    } catch (error) {
        console.error('Ошибка на сервере:', error);
        res.status(500).json({ message: 'Внутренняя ошибка сервера' });
    }
});

app.listen(PORT, () => {
    console.log(`Сервер запущен на порту ${PORT}`);
});
