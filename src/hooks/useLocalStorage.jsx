import { useState, useEffect } from 'react';

function useLocalStorage(key, initialValue) {
    const [value, setValue] = useState(() => {
        try {
            const data = localStorage.getItem(key);

            if (data !== null) {
                return JSON.parse(data);
            } else return initialValue;
        } catch (e) {
            console.warn(`Ошибка чтения localStorage: ${key}`, e);
            return initialValue;
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (e) {
            console.warn(`Ошибка записи localStorage: ${key}`, e);
        }
    }, [key, value]);

    return [ value, setValue ];
}

export default useLocalStorage;
