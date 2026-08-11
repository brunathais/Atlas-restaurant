import * as React from 'react';import {cn} from '../../utils/cn';
export function Button({className,...props}:React.ButtonHTMLAttributes<HTMLButtonElement>){return <button className={cn('rounded-full bg-atlas-brown px-6 py-3 text-sm font-semibold text-white transition hover:bg-atlas-dark focus:outline-none focus:ring-2 focus:ring-atlas-gold',className)} {...props}/>}
