import Image from 'next/image';
export default function Logo({small=false}:{small?:boolean}){return <Image src="/odilia-logo-transparent.png" alt="ODILIA STYLE logo" width={small?120:190} height={small?55:86} priority className="object-contain"/>}
