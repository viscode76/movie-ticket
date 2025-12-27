import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { assets, dummyDateTimeData, dummyShowsData } from '../assets/assets';
import { ArrowRightIcon, ClockIcon } from 'lucide-react';
import Loading from '../components/Loading';
import IsoTimeFormat from '../lib/IsoTimeFormat';
import BlurCircle from '../components/BlurCircle';
import toast from 'react-hot-toast';


const SeatLayout = () => {


  const { id, date } = useParams();
  console.log("id:", id);
  console.log("date:", date);

  const navigate = useNavigate();

  const [selectedSeats, setSelectedSeats] = useState([]);
  const [selectedTime, setSelectedTime] = useState(null)
  const [show, setShow] = useState(null);

  //group row for seat
  const groupRows = [["A", "B"], ["C", "D"], ["E", "F"], ["G", "H"], ["I", "J"]]

  const getShow = async () => {
    const show = dummyShowsData.find(show => show._id == id);
    console.log(" show : ", show)

    if (show) {
      setShow({
        movie: show,
        dateTime: dummyDateTimeData
      })
    }
  }

  const handleSeatClick = (seatId) => {
    if (!selectedTime) {
      return toast("Please Select the time first");
    }
    if (!selectedSeats.includes(seatId) && selectedSeats.length > 4) {
      return toast("You can only selet 5 seats");
    }

    setSelectedSeats(previous => previous.includes(seatId) ?
      previous.filter(seat => seat !== seatId) : [...previous, seatId])
  }


  //for generating seats
  const renderSeats = (row, count = 9) => (
    <div key={row} className="flex gap-2 mt-2">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {Array.from({ length: count }, (_, i) => {
          const seatId = `${row}${i + 1}`;
          return (
            <button
              key={seatId}
              onClick={() => handleSeatClick(seatId)}
              className={`h-8 w-8 rounded border border-primary/60 cursor-pointer 
                ${selectedSeats.includes(seatId)
                  ? "bg-primary text-white"
                  : "hover:bg-primary/20"
                }`}
            >
              {seatId}
            </button>
          );
        })}
      </div>
    </div>
  );



  useEffect(() => {
    getShow()
  }, [])

  return show ? (
    <div className="flex flex-col md:flex-row px-6 md:px-16 lg:px-20 py-30 md:pt-50">

      {/* available timmimg  */}
      <div className="w-60 bg-primary/10 border border-primary/20 
      rounded-lg py-10 h-max md:sticky md:top-30">
        <p className="text-lg font-semibold px-6">Available Timing</p>
        <div className="mt-5 space-y-1">

          {
            show.dateTime[date].map((item) => {
              return <div key={item.time} onClick={() => setSelectedTime(item)}
                className={`flex items-center gap-2 px-6 py-2 w-max rounded-r-md cursor-pointer 
            ${selectedTime?.time == item.time ? "bg-primary text-white" : "hover:bg-primary/20"}`}>

                <ClockIcon className="w-4 h-4" />
                <p className="text-sm">{IsoTimeFormat(item.time)}</p>

              </div>
            })
          }

        </div>

      </div>


      {/* Seat Layout */}
      <div className='relative flex-1 flex flex-col items-center max-md:mt-16'>

        <BlurCircle top='-100px' left='-100px' />
        <BlurCircle bottom='0' right='-100px' />

        <h1 className='text-2xl font-semibold mb-4'>Select your Seat</h1>
        <img src={assets.screenImage} alt="screen" />
        <p className='text-gray-400 text-sm mb-6'>SCREEN THIS SIDE</p>


        {/* seat selected  */}
        <div className='flex flex-col items-center mt-10 text-xs text-gray-300'>
          <div className='grid grid-cols-2 md:grid-cols-1 gap-8 md:gap-2 mb-6'>
            {
              groupRows[0].map((row) => renderSeats(row))
            }
          </div>


          <div className='grid grid-cols-2 gap-11'>
            {groupRows.slice(1).map((group, index) => (
              <div key={index}>
                {group.map((row) => renderSeats(row))}
              </div>
            ))}
          </div>

        </div>


        <button onClick={() => navigate("/my-bookings")} className='mt-10 flex items-center gap-1 mt-20 px-10 py-3 text-sm bg-primary hover:bg-primary-dull 
        transition rounded-full font-medium cursor-pointer active:scale-95'>
          Proceed to Checkout
          <ArrowRightIcon strokeWidth={3} className='w-4 h-4' />
        </button>







      </div>

    </div>
  ) : (
    <div >
      <Loading />
      <h4 className='flex flex-col justify-center items-center 
      -mt-50 ml-2 text-bold text-xl'>Loading...</h4>

    </div>
  )
}

export default SeatLayout


