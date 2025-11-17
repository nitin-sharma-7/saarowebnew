'use client';
import { useSearchParams, usePathname, useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import { FaStar, FaMapMarkerAlt, FaUserMd, FaSearch, FaFilter, FaTimes, FaCreditCard, FaHospital, FaLocationArrow, FaCalendarAlt, FaStethoscope, FaShieldAlt } from 'react-icons/fa';
import VideoIntroduction from '@/components/doctor/VideoIntroduction';
import AppointmentForm from '@/components/ui/AppointmentForm';
import { useEffect, useState, useMemo } from 'react';
import Link from 'next/link';
import { SUPPORTED_CITIES } from '@/constants/cities';
import { toSlug } from '@/utils/slug';
import { Virtuoso } from 'react-virtuoso';

const DoctorAppointmentModal = dynamic(() => import('@/components/DoctorAppointmentModal'));

const DoctorsSection = ({
  doctorData,
  surgeryName,
  speciality,
  cities = SUPPORTED_CITIES,
  defaultCity = SUPPORTED_CITIES[0],
  urlFilter = 'all',
  urlSort = 'relevance'
}) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  
  console.log(doctorData);
  // State management
  const [search, setSearch] = useState('');
  const [selectedDate, setSelectedDate] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [modalDoctor, setModalDoctor] = useState(null);
  const [selectedCity, setSelectedCity] = useState(defaultCity);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  
  // Filters
  const [filterSpeciality, setFilterSpeciality] = useState('');
  const [filterExp5Plus, setFilterExp5Plus] = useState(false);
  const [filterRatingMin, setFilterRatingMin] = useState('');
  const [filterAvailability, setFilterAvailability] = useState('any');
  const [sortBy, setSortBy] = useState('relevance');
  const [distanceMaxKm, setDistanceMaxKm] = useState(''); // '', '3', '5', '10', '15'
  const [hasGeo, setHasGeo] = useState(false);
  const [userLoc, setUserLoc] = useState(null); // {lat, lon}

  // Compare feature
  const [compareIds, setCompareIds] = useState([]); // up to 3
  const [showCompareModal, setShowCompareModal] = useState(false);

  // Sync sort with URL-sourced value
  useEffect(() => {
    if (!urlSort) return;
    if (urlSort === 'rating_desc') setSortBy('rating');
    else if (urlSort === 'experience_desc') setSortBy('experience');
    else setSortBy('relevance');
  }, [urlSort]);

  // Keep selected city in sync with incoming prop (e.g., header location change on surgery page)
  useEffect(() => {
    if (!defaultCity) return;
    setSelectedCity(defaultCity);
  }, [defaultCity]);

  // Read persisted geolocation to enable distance filter
  useEffect(() => {
    try {
      const raw = localStorage.getItem('userLocation');
      const loc = raw ? JSON.parse(raw) : null;
      const valid = loc && typeof loc.lat === 'number' && typeof loc.lon === 'number' && !!loc.lat && !!loc.lon;
      setHasGeo(!!valid);
      setUserLoc(valid ? loc : null);
    } catch { setHasGeo(false); setUserLoc(null); }
  }, []);

  // Memoized computations for better performance
  const allSpecialities = useMemo(() => 
    Array.from(
      new Set(
        doctorData
          .flatMap(d => (d.topTreatments || []).map(t => t.key))
          .filter(Boolean)
      )
    ),
    []
  );

  const doctorsForTreatment = doctorData;

  // External URL filter matching
  const matchesUrlFilter = (doc) => {
    switch (urlFilter) {
      case 'male':
        return (doc.gender || '').toLowerCase() === 'male';
      case 'female':
        return (doc.gender || '').toLowerCase() === 'female';
      case 'cashless':
        return !!doc.cashlessAvailable;
      case 'nearby':
        return typeof doc.distanceKm === 'number' ? doc.distanceKm <= 5 : false;
      case 'all':
      default:
        return true;
    }
  };

  

  const toggleCompare = (id) => {
    setCompareIds((prev) => {
      const exists = prev.includes(id);
      if (exists) return prev.filter(x => x !== id);
      if (prev.length >= 3) {
        // lightweight feedback without altering brand
        if (typeof window !== 'undefined') alert('You can compare up to 3 doctors.');
        return prev;
      }
      return [...prev, id];
    });
  };

  // Helper functions
  const parseYears = (exp) => {
    if (!exp) return 0;
    const m = String(exp).match(/(\d+)+/);
    return m ? parseInt(m[1], 10) : 0;
  };

  const isAvailable = (doc) => {
    if (filterAvailability === 'any') return true;
    const today = new Date();
    const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
    const windowEnd = filterAvailability === 'today' ? today : addDays(today, 3);
    
    return (doc.availableDates || []).some(ds => {
      const dt = new Date(ds);
      if (filterAvailability === 'today') {
        return dt.getFullYear() === today.getFullYear() && 
               dt.getMonth() === today.getMonth() && 
               dt.getDate() === today.getDate();
      }
      return dt >= today && dt <= windowEnd;
    });
  };

  // Filter and sort logic
  const isExploreOtherCities = selectedCity === 'Explore other cities';

  const filteredAndSortedDoctors = useMemo(() => {
    // Filter doctors
    const filtered = doctorsForTreatment.filter(doc => {
      const nameMatch = doc.name.toLowerCase().includes(search.toLowerCase());
      const cityMatch = isExploreOtherCities
        ? !cities.includes(doc.city)
        : doc.city === selectedCity;
      const specialityMatch = !filterSpeciality
        ? true
        : (doc.topTreatments || []).some(t => t.key === filterSpeciality);
      const expMatch = filterExp5Plus ? parseYears(doc.experience) >= 5 : true;
      const ratingVal = parseFloat(doc.rating || '0');
      const ratingMatch = filterRatingMin ? ratingVal >= parseFloat(filterRatingMin) : true;
      const availMatch = isAvailable(doc);
      const extFilterMatch = matchesUrlFilter(doc);
      const distanceMatch = hasGeo && distanceMaxKm
        ? (typeof doc.distanceKm === 'number' ? doc.distanceKm <= parseFloat(distanceMaxKm) : true)
        : true;

      return nameMatch && cityMatch && specialityMatch && expMatch && ratingMatch && availMatch && extFilterMatch && distanceMatch;
    });

    // Sort doctors
    return [...filtered].sort((a, b) => {
      if (sortBy === 'rating') {
        return parseFloat(b.rating || '0') - parseFloat(a.rating || '0');
      }
      if (sortBy === 'experience') {
        return parseYears(b.experience) - parseYears(a.experience);
      }
      return 0; // relevance (default order)
    });
  }, [
    doctorsForTreatment, search, selectedCity, isExploreOtherCities, cities,
    filterSpeciality, filterExp5Plus, filterRatingMin, filterAvailability,
    sortBy, urlFilter, hasGeo, distanceMaxKm
  ]);

  // Compare helpers (placed after filteredAndSortedDoctors so it's initialized)
  const allDoctorsMap = useMemo(() => {
    const m = new Map();
    doctorData.forEach(d => m.set(d.id, d));
    filteredAndSortedDoctors.forEach(d => m.set(d.id, d));
    return m;
  }, [filteredAndSortedDoctors]);

  // Prefetch top doctor profile routes to speed up navigation
  useEffect(() => {
    try {
      filteredAndSortedDoctors.slice(0, 20).forEach((d) => {
        const url = `/doctors/${toSlug(d.name)}`;
        router.prefetch(url);
      });
    } catch (_) {
      // no-op
    }
  }, [filteredAndSortedDoctors, router]);

  const clearAllFilters = () => {
    setFilterSpeciality('');
    setFilterExp5Plus(false);
    setFilterRatingMin('');
    setFilterAvailability('any');
    setSortBy('relevance');
    setSearch('');
    setDistanceMaxKm('');
  };

  const activeFiltersCount = [
    filterSpeciality,
    filterExp5Plus,
    filterRatingMin !== '',
    filterAvailability !== 'any',
    search,
    !!distanceMaxKm
  ].filter(Boolean).length;

  // Helper to compute availability label
  const getAvailabilityLabel = (dates) => {
    if (!Array.isArray(dates) || dates.length === 0) return '';
    const today = new Date();
    const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    for (const ds of dates) {
      const d = new Date(ds);
      if (isNaN(d)) continue;
      const only = new Date(d.getFullYear(), d.getMonth(), d.getDate());
      const diff = Math.round((only - start) / (1000 * 60 * 60 * 24));
      if (diff === 0) return 'Available today';
      if (diff > 0 && diff <= 3) return 'Next 3 days';
    }
    return '';
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 py-6 lg:py-10">
        <div className="flex flex-col xl:flex-row gap-6 lg:gap-10">
          
          {/* Left Side - Doctor Listings */}
          <div className="flex-1 max-w-none">
            {/* Header */}
            <div className="bg-white rounded-lg shadow-sm p-4 lg:p-6 mb-6">
              <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
                Best {surgeryName} Specialists
              </h1>
              <p className="text-gray-600 text-sm lg:text-base">
                Find verified doctors with {filteredAndSortedDoctors.length} specialists available in {selectedCity}
              </p>
            </div>

            {/* Search and Mobile Filter Toggle */}
            <div className="bg-white rounded-lg shadow-sm p-4 mb-4">
              <div className="flex gap-3">
                <div className="relative flex-1">
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder={`Search doctors for ${surgeryName}...`}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                  <FaSearch className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                </div>
                
                {/* Mobile Filter Button */}
                <button
                  className="lg:hidden flex items-center gap-2 px-4 py-3 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors relative"
                  onClick={() => setShowMobileFilters(!showMobileFilters)}
                >
                  <FaFilter className="text-sm" />
                  Filters
                  {activeFiltersCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-purple-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {activeFiltersCount}
                    </span>
                  )}
                </button>
              </div>
            </div>

            {/* Sticky Applied Filters Bar */}
            {activeFiltersCount > 0 && (
              <div className="sticky top-2 z-20 bg-white/80 backdrop-blur rounded-lg border border-gray-200 shadow-sm p-3 mb-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs text-gray-600">Applied:</span>
                  {filterSpeciality && (
                    <button onClick={() => setFilterSpeciality('')} className="text-xs px-2 py-1 rounded-full bg-purple-100 text-purple-700 border border-purple-200">
                      Speciality: {filterSpeciality} ×
                    </button>
                  )}
                  {filterExp5Plus && (
                    <button onClick={() => setFilterExp5Plus(false)} className="text-xs px-2 py-1 rounded-full bg-purple-100 text-purple-700 border border-purple-200">
                      5+ yrs ×
                    </button>
                  )}
                  {filterRatingMin !== '' && (
                    <button onClick={() => setFilterRatingMin('')} className="text-xs px-2 py-1 rounded-full bg-purple-100 text-purple-700 border border-purple-200">
                      Rating {filterRatingMin}+ ×
                    </button>
                  )}
                  {filterAvailability !== 'any' && (
                    <button onClick={() => setFilterAvailability('any')} className="text-xs px-2 py-1 rounded-full bg-purple-100 text-purple-700 border border-purple-200">
                      {filterAvailability === 'today' ? 'Today' : 'Next 3 days'} ×
                    </button>
                  )}
                  {search && (
                    <button onClick={() => setSearch('')} className="text-xs px-2 py-1 rounded-full bg-purple-100 text-purple-700 border border-purple-200">
                      Search: {search} ×
                    </button>
                  )}
                  {hasGeo && distanceMaxKm && (
                    <button onClick={() => setDistanceMaxKm('')} className="text-xs px-2 py-1 rounded-full bg-purple-100 text-purple-700 border border-purple-200">
                      ≤ {distanceMaxKm} km ×
                    </button>
                  )}
                  <button onClick={clearAllFilters} className="ml-auto text-xs text-purple-600 hover:text-purple-700 underline">Clear all</button>
                </div>
              </div>
            )}

            {/* City Filter Pills */}
            <div className="bg-white rounded-lg shadow-sm p-4 mb-4">
              <h3 className="text-sm font-semibold text-gray-700 mb-3">Select City</h3>
              <div className="flex flex-wrap gap-2">
                {[...cities, 'Explore other cities'].map((city, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedCity(city)}
                    className={`px-4 py-2 rounded-full border text-sm font-medium transition-all ${
                      selectedCity === city
                        ? 'bg-purple-100 border-purple-500 text-purple-700 shadow-sm'
                        : 'text-gray-600 border-gray-300 hover:border-gray-400 hover:bg-gray-50'
                    }`}
                  >
                    {city}
                  </button>
                ))}
              </div>
            </div>

            {/* Desktop Filters */}
            <div className="hidden lg:block bg-white rounded-lg shadow-sm p-4 mb-6">
              <div className="flex flex-wrap gap-3 items-center justify-between">
                <div className="flex flex-wrap gap-3 items-center">
                  {/* Speciality Filter */}
                  <select
                    className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                    value={filterSpeciality}
                    onChange={(e) => setFilterSpeciality(e.target.value)}
                  >
                    <option value="">All Specialities</option>
                    {allSpecialities.map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>

                  {/* Experience Filter */}
                  <label className="flex items-center gap-2 text-sm text-gray-700 border border-gray-300 rounded-lg px-3 py-2 cursor-pointer hover:bg-gray-50">
                    <input 
                      type="checkbox" 
                      checked={filterExp5Plus} 
                      onChange={(e) => setFilterExp5Plus(e.target.checked)}
                      className="rounded text-purple-500 focus:ring-purple-500"
                    />
                    5+ Years Experience
                  </label>

                  {/* Rating Filter */}
                  <select
                    className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                    value={filterRatingMin}
                    onChange={(e) => setFilterRatingMin(e.target.value)}
                  >
                    <option value="">All Ratings</option>
                    <option value="4.0">4.0+ Rating</option>
                    <option value="4.5">4.5+ Rating</option>
                  </select>

                  {/* Availability Filter */}
                  <select
                    className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                    value={filterAvailability}
                    onChange={(e) => setFilterAvailability(e.target.value)}
                  >
                    <option value="any">Any Date</option>
                    <option value="today">Available Today</option>
                    <option value="next3">Next 3 Days</option>
                  </select>

                  {/* Distance Filter (only when geolocation present) */}
                  {hasGeo && (
                    <select
                      className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                      value={distanceMaxKm}
                      onChange={(e) => setDistanceMaxKm(e.target.value)}
                    >
                      <option value="">Any distance</option>
                      <option value="3">Within 3 km</option>
                      <option value="5">Within 5 km</option>
                      <option value="10">Within 10 km</option>
                      <option value="15">Within 15 km</option>
                    </select>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  {/* Sort */}
                  <select
                    className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                  >
                    <option value="relevance">Sort by Relevance</option>
                    <option value="rating">Sort by Rating</option>
                    <option value="experience">Sort by Experience</option>
                  </select>

                  {/* Clear Filters */}
                  {activeFiltersCount > 0 && (
                    <button
                      className="text-sm text-purple-600 font-medium hover:text-purple-700 underline"
                      onClick={clearAllFilters}
                    >
                      Clear All ({activeFiltersCount})
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Mobile Filters Modal */}
            {showMobileFilters && (
              <div className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-50">
                <div className="bg-white h-full w-full max-w-sm ml-auto p-4 overflow-y-auto">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-semibold">Filters</h3>
                    <button
                      onClick={() => setShowMobileFilters(false)}
                      className="p-2 hover:bg-gray-100 rounded-full"
                    >
                      <FaTimes />
                    </button>
                  </div>

                  <div className="space-y-4">
                    {/* Mobile filter controls - same as desktop but vertical layout */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Speciality</label>
                      <select
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                        value={filterSpeciality}
                        onChange={(e) => setFilterSpeciality(e.target.value)}
                      >
                        <option value="">All Specialities</option>
                        {allSpecialities.map(s => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="flex items-center gap-2 text-sm text-gray-700">
                        <input 
                          type="checkbox" 
                          checked={filterExp5Plus} 
                          onChange={(e) => setFilterExp5Plus(e.target.checked)}
                          className="rounded text-purple-500"
                        />
                        5+ Years Experience
                      </label>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Minimum Rating</label>
                      <select
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                        value={filterRatingMin}
                        onChange={(e) => setFilterRatingMin(e.target.value)}
                      >
                        <option value="">All Ratings</option>
                        <option value="4.0">4.0+ Rating</option>
                        <option value="4.5">4.5+ Rating</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Availability</label>
                      <select
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                        value={filterAvailability}
                        onChange={(e) => setFilterAvailability(e.target.value)}
                      >
                        <option value="any">Any Date</option>
                        <option value="today">Available Today</option>
                        <option value="next3">Next 3 Days</option>
                      </select>
                    </div>

                    {hasGeo && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Distance</label>
                        <select
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                          value={distanceMaxKm}
                          onChange={(e) => setDistanceMaxKm(e.target.value)}
                        >
                          <option value="">Any distance</option>
                          <option value="3">Within 3 km</option>
                          <option value="5">Within 5 km</option>
                          <option value="10">Within 10 km</option>
                          <option value="15">Within 15 km</option>
                        </select>
                      </div>
                    )}

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
                      <select
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                      >
                        <option value="relevance">Relevance</option>
                        <option value="rating">Rating</option>
                        <option value="experience">Experience</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex gap-3 mt-6">
                    <button
                      className="flex-1 py-2 px-4 border border-gray-300 rounded-lg text-sm font-medium"
                      onClick={clearAllFilters}
                    >
                      Clear All
                    </button>
                    <button
                      className="flex-1 py-2 px-4 bg-purple-600 text-white rounded-lg text-sm font-medium"
                      onClick={() => setShowMobileFilters(false)}
                    >
                      Apply Filters
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* View All Link */}
            {!isExploreOtherCities && (
              <div className="mb-4">
                <Link
                  href={`/doctors/${selectedCity}`}
                  className="inline-flex items-center text-sm text-purple-600 font-medium hover:text-purple-700 transition-colors"
                >
                  View all {surgeryName} specialists in {selectedCity} →
                </Link>
              </div>
            )}

                            {/* Results Count */}
            <div className="mb-4">
              <p className="text-sm text-gray-600">
                <FaSearch className="inline mr-2" />
                Showing {filteredAndSortedDoctors.length} doctors
                {search && ` for "${search}"`}
                {selectedCity !== 'Explore other cities' && ` in ${selectedCity}`}
              </p>
            </div>

            {/* Doctor Cards - Virtualized List */}
            <div className="space-y-4">
              {filteredAndSortedDoctors.length === 0 ? (
                <div className="bg-white rounded-lg shadow-sm p-8 text-center">
                  <FaHospital className="text-gray-400 text-4xl mb-4 mx-auto" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No doctors found</h3>
                  <p className="text-gray-600 mb-4">
                    Try adjusting your search criteria or filters to find more specialists.
                  </p>
                  <button
                    onClick={clearAllFilters}
                    className="text-purple-600 font-medium hover:text-purple-700"
                  >
                    Clear all filters
                  </button>
                </div>
              ) : (
                <Virtuoso
                  data={filteredAndSortedDoctors}
                  totalCount={filteredAndSortedDoctors.length}
                  useWindowScroll
                  computeItemKey={(index, item) => item._id}
                  itemContent={(index) => {
                    const doctor = filteredAndSortedDoctors[index];
                    return (
                      <div className="mb-4">
                        <Link 
                          prefetch 
                          href={`/doctor/${toSlug(doctor._id)}`} 
                          className="block group"
                        >
                          <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-200 p-4 lg:p-6 group-hover:border-purple-200 border border-transparent">
                            <div className="flex flex-col lg:flex-row gap-4 lg:gap-6">
                              
                              {/* Doctor Image & Price */}
                              <div className="flex flex-col items-center lg:items-start lg:w-32 flex-shrink-0">
                                <div className="w-24 h-24 lg:w-28 lg:h-28 bg-gradient-to-br from-gray-200 to-gray-300 rounded-xl mb-3 flex items-center justify-center">
                                  <FaUserMd className="text-gray-500 text-2xl" />
                                </div>

                                {/* Compare toggle */}
                                <div>
                                  <label className="inline-flex items-center gap-2 text-xs text-gray-700 cursor-pointer select-none">
                                    <input
                                      type="checkbox"
                                      checked={compareIds.includes(doctor._id)}
                                      onChange={(e) => { e.stopPropagation(); toggleCompare(doctor._id); }}
                                      onClick={(e) => e.preventDefault()}
                                      className="w-4 h-4 rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                                    />
                                    Compare
                                  </label>
                                </div>
                                <div className="text-center">
                                  <div className="text-xs text-gray-500 line-through">₹1000</div>
                                  <div className="text-sm font-semibold text-green-600">Free Today</div>
                                </div>
                              </div>

                              {/* Doctor Information */}
                              <div className="flex-1 space-y-3">
                                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                                  <div>
                                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-purple-700 transition-colors">
                                      {doctor.name}
                                    </h3>
                                    <p className="text-sm text-gray-600">
                                      {doctor.speciality || speciality} Specialist
                                    </p>
                                    {/* Availability chip under name */}
                                    {(() => {
                                      const label = getAvailabilityLabel(doctor.availableDates);
                                      return label ? (
                                        <span className="inline-flex items-center mt-1 text-xs font-medium px-2 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                                          <FaCalendarAlt className="mr-1" /> {label}
                                        </span>
                                      ) : null;
                                    })()}
                                  </div>
                                  <span className="bg-purple-100 text-purple-700 text-xs font-medium px-3 py-1 rounded-full self-start">
                                    {doctor.qualification}
                                  </span>
                                </div>

                                {/* Badges */}
                                <div className="flex flex-wrap gap-2">
                                  {doctor.cashlessAvailable && (
                                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                                      <FaCreditCard className="mr-1" /> Cashless Available
                                    </span>
                                  )}
                                  {doctor.gender && (
                                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                                      <FaUserMd className="mr-1" /> {doctor.gender} Doctor
                                    </span>
                                  )}
                                  {typeof doctor.distanceKm === 'number' && doctor.distanceKm <= 5 && (
                                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-700">
                                      <FaLocationArrow className="mr-1" /> {doctor.distanceKm}km away
                                    </span>
                                  )}
                                </div>

                                {/* Location */}
                                <div className="flex items-start gap-2 text-sm text-gray-600">
                                  <FaMapMarkerAlt className="text-red-500 mt-0.5 flex-shrink-0" />
                                  <span className="line-clamp-2">{doctor.clinicAddress}</span>
                                </div>

                                {/* Stats */}
                                <div className="flex flex-wrap gap-4 lg:gap-6 text-sm">
                                  <div className="flex items-center gap-2">
                                    <FaStethoscope className="text-blue-600" />
                                    <span className="text-gray-700">{doctor.experience}+ Exp </span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <FaStar className="text-yellow-400" />
                                    <span className="font-medium">{doctor.rating}</span>
                                    <span className="text-gray-500">({doctor.reviews} reviews)</span>
                                  </div>
                                </div>

                                {/* Insurance */}
                                <div>
                                  <p className="text-sm font-medium text-gray-700 mb-2 flex items-center">
                                    <FaShieldAlt className="mr-2 text-green-600" />
                                    Insurance Accepted
                                  </p>
                                  <div className="flex gap-2">
                                    {[1,2,3].map(i => (
                                      <div key={i} className="w-12 h-6 bg-gray-200 rounded border" />
                                    ))}
                                    <span className="text-xs text-gray-500 self-center">+20 more</span>
                                  </div>
                                </div>
                              </div>

                              {/* Video Introduction */}
                              {doctor.videoUrl && (
                                <div className="lg:w-48 flex-shrink-0">
                                  <VideoIntroduction 
                                    videoUrl={doctor.videoUrl}
                                    thumbnail={doctor.image}
                                    name={doctor.name}
                                    specialty={doctor.specialty}
                                  />
                                </div>
                              )}

                              {/* Available Dates & Booking */}
                              <div className="lg:w-64 flex-shrink-0 space-y-4">
                                <div>
                                  <p className="text-sm font-medium text-gray-700 mb-2 flex items-center">
                                    <FaCalendarAlt className="mr-2 text-purple-600" />
                                    Available Dates
                                  </p>
                                  <div className="grid grid-cols-2 gap-2">
                                    {doctor.availableDates?.slice(0, 4).map((date, i) => (
                                      <button
                                        key={i}
                                        onClick={(e) => {
                                          e.preventDefault();
                                          e.stopPropagation();
                                          setSelectedDate(date);
                                        }}
                                        className={`text-xs px-2 py-2 rounded-lg border text-center transition-all ${
                                          selectedDate === date
                                            ? 'bg-purple-100 border-purple-500 text-purple-700'
                                            : 'border-gray-200 text-gray-700 hover:border-gray-300 hover:bg-gray-50'
                                        }`}
                                      >
                                        <div className="font-medium">{date}</div>
                                        <div className="text-green-600">Available</div>
                                      </button>
                                    ))}
                                  </div>
                                </div>

                                <button
                                  className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white text-sm font-medium py-3 px-4 rounded-lg transition-all duration-200 transform hover:scale-105 shadow-md hover:shadow-lg flex items-center justify-center"
                                  onClick={(e) => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    setModalDoctor(doctor);
                                    setShowModal(true);
                                  }}
                                >
                                  <FaCalendarAlt className="mr-2" />
                                  Book Free Consultation
                                </button>
                              </div>
                            </div>
                          </div>
                        </Link>
                      </div>
                    );
                  }}
                  overscan={5}
                />
              )}
            </div>
          </div>

          {/* Right Side - Appointment Form */}
          <div className="w-full xl:w-96 flex-shrink-0">
            <div className="sticky top-4">
              <AppointmentForm topCities={cities} doctors={doctorData} surgeryName={surgeryName} />
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Compare Drawer */}
      {compareIds.length > 0 && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 w-[96%] max-w-6xl z-40">
          <div className="bg-white border border-gray-200 shadow-xl rounded-2xl p-3">
            <div className="flex items-center justify-between mb-2">
              <div className="text-sm font-medium text-gray-800">Compare doctors ({compareIds.length}/3)</div>
              <button
                onClick={() => setCompareIds([])}
                className="text-xs text-gray-500 hover:text-gray-700 flex items-center gap-1"
              >
                <FaTimes /> Clear
              </button>
            </div>
            <div className="flex items-stretch gap-3">
              {compareIds.map((id) => {
                const d = allDoctorsMap.get(id);
                if (!d) return null;
                return (
                  <div key={id} className="flex-1 min-w-0 bg-gray-50 border border-gray-200 rounded-xl p-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-gray-900 truncate">{d.name}</div>
                        <div className="text-[11px] text-gray-600 truncate">{d.qualification}</div>
                        <div className="text-[11px] text-gray-600">{d.experience}</div>
                      </div>
                      <button
                        onClick={() => setCompareIds(prev => prev.filter(x => x !== id))}
                        className="text-gray-400 hover:text-gray-600"
                        aria-label="Remove from compare"
                      >
                        <FaTimes />
                      </button>
                    </div>
                  </div>
                );
              })}
              <button
                onClick={() => setShowCompareModal(true)}
                className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium rounded-lg whitespace-nowrap"
              >
                Compare
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Compare Modal */}
      {showCompareModal && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowCompareModal(false)} />
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[96%] max-w-5xl">
            <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden">
              <div className="flex items-center justify-between p-4 border-b">
                <h3 className="text-base font-semibold text-gray-900">Compare doctors</h3>
                <button onClick={() => setShowCompareModal(false)} className="text-gray-500 hover:text-gray-700" aria-label="Close">
                  <FaTimes />
                </button>
              </div>
              <div className="p-4 overflow-x-auto">
                <div className={`grid gap-4`} style={{ gridTemplateColumns: `160px repeat(${compareIds.length}, minmax(200px, 1fr))` }}>
                  {/* Labels column */}
                  <div className="text-sm text-gray-600 space-y-3">
                    <div className="font-medium text-gray-800">Doctor</div>
                    <div>Qualification</div>
                    <div>Experience</div>
                    <div>Rating</div>
                    <div>Cashless</div>
                    <div>Distance</div>
                    <div>Top Treatments</div>
                  </div>
                  {/* Values columns */}
                  {compareIds.map((id) => {
                    const d = allDoctorsMap.get(id);
                    if (!d) return <div key={id} />;
                    return (
                      <div key={id} className="text-sm text-gray-800 space-y-3">
                        <div className="font-semibold">{d.name}</div>
                        <div className="text-gray-700">{d.qualification || '-'}</div>
                        <div className="text-gray-700">{d.experience || '-'}</div>
                        <div className="flex items-center gap-2"><FaStar className="text-yellow-400" /> {d.rating || '-'}</div>
                        <div>{d.cashlessAvailable ? 'Yes' : 'No'}</div>
                        <div>{typeof d.distanceKm === 'number' ? `${d.distanceKm} km` : '-'}</div>
                        <div className="flex flex-wrap gap-1">
                          {(d.topTreatments || []).slice(0,3).map((t, i) => (
                            <span key={i} className="text-[10px] bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full">{t.title}</span>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="p-4 border-t flex items-center justify-end gap-2">
                <button onClick={() => setShowCompareModal(false)} className="px-4 py-2 text-sm rounded-lg border border-gray-300 hover:bg-gray-50">Close</button>
                <button onClick={() => setShowCompareModal(false)} className="px-4 py-2 text-sm rounded-lg bg-purple-600 hover:bg-purple-700 text-white">Done</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Booking Modal */}
      {showModal && modalDoctor && (
        <DoctorAppointmentModal 
          doctor={modalDoctor} 
          onClose={() => setShowModal(false)} 
        />
      )}
    </div>
  );
};

export default DoctorsSection;