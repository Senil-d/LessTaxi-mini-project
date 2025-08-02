'use client';

import Header from './components/Header';
import HeroSection from './components/HeroSection';
import DealCard from './components/DealCards';
import { useEffect, useState } from 'react';

export default function HomePage() {
  const [deals, setDeals] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 6;

useEffect(() => {
  fetch('http://localhost:5000/api/deals/get')
    .then((res) => res.json())
    .then((data) => {
      console.log('Deals fetched:', data); 
      setDeals(data);
    })
    .catch((err) => console.error('Failed to fetch deals:', err));
}, []);

  // Get current page deals
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentDeals = deals.slice(indexOfFirst, indexOfLast);

  // Pagination controls
  const totalPages = Math.ceil(deals.length / itemsPerPage);
  const goToNext = () => setCurrentPage((p) => Math.min(p + 1, totalPages));
  const goToPrev = () => setCurrentPage((p) => Math.max(p - 1, 1));

  return (
    <main className="bg-gray-50 min-h-screen">
      <Header />
      <HeroSection />

      <section className="container mx-auto px-4 py-10">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-6 text-blue-900">
          Available Deals
        </h2>

        {deals.length === 0 ? (
          <p className="text-center text-gray-500">Loading deals...</p>
        ) : (
          <>
            {/* Deal Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {currentDeals.map((deal) => (
                <DealCard key={deal._id || deal.id} deal={deal} />
              ))}
            </div>

            {/* Pagination Buttons */}
            <div className="flex justify-center items-center gap-4">
              <button
                onClick={goToPrev}
                disabled={currentPage === 1}
                className="px-4 py-2 text-sm font-medium bg-gray-200 hover:bg-gray-300 rounded disabled:opacity-50"
              >
                Previous
              </button>
              <span className="text-sm text-gray-700">
                Page {currentPage} of {totalPages}
              </span>
              <button
                onClick={goToNext}
                disabled={currentPage === totalPages}
                className="px-4 py-2 text-sm font-medium bg-gray-200 hover:bg-gray-300 rounded disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </>
        )}
      </section>
    </main>
  );
}
