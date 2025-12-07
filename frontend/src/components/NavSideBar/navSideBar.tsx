import '../components.css'

function NavSideBar() {
    return (
        <aside className='flex flex-col bg-green-300 gap-5 w-[16.5%] h-[calc(100dvh-7dvh-4px)] items-center justify-start pt-20 z-10'>
            <section className="
          w-21 h-21
          md:w-30 md:h-30
          lg:w-42 lg:h-42
          xl:w-50 xl:h-50
          rounded-4xl        
          border-4 border-white 
          shadow-lg           
          hover:scale-105 
          transition-transform
           duration-550 
           ease-in-out">
                <img src="../../../src/assets/test-ava.jfif" alt="Profile Avatar" className='w-full h-full object-cover rounded-3xl ' />
             </section>
            <section className='flex flex-col gap-5 mt-30'>
                <a href="">Home</a>
                <a href="">Home</a>
                <a href="">Home</a>
            </section>
            
        </aside>
    )
}

export default NavSideBar