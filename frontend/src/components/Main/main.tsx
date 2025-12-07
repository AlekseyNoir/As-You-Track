import '../components.css'

import NavSideBar from '../NavSideBar/navSideBar';


export default function Main() {
    return (
        <main className="w-full h-[calc(100dvh-7dvh-4px)] bg-black flex mt-1">
            <NavSideBar />
            <section className='flex items-center justify-center w-full'>
            <h1 className="text-3xl font-bold text-white">
                Main
            </h1>
            </section>
        </main>
        )
}