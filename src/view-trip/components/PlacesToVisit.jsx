import React from 'react'
import PlaceCardItem from './PlaceCardItem'

function PlacesToVisit({ trip }) {
    // console.log(trip?.tripData?.itinerary)
    return (
        <div>
            <h2 className='font-bold text-lg'>Places to Visit</h2>
            <div>
                {
                    trip?.tripData?.itinerary?.map((item, index) => (
                        <div key={index} className='mt-5'>
                            <h2 className='font-medium text-lg mb-3'>Day: {item.Day}</h2>
                            <div className='grid md:grid-cols-2 gap-5'>
                                {
                                    item?.Places?.map((place, index) => (
                                        <div key={index}>
                                            <h2 className='font-medium text-sm text-orange-500'>{place.BestTimeToVisit}</h2>
                                            <PlaceCardItem place={place} />
                                            <h2>{place.PlaceName}</h2>
                                        </div>
                                    ))
                                }
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default PlacesToVisit