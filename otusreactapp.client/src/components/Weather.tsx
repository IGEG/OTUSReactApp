import React, { useState, useEffect } from 'react';

interface WeatherForecast {
    date: string;
    temperatureC: number;
    temperatureF: number;
    summary: string;
}

const Weather: React.FC = () => {
    const [forecasts, setForecasts] = useState<WeatherForecast[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const fetchWeatherData = async (): Promise<void> => {
        try {
            const response = await fetch('http://localhost:5290/weatherforecast');

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();

            setForecasts(data);
            setLoading(false);
            setError(null);
        } catch (error) {
            console.error('Error fetching data:', error);
            setError('Failed to load weather data.');
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchWeatherData();
    }, []);

    if (loading) {
        return (
            <div style={{ padding: '20px' }}>
                <p>Загрузка...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div >
                <h3>Ошибки</h3>
                <p>{error}</p>
            </div>
        );
    }

    return (
        <div >
            <h1>Погода</h1>

            <div >
                {forecasts.map((forecast, index) => (
                    <div key={index} >
                        <h3 >
                          Дата
                        </h3>
                        <p><strong>Теипература:</strong> {forecast.temperatureC}°C ({forecast.temperatureF}°F)</p>
                        <p><strong>Условия:</strong> {forecast.summary}</p>
                    </div>
                ))}
            </div>

            <button
                onClick={fetchWeatherData}>
                 Обновить даные
            </button>
        </div>
    );
};

export default Weather;