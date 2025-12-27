import React from 'react'
import AdminNavbar from '../../components/admin/AdminNavbar'
import AdminSidebar from '../../components/admin/AdminSidebar'
import { Outlet } from 'react-router-dom'

function Layout() {
  return (
    <div>
        <AdminNavbar />

        <div className='flex'>
            <AdminSidebar />

            <div className='flex-1 px-4 py-10 md:px-10 h-[calc(100vh-64px)] overflow-y-auto'>

                {/* this outlet will contain all the children route of admin */}
                <Outlet />
            </div>
        </div>
    </div>
  )
}

export default Layout