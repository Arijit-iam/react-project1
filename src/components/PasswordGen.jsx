import React, { useState, useEffect, useRef } from 'react'

const PasswordGen = ({checkIncludeNumbersId, checkIncludeSpecialCharsId}) => {
    const [password, setPassword] = useState('')
    const [length, setLength] = useState(8)
    const [includeNumbers, setIncludeNumbers] = useState(false)
    const [includeSpecialChars, setIncludeSpecialChars] = useState(false)

    const generatePassword = () => {
        let chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'
        if (includeNumbers) chars += '01234567890123456789'
        if (includeSpecialChars) chars += '!@#$%^&*()-+!@#$%^&*()-+'

        let newPassword = ''
        for (let i = 0; i < length; i++) {
            newPassword += chars.charAt(Math.floor(Math.random() * chars.length))
        }
        setPassword(newPassword)
    }

    useEffect(() => {
        generatePassword()
    }, [length, includeNumbers, includeSpecialChars, setPassword])

    // useRef
    const passwordRef = useRef(null)

    const copyPassword = () => {
        passwordRef.current?.select()
        passwordRef.current?.setSelectionRange(0, 99999) // For mobile devices
        navigator.clipboard.writeText(password)
        // alert('Password copied to clipboard!')
    }


    return (
        <div className='flex flex-col gap-y-4'>
            <div className='flex gap-x-4'>
                <input
                    type="text"
                    value={password}
                    placeholder='Password'
                    className='border border-gray-300 rounded-md px-4 py-2'
                    readOnly
                    ref={passwordRef}
                />
                <button
                    className='bg-blue-500 text-white px-4 py-2 rounded-md'
                    // onClick={() => navigator.clipboard.writeText(password)}
                    onClick={copyPassword}
                >
                    Copy
                </button>
            </div>
            <div className='flex gap-x-4'>
                <input
                    type="range"
                    min="4"
                    max="20"
                    value={length}
                    onChange={(e) => setLength(parseInt(e.target.value))}
                    className='border border-gray-300 rounded-md px-4 py-2'
                />
                <label htmlFor="length">Length {length}</label>
            </div>
            <div className='flex gap-x-4'>
                <input
                    type="checkbox"
                    checked={includeNumbers}
                    onChange={(e) => setIncludeNumbers(e.target.checked)}
                    className='border border-gray-300 rounded-md px-4 py-2'
                    id={checkIncludeNumbersId}
                />
                <label htmlFor={checkIncludeNumbersId}>Include Numbers</label>
            </div>
            <div className='flex gap-x-4'>
                <input
                    type="checkbox"
                    checked={includeSpecialChars}
                    // onChange={(e) => setIncludeSpecialChars(e.target.checked)}
                    onChange={(e) => setIncludeSpecialChars((prev) => !prev)}
                    className='border border-gray-300 rounded-md px-4 py-2'
                    id={checkIncludeSpecialCharsId}
                />
                <label htmlFor={checkIncludeSpecialCharsId}>Include Special Characters</label>
            </div>
        </div>
    )
}

export default PasswordGen