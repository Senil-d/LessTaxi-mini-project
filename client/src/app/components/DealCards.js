import Image from 'next/image';

export default function DealCard({ deal }) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden transition-transform hover:scale-105 flex flex-col justify-between">
      {/* Image */}
      <div className="relative h-48 w-full">
        <Image
          src={deal.image || '/fallback.png'}
          alt={deal.title}
          fill
          className="object-cover"
        />
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-grow">
        {/* Title and Location */}
        <div className="mb-1">
          <h3 className="text-lg font-bold text-gray-800">{deal.title}</h3>
          <p className="text-sm text-gray-600">📍 {deal.location}</p>
        </div>

        {/* Reviews and Purchased */}
        <div className="flex justify-between text-sm text-gray-500 my-2">
          <p>⭐ {deal.reviews} reviews</p>
          <p>🛒 {deal.purchased} purchased</p>
        </div>

        {/* Features */}
        <ul className="text-sm text-gray-600 list-disc list-inside mb-3">
          {deal.features.slice(0, 4).map((feature, index) => (
            <li key={index}>{feature}</li>
          ))}
        </ul>

       {/* Prices with labels and offer highlight */}
       <div className="mb-4">
         <p className="text-sm text-gray-600">
           Normal Price:{' '}
           <span className="line-through text-red-500">{deal.normalPrice}</span>
         </p>
         <div className="mt-1 inline-block bg-green-100 text-green-800 font-bold px-3 py-1 rounded-full text-base shadow-sm animate-pulse">
           🎉 Deal: {deal.discountedPrice}
         </div>
       </div>   

        {/* Buttons */}
        <div className="mt-4 flex justify-between gap-2">
          <button
            disabled
            className="flex-1 bg-blue-600 text-white text-sm font-medium py-2 px-3 rounded shadow transform transition-transform duration-300 hover:scale-105 hover:shadow-lg"
          >
            View Details
          </button>
          <button
            disabled
            className="flex-1 bg-green-600 text-white text-sm font-medium py-2 px-3 rounded shadow transform transition-transform duration-300 hover:scale-105 hover:shadow-lg"
          >
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
}
