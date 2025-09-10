import React from 'react'
import { Outlet } from 'react-router-dom';
import Leftsidebar from './leftsidebar';

function MainLayout() {
    return (
        <div className='flex'>
            <Leftsidebar/>
            <div className="flex-grow overflow-y-auto">
                <Outlet/>
            </div>
        </div>
    )
}

export default MainLayout;
