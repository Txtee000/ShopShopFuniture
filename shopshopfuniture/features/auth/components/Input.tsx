type InputProps = {
    label: string;
    type: string;
    value: string;
    setValue: React.Dispatch<React.SetStateAction<string>>;
    placeholder?: string;
    minLength?: number;
    maxLength?: number;
}

export default function Input({
  label,
  type,
  value,
  minLength,
  maxLength,
  setValue,
  placeholder,
}: InputProps) {
  return (
    <div>
        <div>{label}</div>
        <input 
          type={type} 
          value={value}
          placeholder={placeholder} 
          onChange={(e) => setValue(e.target.value)}
          className=' bg-white rounded-[8px] h-[40px] w-[100%] p-[8px] shadow-[4px_4px_4px_rgb(0_0_0/_0.3)]' 
          minLength={minLength}
          maxLength={maxLength} 
        />
    </div>
  );
}