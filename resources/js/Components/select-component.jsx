import React from 'react'

export default function SelectComponent({ className, data, value, onChange, required, disabled }) {
    return (
        <select
            disabled={disabled}
            required={required}
            value={value}
            className={`h-[50px] w-full appearance-none rounded-lg h-[30px] px-4 border-0 focus:border-[1px] ring-0 focus:outline-none text-gray-700 bg-gray-200 focus:border-gray-300 ${className}`}
            onChange={onChange}>
            <option value="">Click to select</option>
            {
                data.map((item) => (
                    <option key={item.id} value={item.id}>
                        {item.name}
                    </option>
                ))
            }
        </select>
    )
}
