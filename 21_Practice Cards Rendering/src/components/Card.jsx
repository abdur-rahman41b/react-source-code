import React from 'react'

function Card({phoneDetails}) {
  return (
    <div className="bg-neutral-800 flex justify-between items-center gap-3 p-3 lg:p-5 rounded-lg  max-[500px]:flex-col">
      {/* Phone Image */}
      <div className="lg:w-1/4 ">
        <img className="" src={phoneDetails.image} alt="Phone" />
      </div>

      {/* Phone Details */}
      <div>
        <h1 className="text-lg font-medium mb-2">{phoneDetails.title}</h1>
        <p className="text-neutral-500 text-sm mb-2">
          ⭐ {phoneDetails.rating} | {phoneDetails.reviews}
        </p>

        {/* rendering phone specifications */}
        <ul className="list-disc ml-4 text-neutral-300 mb-4 max-[500px]:text-xs">
          {phoneDetails.details.map((detail, idx) => {
            return <li key={idx}>{detail}</li>;
          })}

          {/* <li>4 GB RAM | 128 GB ROM | Expandable Upto 2 TB</li>
          <li>16.94 cm (6.67 inch) HD+ Display</li>
          <li>50MP + 2MP | 8MP Front Camera</li>
          <li>6000 mAh Battery</li>
          <li>Dimensity 6300 Processor</li>
          <li>1 Year Manufacturer Warranty + 6 Months Accessories Warranty</li> */}
        </ul>

        <div className="max-[500px]:hidden">
          <p className="text-green-500 mb-2">
            {phoneDetails.offers.exchangeOffer}
          </p>
          <p className="text-green-300">{phoneDetails.offers.bankOffer}</p>
        </div>
      </div>

      {/* Price */}
      <div className="text-right max-[500px]:flex max-[500px]:gap-3 max-[500px]:items-center">
        <h1 className="text-xl font-bold">{phoneDetails.price}</h1>
        <p className="text-sm line-through text-neutral-400">
          {phoneDetails.originalPrice}
        </p>
        <p className="text-green-500">{phoneDetails.discount}</p>
      </div>
    </div>
  );
}

export default Card
