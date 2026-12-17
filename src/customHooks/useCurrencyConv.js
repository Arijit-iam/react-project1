import React, { useState, useEffect } from "react";

function useCurrencyConv(currency) {
    const [currencyData, setCurrencyData] = useState({});

    useEffect(() => {
        fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@2026.12.16/v1/currencies/${currency}.json`)
            .then((res) => res.json())
            .then((data) => {
                console.log('Currency data:', data);
                setCurrencyData(data[currency]);
            })
            .catch((err) => {
                console.error(err);
            });
    }, [currency]);
    
    return currencyData;
}

export default useCurrencyConv