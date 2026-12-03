const query = new URLSearchParams(window.location.search);

if (query.has('raster')) {
    document.body.classList.add('mit-raster');
}
