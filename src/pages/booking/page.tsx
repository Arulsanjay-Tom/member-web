import { useState, useEffect } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import Button from '../../components/base/Button';
import Card from '../../components/base/Card';
import { doctors } from '../../mocks/doctors';
import icons from "../../assects/images/tom_excel_logo.png";

export default function Booking() {
  const { doctorId } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [selectedDate, setSelectedDate] = useState(searchParams.get('date') || '');
  const [selectedTime, setSelectedTime] = useState(searchParams.get('time') || '');
  const [showMonthPicker, setShowMonthPicker] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [formData, setFormData] = useState({
    patientName: '',
    phone: '',
    email: '',
    appointmentType: 'clinic',
    notes: '',
    promoCode: '',
    acceptTerms: false
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const doctor = doctors.find(d => d.id === Number(doctorId));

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

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  // Generate next 30 days for scrollable date selection
  const getNext30Days = () => {
    const days = [];
    const today = new Date();
    
    for (let i = 0; i < 30; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      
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
        isToday: i === 0,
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
    const selectedDate = new Date(currentYear, currentMonth, 1);
    const dateStr = selectedDate.toISOString().split('T')[0];
    setSelectedDate(dateStr);
    setSelectedTime('');
    setShowMonthPicker(false);
    if (errors.selectedDate) {
      setErrors(prev => ({ ...prev, selectedDate: '' }));
    }
  };

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!selectedDate) {
      newErrors.selectedDate = 'Please select a date';
    }
    if (!selectedTime) {
      newErrors.selectedTime = 'Please select a time';
    }
    if (!formData.patientName.trim()) {
      newErrors.patientName = 'Patient name is required';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData.acceptTerms) {
      newErrors.acceptTerms = 'Please accept the terms and conditions';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleContinue = () => {
    if (validateForm()) {
      const bookingData = {
        doctorId,
        date: selectedDate,
        time: selectedTime,
        ...formData
      };
      navigate(`/payment/${doctorId}?${new URLSearchParams({
        date: selectedDate,
        time: selectedTime,
        patientName: formData.patientName,
        phone: formData.phone,
        email: formData.email,
        appointmentType: formData.appointmentType,
        notes: formData.notes,
        promoCode: formData.promoCode
      }).toString()}`);
    }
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

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4 lg:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-8">
          {/* Booking Summary */}
          <div className="lg:col-span-1 order-2 lg:order-1">
            <Card className="lg:sticky lg:top-8">
              <div className="p-4 lg:p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Appointment Summary</h3>
                
                <div className="flex items-center space-x-3 mb-4">
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="w-12 h-12 rounded-full object-cover object-top"
                  />
                  <div>
                    <h4 className="font-medium text-gray-900">{doctor.name}</h4>
                    <p className="text-sm text-primary-600">{doctor.specialty}</p>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  {selectedDate && (
                    <div className="flex items-center text-sm text-gray-600">
                      <i className="ri-calendar-line mr-3 w-4 h-4 flex items-center justify-center"></i>
                      <span className="break-words">{formatDate(selectedDate)}</span>
                    </div>
                  )}
                  {selectedTime && (
                    <div className="flex items-center text-sm text-gray-600">
                      <i className="ri-time-line mr-3 w-4 h-4 flex items-center justify-center"></i>
                      <span>{selectedTime}</span>
                    </div>
                  )}
                  <div className="flex items-center text-sm text-gray-600">
                    <i className="ri-hospital-line mr-3 w-4 h-4 flex items-center justify-center"></i>
                    <span className="break-words">{doctor.location}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <i className="ri-map-pin-line mr-3 w-4 h-4 flex items-center justify-center"></i>
                    <span className="break-words">{doctor.address}</span>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-4">
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-gray-900">Consultation Fee</span>
                    <span className="font-bold text-lg text-gray-900">{doctor.consultationFee} KWD</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Booking Form */}
          <div className="lg:col-span-2 order-1 lg:order-2">
            <Card>
              <div className="p-4 lg:p-6 space-y-6">
                <h3 className="text-xl lg:text-2xl font-bold text-gray-900">Book Appointment</h3>
                
                {/* Date Selection with Calendar Icon */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-base lg:text-lg font-semibold text-gray-900">Select Date *</h4>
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
                            if (errors.selectedDate) {
                              setErrors(prev => ({ ...prev, selectedDate: '' }));
                            }
                          }}
                          disabled={day.slots.length === 0}
                          className={`flex-shrink-0 w-20 p-3 rounded-xl border text-center transition-all cursor-pointer ${
                            selectedDate === day.date
                              ? 'bg-primary-600 text-white border-primary-600'
                              : day.slots.length > 0
                              ? 'border-gray-300 hover:border-primary-300 hover:bg-secondary-50'
                              : 'border-gray-200 bg-gray-50 text-gray-400 cursor-not-allowed'
                          }`}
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
                  {errors.selectedDate && (
                    <p className="text-sm text-red-600 mt-2">{errors.selectedDate}</p>
                  )}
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
                  <div>
                    <h4 className="text-base lg:text-lg font-semibold text-gray-900 mb-3">
                      Available Times - {selectedDayData.displayDate} {selectedDayData.displayMonth} *
                    </h4>
                    {selectedDayData.slots.length > 0 ? (
                      <>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 lg:gap-3 mb-2">
                          {selectedDayData.slots.map((time) => (
                            <button
                              key={time}
                              type="button"
                              onClick={() => {
                                setSelectedTime(time);
                                if (errors.selectedTime) {
                                  setErrors(prev => ({ ...prev, selectedTime: '' }));
                                }
                              }}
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
                        {errors.selectedTime && (
                          <p className="text-sm text-red-600">{errors.selectedTime}</p>
                        )}
                      </>
                    ) : (
                      <div className="text-center py-8 text-gray-500">
                        <i className="ri-calendar-close-line text-3xl mb-2"></i>
                        <p>No available slots for this date</p>
                      </div>
                    )}
                  </div>
                )}
                
                <form id="booking-form" className="space-y-4 lg:space-y-6">
                  {/* Patient Name */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Patient Name *
                    </label>
                    <input
                      type="text"
                      name="patientName"
                      value={formData.patientName}
                      onChange={(e) => handleInputChange('patientName', e.target.value)}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm ${
                        errors.patientName ? 'border-red-300' : 'border-gray-300'
                      }`}
                      placeholder="Enter patient full name"
                    />
                    {errors.patientName && (
                      <p className="mt-1 text-sm text-red-600">{errors.patientName}</p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm ${
                        errors.phone ? 'border-red-300' : 'border-gray-300'
                      }`}
                      placeholder="+965 XXXX XXXX"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-sm text-red-600">{errors.phone}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm ${
                        errors.email ? 'border-red-300' : 'border-gray-300'
                      }`}
                      placeholder="patient@example.com"
                    />
                    {errors.email && (
                      <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                    )}
                  </div>

                  {/* Appointment Type */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      Appointment Type
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 lg:gap-4">
                      <button
                        type="button"
                        onClick={() => handleInputChange('appointmentType', 'clinic')}
                        className={`p-3 lg:p-4 border rounded-lg text-left transition-all cursor-pointer ${
                          formData.appointmentType === 'clinic'
                            ? 'border-primary-500 bg-secondary-50 text-primary-900'
                            : 'border-gray-300 hover:border-primary-300'
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <i className="ri-hospital-line text-lg lg:text-xl"></i>
                          <div>
                            <div className="font-medium text-sm lg:text-base">Clinic Visit</div>
                            <div className="text-xs lg:text-sm text-gray-600">Visit doctor at clinic</div>
                          </div>
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleInputChange('appointmentType', 'video')}
                        className={`p-3 lg:p-4 border rounded-lg text-left transition-all cursor-pointer ${
                          formData.appointmentType === 'video'
                            ? 'border-primary-500 bg-secondary-50 text-primary-900'
                            : 'border-gray-300 hover:border-primary-300'
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <i className="ri-video-line text-lg lg:text-xl"></i>
                          <div>
                            <div className="font-medium text-sm lg:text-base">Video Call</div>
                            <div className="text-xs lg:text-sm text-gray-600">Online consultation</div>
                          </div>
                        </div>
                      </button>
                    </div>
                  </div>

                  {/* Notes */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Additional Notes (Optional)
                    </label>
                    <textarea
                      name="notes"
                      value={formData.notes}
                      onChange={(e) => handleInputChange('notes', e.target.value)}
                      maxLength={500}
                      rows={3}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm resize-none"
                      placeholder="Any specific concerns or symptoms you'd like to discuss..."
                    />
                    <div className="mt-1 text-xs text-gray-500 text-right">
                      {formData.notes.length}/500 characters
                    </div>
                  </div>

                  {/* Promo Code */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Promo Code (Optional)
                    </label>
                    <div className="flex space-x-3">
                      <input
                        type="text"
                        name="promoCode"
                        value={formData.promoCode}
                        onChange={(e) => handleInputChange('promoCode', e.target.value)}
                        className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm"
                        placeholder="Enter promo code"
                      />
                      <button
                        type="button"
                        className="px-4 lg:px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors whitespace-nowrap cursor-pointer text-sm"
                      >
                        Apply
                      </button>
                    </div>
                  </div>

                  {/* Terms and Conditions */}
                  <div className="flex items-start space-x-3">
                    <input
                      type="checkbox"
                      name="acceptTerms"
                      checked={formData.acceptTerms}
                      onChange={(e) => handleInputChange('acceptTerms', e.target.checked)}
                      className="mt-1 h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded cursor-pointer"
                    />
                    <div className="text-sm">
                      <span className="text-gray-700">
                        I agree to the{' '}
                        <button
                          type="button"
                          className="text-primary-600 hover:text-primary-700 underline cursor-pointer"
                        >
                          Terms & Conditions
                        </button>
                        {' '}and{' '}
                        <button
                          type="button"
                          className="text-primary-600 hover:text-primary-700 underline cursor-pointer"
                        >
                          Privacy Policy
                        </button>
                      </span>
                      {errors.acceptTerms && (
                        <p className="mt-1 text-red-600">{errors.acceptTerms}</p>
                      )}
                    </div>
                  </div>

                  {/* Continue Button */}
                  <div className="flex justify-end pt-4 lg:pt-6">
                    <Button
                      onClick={handleContinue}
                      className="w-full sm:w-auto px-6 lg:px-8 py-3 bg-primary-600 hover:bg-primary-700 text-white"
                    >
                       Proceed to pay
                      <i className="ri-arrow-right-line ml-2"></i>
                    </Button>
                  </div>
                </form>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}