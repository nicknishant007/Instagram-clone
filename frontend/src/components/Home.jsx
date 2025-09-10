import React from 'react'
import Feed from './feed.jsx';
import { Outlet } from 'react-router-dom';
import Rightsidebar from './rightsidebar.jsx';

function Home() {
    return (
        <div className='flex'>
            <div className='flex-grow'>
                <Feed/>
                <Outlet/>
            </div>
            <Rightsidebar/>
        </div>
    )
}

export default Home;
