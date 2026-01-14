const searchButton = document.getElementById('search-button');
const movieSearch = document.getElementById('movie-search');
const trailerContainer = document.getElementById('trailer-container');

searchButton.addEventListener('click', () => {
    const movieName = movieSearch.value;
    if (movieName) {
        findTrailer(movieName);
    }
});

async function findTrailer(movieName) {
    try {
        const response = await fetch(`/api/search?movie=${movieName}`);
        const data = await response.json();

        if (response.status !== 200) {
            trailerContainer.innerHTML = `<p>${data.message}</p>`;
            return;
        }
        
        const trailer = data.videoData.results.find(video => video.type === 'Trailer' && video.site === 'YouTube');

        if (trailer) {
            trailerContainer.innerHTML = `
                <h3>${data.movieDetails.title}</h3>
                <iframe 
                    width="560" 
                    height="315" 
                    src="https://www.youtube.com/embed/${trailer.key}" 
                    frameborder="0" 
                    allow="autoplay; encrypted-media" 
                    allowfullscreen>
                </iframe>`;
        } else {
            trailerContainer.innerHTML = '<p>Трейлер не найден.</p>';
        }

    } catch (error) {
        console.error('Ошибка:', error);
        trailerContainer.innerHTML = '<p>Произошла ошибка. Попробуйте снова.</p>';
    }
}
