import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Button from '../../components/base/Button';
import Card from '../../components/base/Card';
import { doctors } from '../../mocks/doctors';
import icons from "../../assects/images/tom_excel_logo.png";

export default function DoctorDetail() {
  const { doctorId } = useParams();
  const navigate = useNavigate();
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [showMonthPicker, setShowMonthPicker] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [doctorData, setDoctorData] = useState(doctors.find(d => d.id === Number(doctorId)));

  const doctor = doctorData;

  if (!doctor) {
    return (
      <div className="min-h-screen bg-secondary-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Doctor Not Found</h2>
          <Button onClick={() => navigate('/')}>Back to Home</Button>
        </div>
      </div>
    );
  }

  const handleLike = () => {
    setDoctorData(prev => prev ? {
      ...prev,
      isLiked: !prev.isLiked,
      likes: prev.isLiked ? prev.likes - 1 : prev.likes + 1
    } : prev);
  };

  const handleBooking = () => {
    if (selectedDate && selectedTime) {
      navigate(`/booking/${doctor.id}?date=${selectedDate}&time=${selectedTime}`);
    }
  };

  // Generate dates for scrollable date selection - updated to handle selected month/year
  const getNext30Days = () => {
    const days = [];
    // Use selected month/year if available, otherwise start from today
    const startDate = selectedDate ? new Date(selectedDate) : new Date();
    const today = new Date();
    
    for (let i = 0; i < 30; i++) {
      const date = new Date(startDate);
      date.setDate(startDate.getDate() + i);
      
      const dayName = date.toLocaleDateString('en-US', { weekday: 'long' }).toLowerCase();
      const dateStr = date.toISOString().split('T')[0];
      const displayDate = date.getDate();
      const displayMonth = date.toLocaleDateString('en-US', { month: 'short' });
      const displayDayShort = date.toLocaleDateString('en-US', { weekday: 'short' });
      
      days.push({
        date: dateStr,
        day: dayName,
        displayDate,
        displayMonth,
        displayDayShort,
        isToday: date.toDateString() === today.toDateString(),
        slots: doctor.availability[dayName as keyof typeof doctor.availability] || []
      });
    }
    
    return days;
  };

  const availableDays = getNext30Days();
  const selectedDayData = availableDays.find(day => day.date === selectedDate);

  // Month picker functions
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const years = Array.from({ length: 5 }, (_, i) => new Date().getFullYear() + i);

  const handleMonthYearSelect = () => {
    // Create a date for the first day of selected month/year
    const firstDayOfMonth = new Date(currentYear, currentMonth, 1);
    const dateStr = firstDayOfMonth.toISOString().split('T')[0];
    setSelectedDate(dateStr);
    setSelectedTime('');
    setShowMonthPicker(false);
  };

  return (
    <div className="min-h-screen bg-secondary-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <button 
                onClick={() => navigate(-1)}
                className="p-2 text-gray-600 hover:text-primary-600 cursor-pointer"
              >
                <i className="ri-arrow-left-line text-xl"></i>
              </button>
              <div className="w-20 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
                {/* <i className="ri-hospital-line text-white text-xl"></i> */}
                              <img src={icons} alt="Hadi Clinic" className="h-10 w-auto" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: '"Pacifico", serif' }}>
                {/* MediBook */}
              </h1>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-4 lg:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-8">
          {/* Doctor Profile */}
          <div className="lg:col-span-1 order-2 lg:order-1">
            <Card className="lg:sticky lg:top-8">
              <div className="p-4 lg:p-6">
                <div className="text-center mb-6">
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="w-24 h-24 lg:w-32 lg:h-32 rounded-full mx-auto mb-4 object-cover object-top"
                  />
                  <div className="flex items-center justify-between mb-2">
                    <h2 className="text-xl lg:text-2xl font-bold text-gray-900">{doctor.name}</h2>
                    <button
                      onClick={handleLike}
                      className={`p-2 rounded-full transition-colors cursor-pointer ${
                        doctor.isLiked 
                          ? 'text-red-600 bg-red-50' 
                          : 'text-gray-400 hover:text-red-600 hover:bg-red-50'
                      }`}
                    >
                      <i className={`${doctor.isLiked ? 'ri-heart-fill' : 'ri-heart-line'} text-xl`}></i>
                    </button>
                  </div>
                  <p className="text-primary-600 font-medium mb-4">{doctor.specialty}</p>
                  
                  <div className="flex items-center justify-center space-x-4 mb-4">
                    <div className="flex items-center">
                      <i className="ri-star-fill text-yellow-400 text-sm mr-1"></i>
                      <span className="text-sm font-medium text-gray-900">{doctor.rating}</span>
                      <span className="text-sm text-gray-500 ml-1">({doctor.reviews})</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <i className="ri-heart-line mr-1"></i>
                      <span>{doctor.likes}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center text-sm text-gray-600">
                    <i className="ri-hospital-line mr-3 w-5 h-5 flex items-center justify-center"></i>
                    <span>{doctor.location}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <i className="ri-map-pin-line mr-3 w-5 h-5 flex items-center justify-center"></i>
                    <span className="break-words">{doctor.address}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <i className="ri-time-line mr-3 w-5 h-5 flex items-center justify-center"></i>
                    <span>{doctor.experience} experience</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <i className="ri-money-dollar-circle-line mr-3 w-5 h-5 flex items-center justify-center"></i>
                    <span>{doctor.consultationFee} KWD consultation</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <i className="ri-global-line mr-3 w-5 h-5 flex items-center justify-center"></i>
                    <span>{doctor.languages.join(', ')}</span>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-gray-200 hidden lg:block">
                  <h3 className="font-semibold text-gray-900 mb-2">About</h3>
                  <p className="text-sm text-gray-600 mb-4">{doctor.bio}</p>
                  
                  <h3 className="font-semibold text-gray-900 mb-2">Education</h3>
                  <p className="text-sm text-gray-600">{doctor.education}</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Booking Section */}
          <div className="lg:col-span-2 order-1 lg:order-2">
            <Card>
              <div className="p-4 lg:p-6">
                <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-4 lg:mb-6">Book Appointment</h3>
                
                {/* Date Selection with Calendar Icon */}
                <div className="mb-6 lg:mb-8">
                  <div className="flex items-center justify-between mb-3 lg:mb-4">
                    <h4 className="text-base lg:text-lg font-semibold text-gray-900">Select Date</h4>
                    <button
                      type="button"
                      onClick={() => setShowMonthPicker(true)}
                      className="p-2 text-primary-600 hover:bg-primary-50 rounded-lg transition-colors cursor-pointer"
                    >
                      <i className="ri-calendar-line text-xl"></i>
                    </button>
                  </div>
                  
                  {/* Scrollable Date List */}
                  <div className="overflow-x-auto scrollbar-hide">
                    <div className="flex space-x-3 pb-2 min-w-max">
                      {availableDays.map((day) => (
                        <button
                          key={day.date}
                          type="button"
                          onClick={() => {
                            setSelectedDate(day.date);
                            setSelectedTime('');
                          }}
                          disabled={day.slots.length === 0}
                          className={`flex-shrink-0 w-20 p-3 rounded-xl border text-center transition-all cursor-pointer ${
                            selectedDate === day.date
                              ? 'bg-primary-600 text-white border-primary-600'
                              : day.slots.length > 0
                              ? 'border-gray-300 hover:border-primary-300 hover:bg-secondary-50'
                              : 'border-gray-200 bg-gray-50 text-gray-400 cursor-not-allowed'
                          }`}
                          style={selectedDate === day.date ? { color: '#ffffff' } : {}}
                        >
                          <div className="text-xs font-medium mb-1">{day.displayDayShort}</div>
                          <div className="text-lg font-bold mb-1">{day.displayDate}</div>
                          <div className="text-xs">{day.displayMonth}</div>
                          {day.isToday && (
                            <div className="w-2 h-2 bg-primary-600 rounded-full mx-auto mt-2"></div>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Month/Year Picker Modal */}
                {showMonthPicker && (
                  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setShowMonthPicker(false)}>
                    <div className="bg-white rounded-xl p-6 max-w-md w-full mx-4" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-semibold text-gray-900">Select Month & Year</h3>
                        <button
                          onClick={() => setShowMonthPicker(false)}
                          className="p-2 text-gray-400 hover:text-gray-600 cursor-pointer"
                        >
                          <i className="ri-close-line text-xl"></i>
                        </button>
                      </div>
                      
                      <div className="space-y-6">
                        {/* Month Selection */}
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-3">Month</label>
                          <div className="grid grid-cols-3 gap-2">
                            {months.map((month, index) => (
                              <button
                                key={month}
                                type="button"
                                onClick={() => setCurrentMonth(index)}
                                className={`p-3 rounded-lg border text-sm font-medium transition-colors cursor-pointer ${
                                  currentMonth === index
                                    ? 'bg-primary-600 text-white border-primary-600'
                                    : 'border-gray-300 hover:border-primary-300 hover:bg-secondary-50'
                                }`}
                                style={currentMonth === index ? { color: '#ffffff' } : {}}
                              >
                                {month.slice(0, 3)}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Year Selection */}
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-3">Year</label>
                          <div className="grid grid-cols-5 gap-2">
                            {years.map((year) => (
                              <button
                                key={year}
                                type="button"
                                onClick={() => setCurrentYear(year)}
                                className={`p-3 rounded-lg border text-sm font-medium transition-colors cursor-pointer ${
                                  currentYear === year
                                    ? 'bg-primary-600 text-white border-primary-600'
                                    : 'border-gray-300 hover:border-primary-300 hover:bg-secondary-50'
                                }`}
                                style={currentYear === year ? { color: '#ffffff' } : {}}
                              >
                                {year}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Apply Button */}
                        <div className="flex justify-end space-x-3 pt-4">
                          <button
                            type="button"
                            onClick={() => setShowMonthPicker(false)}
                            className="px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors cursor-pointer"
                          >
                            Cancel
                          </button>
                          <button
                            type="button"
                            onClick={handleMonthYearSelect}
                            className="px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors cursor-pointer font-medium"
                            style={{ color: '#ffffff' }}
                          >
                            Apply
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Time Selection */}
                {selectedDate && selectedDayData && (
                  <div className="mb-6 lg:mb-8">
                    <h4 className="text-base lg:text-lg font-semibold text-gray-900 mb-3 lg:mb-4">
                      Available Times - {selectedDayData.displayDate} {selectedDayData.displayMonth}
                    </h4>
                    {selectedDayData.slots.length > 0 ? (
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 lg:gap-3">
                        {selectedDayData.slots.map((time) => (
                          <button
                            key={time}
                            onClick={() => setSelectedTime(time)}
                            className={`p-3 rounded-lg border text-center transition-all cursor-pointer ${
                              selectedTime === time
                                ? 'bg-primary-600 text-white border-primary-600'
                                : 'border-gray-300 hover:border-primary-300 hover:bg-secondary-50'
                            }`}
                            style={selectedTime === time ? { color: '#ffffff' } : {}}
                          >
                            <div className="font-medium text-sm">{time}</div>
                          </button>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-8 text-gray-500">
                        <i className="ri-calendar-close-line text-3xl mb-2"></i>
                        <p>No available slots for this date</p>
                      </div>
                    )}
                  </div>
                )}

                {/* Booking Summary */}
                {selectedDate && selectedTime && (
                  <div className="bg-secondary-50 rounded-lg p-4 mb-6">
                    <h4 className="font-semibold text-primary-900 mb-2">Appointment Summary</h4>
                    <div className="space-y-1 text-sm text-primary-800">
                      <div>Doctor: {doctor.name}</div>
                      <div>Date: {selectedDayData?.displayDate} {selectedDayData?.displayMonth}</div>
                      <div>Time: {selectedTime}</div>
                      <div>Location: {doctor.location}</div>
                      <div className="font-semibold">Consultation Fee: {doctor.consultationFee} KWD</div>
                    </div>
                  </div>
                )}

                {/* Book Button */}
                <div className="flex justify-end">
                  <Button
                    onClick={handleBooking}
                    disabled={!selectedDate || !selectedTime}
                    className="w-full sm:w-auto px-6 lg:px-8 py-3 bg-primary-600 hover:bg-primary-700 disabled:bg-gray-400 text-white"
                  >
                    <i className="ri-calendar-check-line mr-2 text-white"></i>
                    Book Appointment
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Mobile About Section */}
        <div className="mt-4 lg:hidden">
          <Card>
            <div className="p-4">
              <h3 className="font-semibold text-gray-900 mb-2">About</h3>
              <p className="text-sm text-gray-600 mb-4">{doctor.bio}</p>
              
              <h3 className="font-semibold text-gray-900 mb-2">Education</h3>
              <p className="text-sm text-gray-600">{doctor.education}</p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
