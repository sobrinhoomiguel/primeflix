import axios from 'axios';


//BASE DA API: https://api.themoviedb.org/3/
//URL DA API: movie/now_playing?api_key=051f372546b767ff9a2dc6a9bb41312f&language=pt-BR

const api = axios.create({
    baseURL: 'https://api.themoviedb.org/3/'
});

export default api;
