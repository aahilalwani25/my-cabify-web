import { ComponentPropsWithoutRef } from 'react';

function InputField({ ...props }: ComponentPropsWithoutRef<'input'>) {
    return (
        <input className={`border border-gray-400 w-full rounded-sm h-6 placeholder:text-[10px] placeholder:px-1 ${props.className}`} {...props}/>
    )
}

export default InputField
