import react, { useState, useEffect, useId } from 'react'
function CurrencyBox({
     label, 
     amount=0, 
     currency,
     onChangeAmount,
     onChangeCurrency,
     currencyOption=[],
     disabledInput=false
    }) {
    const id = useId();
    const id2 = useId();
    // const [amount, setAmount] = useState(amt)
    // const [Currency, setCurrency] = useState(curr)

    return (
        <>
            <div className="currency-convertor">
                <div className="p-5 bg-gray-100 rounded-md max-w-md m-auto flex justify-space-between align-items-center gap-y-4">
                    <div className="form-group text-left">
                        <label htmlFor={id2}>{label}:</label>
                        <select
                            className="border border-gray-300 rounded-md p-2 block w-full"
                            id={id2}
                            value={currency}
                            onChange={(e) => onChangeCurrency && onChangeCurrency(e.target.value)}
                        >
                            {currencyOption.map((option) => (
                                <option key={option} value={option}>
                                    {option.toUpperCase()}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="form-group text-left ml-auto">
                        <label htmlFor={id}>Amount:</label>
                        <input
                            type="number"
                            id={id}
                            value={Number(amount)}
                            onChange={(e) => onChangeAmount && onChangeAmount(Number(e.target.value))}
                            className="border border-gray-300 rounded-md p-2 block w-full"
                            disabled={disabledInput}
                        />
                    </div>
                </div>
            </div>
        </>
    )
}

export default CurrencyBox