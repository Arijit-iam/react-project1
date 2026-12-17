import react, { useState, useEffect } from 'react'
import CurrencyBox from './CurrencyBox'
import useCurrencyConv from '../customHooks/useCurrencyConv'

function CurrencyConvertor() {
    const [fromAmount, setFromAmount] = useState(1)
    const [fromCurrency, setFromCurrency] = useState('usd')
    const [toAmount, setToAmount] = useState(0)
    const [toCurrency, setToCurrency] = useState('inr')

    // Use the custom hook to fetch currency data based on the selected fromCurrency
    const fromCurrencyData = useCurrencyConv(fromCurrency);
    const currencyOption = Object.keys(fromCurrencyData);

    // convert currency from fromCurrency to toCurrency
    const convertCurrencyFrom = () => {
        setToAmount(fromAmount * fromCurrencyData[toCurrency]);
    };
    useEffect(() => {
        convertCurrencyFrom();
    }, [fromAmount, fromCurrency, toCurrency, fromCurrencyData]);

    return (
        <>
            <h2 className="text-xl font-bold my-12">Currency Convertor</h2>
            <CurrencyBox label="From" amount={Number(fromAmount)} currency={fromCurrency} onChangeAmount={setFromAmount} onChangeCurrency={setFromCurrency} currencyOption={currencyOption} />
            <div className="my-4"></div>
            <CurrencyBox label="To" amount={Number(toAmount)} currency={toCurrency} onChangeAmount={setToAmount} onChangeCurrency={setToCurrency} currencyOption={currencyOption} disabledInput={true} />
            <button onClick={() => {
                    setFromAmount(toAmount);
                    setFromCurrency(toCurrency);
                    setToAmount(fromAmount);
                    setToCurrency(fromCurrency);
                }}
                className="px-4 py-2 bg-white hover:bg-gray-200 text-black text-sm rounded-lg transition-colors duration-200 max-w-xs m-auto mt-4 block">
                        Switch Convertor
                    </button>
        </>
    )
}

export default CurrencyConvertor