import { Check, Palette } from 'lucide-react';
import React, { useState } from 'react';

const ColorPicker = ({ selectedColor, onChange }) => {
    const [isOpen, setIsOpen] = useState(false);

    const colors = [
        { name: "SkyBlue", value: "#00BFFF" },
        { name: "Crimson", value: "#DC143C" },
        { name: "Green", value: "#228B22" },
        { name: "Gold", value: "#FFD700" },
        { name: "Orange", value: "#FF8C00" },
        { name: "Purple", value: "#9370DB" },
        { name: "HotPink", value: "#FF69B4" },
        { name: "Blue", value: "#6A5ACD" },
        { name: "Teal", value: "#008080" },
        { name: "Tomato", value: "#FF6347" },
        { name: "Turquoise", value: "#40E0D0" },
        { name: "Indigo", value: "#4B0082" },
        { name: "Coral", value: "#FF7F50" },
        { name: "Chocolate", value: "#D2691E" },
        { name: "Dodger", value: "#1E90FF" },
        { name: "LimeG", value: "#32CD32" },
        { name: "RoyalBlue", value: "#4169E1" },
        { name: "Salmon", value: "#FA8072" },
        { name: "DarkCyan", value: "#008B8B" },
        { name: "Orchid", value: "#DA70D6" }
    ];

    return (
        <div className='relative'>
            {/* Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className='flex items-center gap-1 text-sm text-purple-600 bg-gradient-to-br from-purple-100 to-purple-300 ring-purple-500 hover:ring transition-all px-3 py-2 rounded-lg'
            >
                <Palette size={16} />
                <span className='max-sm:hidden'>Accent</span>
            </button>

            {/* Dropdown */}
            {isOpen && (
                <div className='grid grid-cols-4 w-60 gap-3 absolute top-full left-0 p-3 mt-2 z-10 bg-white rounded-md border border-gray-200 shadow-sm'>
                    
                    {colors.map((color) => (
                        <div
                            key={color.value}
                            onClick={() => {onChange(color.value);setIsOpen(false)}}
                            className='flex flex-col items-center cursor-pointer group'
                        >
                            {/* Circle wrapper (IMPORTANT for centering) */}
                            <div className='relative w-12 h-12'>
                                <div
                                    className='w-12 h-12 rounded-full border-2 border-transparent group-hover:border-black/25 transition-all'
                                    style={{ backgroundColor: color.value }}
                                ></div>

                                {/* Check Icon */}
                                {selectedColor === color.value && (
                                    <div className='absolute inset-0 flex items-center justify-center'>
                                        <Check className='size-5 text-white drop-shadow-md' />
                                    </div>
                                )}
                            </div>

                            {/* Color Name */}
                            <p className='text-xs text-center mt-1 text-gray-600'>
                                {color.name}
                            </p>
                        </div>
                    ))}

                </div>
            )}
        </div>
    );
};

export default ColorPicker;