import React from 'react'

import { PieChart } from '@/Components/PieChart'
import { BarChart } from '@/Components/BarChart'
import { LineChart } from '@/Components/LineChart'
import UserCard from '@/Components/UserCard/UserCard'

const AdminPage = () => {
  // Sample data for the pie chart
  const sampleData = [12, 19, 3, 5, 2, 3]
  const sampleLabels = ['Red', 'Blue', 'Yellow', 'Green', 'Purple', 'Orange']

  return (
    <div className="wrapper">
      <div className="main-container">
        <div className='page-header'>
          <h1 className="page-title">Admin Dashboard</h1>
        </div>
         {/* User Cards */}
         {/* <div className='flex gap-5'>
            <UserCard/>
            <UserCard/>
            <UserCard/>
         </div> */}

         {/* Charts Section */}
         <div className="flex gap-5 mt-10">
           {/* Bar Chart Container */}
           <div className="w-1/2 p-4 border rounded shadow-sm bg-white">
             <BarChart data={sampleData} labels={sampleLabels} />
           </div>

           {/* Line Chart Container */}
           <div className="w-1/2 p-4 border rounded shadow-sm bg-white">
             <LineChart data={sampleData} labels={sampleLabels} />
           </div>
         </div>
         <div style={{border:"1px solid red", borderRadius:"8px",padding:"16px",boxShadow:"0 2px 4px rgba(0, 0, 0, 0.1)", height:"600px", width:"800px"}}>
           <PieChart data={sampleData} labels={sampleLabels} />
         </div>
      </div>
    </div>
  )
}

export default AdminPage;