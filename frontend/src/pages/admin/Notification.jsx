import React from 'react'
import notifications from '../../assets/data/notification'
import { DropdownItem } from "../../components/dashboard/common/ui/dropdown/DropdownItem";

const Notification = () => {
  return (
    <div>
        <h3 className="mb-5 text-lg font-semibold text-gray-800 dark:text-white/90 lg:mb-7">
            Notifications
          </h3>
       <ul className="flex flex-col h-auto overflow-y-auto custom-scrollbar">
          
          {notifications.map((notification) => (
      
          <li>
            <DropdownItem
           
              className="flex gap-3 rounded-lg border-b border-gray-100 p-3 px-4.5 py-3 hover:bg-gray-100 dark:border-gray-800 dark:hover:bg-white/5"
            >
              <span className="relative block w-full h-10 rounded-full z-1 max-w-10">
                <img
                  width={40}
                  height={40}
                  src={notification.image}
                  alt="User"
                  className="w-full overflow-hidden rounded-full"
                />
                <span className="absolute bottom-0 right-0 z-10 h-2.5 w-full max-w-2.5 rounded-full border-[1.5px] border-white bg-success-500 dark:border-gray-900"></span>
              </span>

              <span className="block">
                <span className="mb-1.5 block  text-theme-sm text-gray-500 dark:text-gray-400 space-x-1">
                  <span className="font-medium text-gray-800 dark:text-white/90">
                    {notification.person_name}
                  </span>
                  <span>{notification.title}</span>
               
                </span>

                <span className="flex items-center gap-2 text-gray-500 text-theme-xs dark:text-gray-400">
                  <span>{notification.role}</span>
                  <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                  <span>{notification.time}</span>
                </span>
                <p className='py-4'>{notification.detail}</p>
              </span>
              
            </DropdownItem>
          </li>
                
          ))};
        
        </ul>
    </div>
  )
}

export default Notification
