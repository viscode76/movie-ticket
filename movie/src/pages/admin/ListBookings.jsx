import React, { useEffect, useState } from 'react'
import { dummyBookingData } from '../../assets/assets';
import Loading from '../../components/Loading';
import AdminTitle from '../../components/admin/AdminTitle';
import dateFormat from '../../lib/dateFormat';

function ListBookings() {

  const currency = import.meta.env.VITE_CURRENCY;
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const getAllBookings = () => {
    setBookings(dummyBookingData);
    setLoading(false);
  }

  useEffect(() => {
    getAllBookings();
  })

  return !loading ? (
    <div>

      <AdminTitle text1="List" text2="Bookings"/>

      <div className='max-w-4xl mt-6 overflow-x-auto'>
        <table className='w-full border-collapse rounded-md overflow-hidden text-nowrap'>

          <thead>
            <tr className='bg-primary/20 text-left text-white'>
              <th className='p-2 font-medium pl-5'>User Name</th>
              <th className='p-2 font-medium'>Movie Name</th>
              <th className='p-2 font-medium'>Show Time</th>
              <th className='p-2 font-medium'>Seats</th>
              <th className='p-2 font-medium'>Amount</th>
            </tr>
          </thead>

          <tbody className='text-sm font-light'>
            {
              bookings.map((item, index) => {
                return <tr key={index} className='border-b border-primary/10 bg-primary/5 even:bg-primary/10'>
                  <td className='p-2 min-w-45 pl-5'>
                    {item.user.name}
                  </td>
                  <td className='p-2'>
                    {item.show.movie.title}
                  </td>
                  <td className='p-2'>
                    {dateFormat(item.show.showDateTime)}
                  </td>
                  <td className='p-2'>
                    {Object.keys(item.bookedSeats).map(seat => item.bookedSeats[seat]).join(", ")}
                  </td>
                  <td className='p-2'>
                    {currency} {item.amount}
                  </td>
                </tr>
              })
            }
          </tbody>

        </table>
      </div>

    </div>
  ) : (
    <div>
      <Loading />
      <h4 className='flex flex-col justify-center items-center 
            -mt-50 ml-2 text-bold text-xl'>
        Loading...
      </h4>
    </div>
  )
}

export default ListBookings