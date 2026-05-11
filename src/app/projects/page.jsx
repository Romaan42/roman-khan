import React from 'react'

export default function page() {
    return (
        <div className='min-h-screen p-20'>
            <section className='bg-white p-2'>
                <h1 className='text-center text-2xl font-bold'>Please fill the blanks for get Project</h1>
                <form action="">
                    <div>
                        <label htmlFor="name">Name: </label>
                        <input type="text" id='name' name='name' placeholder='Please enter your name: ' />
                    </div>
                </form>
            </section>
        </div>
    )
}
