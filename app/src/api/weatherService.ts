import {api} from "./axios";

export const getWeather = async () => {
    const response = await api.get('/getWeather');
    return response.data;
}