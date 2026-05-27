 "use client";

import { useState } from "react";


type PasswordInputProps = {
    label: string;
    value: string;
    setValue: React.Dispatch<React.SetStateAction<string>>;
    placeholder?: string;
    minLength?: number;
    maxLength?: number;
}

export default function PasswordInput({
  label,
  value,
  setValue,
  placeholder,
  minLength,
  maxLength,
}: PasswordInputProps) {

    const [showPassword, setShowPassword] = useState(false);

  return (
   <div>
        <div>{label}</div>
        <div className='flex h-[40px] bg-white rounded-[8px] items-center shadow-[4px_4px_4px_rgb(0_0_0/_0.3)]'>
            <input 
                type={showPassword ? "text" : "password" }
                value={value}
                placeholder={placeholder} 
                onChange={(e) => setValue(e.target.value)}
                className=' h-[40px] w-[90%] p-[8px]'
                minLength={minLength}
                maxLength={maxLength}
            />
            <button 
                type="button" 
                onClick={() => setShowPassword((prev) => !prev)}  
                className="material-symbols-outlined text-gray-400" 
            >
                {showPassword ? "visibility_off" : "visibility"}
            </button>

        </div>
        
    </div>
  );
}