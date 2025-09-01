import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Button from '../../components/base/Button';
import Card from '../../components/base/Card';
import { doctors } from '../../mocks/doctors';

export default function BookingSuccess() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [showReceipt, setShowReceipt] = useState(false);

  const orderId = searchParams.get('orderId');
  const doctorId = searchParams.get('doctorId');
  const selectedDate = searchParams.get('date');
  const selectedTime = searchParams.get('time');
  const patientName = searchParams.get('patientName');
  const phone = searchParams.get('phone');
  const email = searchParams.get('email');
  const appointmentType = searchParams.get('appointmentType');
  const location = searchParams.get('location');
  const fee = searchParams.get('fee');
  const paymentMethod = searchParams.get('paymentMethod');

  const doctor = doctors.find(d => d.id === Number(doctorId));

  useEffect(() => {
    // Confetti effect simulation
    const timer = setTimeout(() => {
      // Could add confetti library here
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  if (!orderId || !doctor) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Booking Not Found</h2>
          <Button onClick={() => navigate('/')}>Back to Home</Button>
        </div>
      </div>
    );
  }

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr!);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);
    
    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return 'Tomorrow';
    } else {
      return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric',
        year: 'numeric'
      });
    }
  };

  const formatDisplayDate = (dateStr: string) => {
    const date = new Date(dateStr!);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatFullDate = (dateStr: string) => {
    const date = new Date(dateStr!);
    return date.toLocaleDateString('en-US', { 
      month: 'long', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getCurrentDateTime = () => {
    const now = new Date();
    return now.toLocaleDateString('en-US', { 
      month: 'long', 
      day: 'numeric',
      year: 'numeric'
    }) + ' • ' + now.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  const PaymentReceiptModal = () => (
    <div className={`fixed inset-0 z-50 transition-all duration-300 ${showReceipt ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={() => setShowReceipt(false)}
      />
      
      {/* Modal */}
      <div className="flex items-center justify-center min-h-screen p-4">
        <div className={`bg-white rounded-3xl shadow-2xl w-full max-w-md transform transition-all duration-500 ${
          showReceipt ? 'scale-100 translate-y-0' : 'scale-95 translate-y-8'
        }`}>
          {/* Header */}
          <div className="rounded-t-3xl p-6 text-center" style={{ backgroundColor: '#510f30' }}>
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: 'rgba(249, 225, 217, 0.2)' }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#F9E1D9' }}>
                <span className="font-bold text-lg" style={{ color: '#510f30' }}>MP</span>
              </div>
            </div>
            <h3 className="text-white text-xl font-bold mb-2">Hello {patientName},</h3>
            <p className="text-white/90">Here's your payment receipt</p>
            <p className="text-white/70 text-sm mt-2">{getCurrentDateTime()}</p>
          </div>

          {/* Receipt Content */}
          <div className="p-6 space-y-6">
            {/* Payment Details */}
            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-gray-500 text-sm mb-1">Paid by</p>
                <p className="font-bold text-gray-900">{patientName}</p>
              </div>
              <div>
                <p className="text-gray-500 text-sm mb-1">Total amount</p>
                <p className="font-bold text-lg" style={{ color: '#510f30' }}>{fee} (KWD)</p>
              </div>
              <div>
                <p className="text-gray-500 text-sm mb-1">Paid to</p>
                <p className="font-bold text-gray-900">{doctor.name.split(' ')[0].toLowerCase()}</p>
              </div>
              <div>
                <p className="text-gray-500 text-sm mb-1">Payment used</p>
                <p className="font-bold text-gray-900">
                  {paymentMethod === 'now' ? 'Card ****1234' : 'Pay at Clinic'}
                </p>
              </div>
            </div>

            {/* Service Details */}
            <div className="border-t border-gray-200 pt-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-gray-500 text-sm mb-1">Doctor</p>
                  <p className="font-bold text-gray-900">{doctor.name}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm mb-1">Service</p>
                  <p className="font-bold text-gray-900">General</p>
                  <p className="font-bold text-gray-900">Consultation</p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm mb-1">Date & Time</p>
                  <p className="font-bold text-gray-900">{formatDisplayDate(selectedDate!)} at {selectedTime}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm mb-1">Booking ID</p>
                  <p className="font-bold text-gray-900 font-mono text-sm">{orderId}</p>
                </div>
              </div>
            </div>

            {/* Support */}
            <div className="text-center pt-4 border-t border-gray-200">
              <p className="text-gray-500 text-sm mb-2">Need help? 
                <button className="hover:underline ml-1 font-medium cursor-pointer" style={{ color: '#510f30' }}>
                  Contact support
                </button>
              </p>
            </div>

            {/* Close Button */}
            <button
              onClick={() => setShowReceipt(false)}
              className="w-full text-white py-4 rounded-2xl font-bold transition-all duration-300 transform hover:scale-105 cursor-pointer"
              style={{ backgroundColor: '#510f30' }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#3a0b22'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#510f30'}
            >
              Close Receipt
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full">
          {/* Success Card */}
          <Card className="mb-6 overflow-hidden">
            <div className="p-8 text-center">
              {/* Success Icon */}
              <div className="relative mb-6">
                <div className="w-24 h-24 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-full flex items-center justify-center mx-auto">
                  <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center">
                    <i className="ri-check-line text-white text-2xl"></i>
                  </div>
                </div>
                {/* Decorative circles */}
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-secondary-200 rounded-full opacity-60"></div>
                <div className="absolute -bottom-1 -left-1 w-4 h-4 bg-primary-200 rounded-full opacity-40"></div>
                <div className="absolute top-8 -left-4 w-3 h-3 bg-secondary-300 rounded-full opacity-50"></div>
              </div>

              {/* Success Message */}
              <h2 className="text-2xl font-bold text-primary-900 mb-2">
                Booking Confirmed!
              </h2>
              <p className="text-gray-600 mb-6">
                Your appointment has been successfully scheduled
              </p>

              {/* Doctor Info */}
              <div className="bg-secondary-50 rounded-2xl p-4 mb-6">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-12 h-12 bg-primary-600 rounded-full flex items-center justify-center">
                    <i className="ri-user-line text-white text-lg"></i>
                  </div>
                  <div className="text-left">
                    <h3 className="font-bold text-primary-900">{doctor.name}</h3>
                    <p className="text-primary-700 text-sm">{doctor.specialty}</p>
                    <div className="flex items-center mt-1">
                      {[...Array(5)].map((_, i) => (
                        <i key={i} className="ri-star-fill text-yellow-400 text-sm"></i>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Appointment Details */}
              <div className="space-y-4 mb-6">
                {/* Date and Time */}
                <div className="flex space-x-3">
                  <div className="flex-1 bg-blue-50 rounded-xl p-3">
                    <div className="flex items-center justify-center mb-2">
                      <i className="ri-calendar-line text-blue-600 text-xl"></i>
                    </div>
                    <div className="text-center">
                      <div className="font-bold text-blue-900">{formatDate(selectedDate!)}</div>
                      <div className="text-blue-700 text-sm">{formatDisplayDate(selectedDate!)}</div>
                    </div>
                  </div>
                  <div className="flex-1 bg-green-50 rounded-xl p-3">
                    <div className="flex items-center justify-center mb-2">
                      <i className="ri-time-line text-green-600 text-xl"></i>
                    </div>
                    <div className="text-center">
                      <div className="font-bold text-green-900">{selectedTime}</div>
                      <div className="text-green-700 text-sm">30 minutes</div>
                    </div>
                  </div>
                </div>

                {/* Service Type */}
                <div className="bg-secondary-50 rounded-xl p-4">
                  <div className="text-center">
                    <div className="font-bold text-primary-900 mb-1">
                      {appointmentType === 'clinic' ? 'General Consultation' : 'Video Consultation'}
                    </div>
                    <div className="text-primary-700 text-sm">
                      {appointmentType === 'clinic' ? 'Complete health checkup and consultation' : 'Online video consultation'}
                    </div>
                    <div className="font-bold text-primary-900 text-lg mt-2">
                      {fee} <span className="text-sm">(KWD)</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Confirmation Number */}
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-4 mb-6">
                <div className="text-center">
                  <div className="text-gray-600 text-sm mb-1">Confirmation Number</div>
                  <div className="font-bold text-primary-900 text-xl font-mono">{orderId}</div>
                </div>
              </div>
            </div>
          </Card>

          {/* Action Buttons */}
          <div className="space-y-3">
            <button 
              onClick={() => setShowReceipt(true)}
              className="w-full bg-primary-600 hover:bg-primary-700 text-white py-4 rounded-xl font-medium transition-all duration-300 transform hover:scale-105 cursor-pointer flex items-center justify-center group"
            >
              <i className="ri-file-text-line mr-2 group-hover:animate-pulse"></i>
              View Payment Receipt
            </button>
            
            <button 
              onClick={() => navigate('/')}
              className="w-full bg-white hover:bg-gray-50 text-gray-700 py-4 rounded-xl font-medium border border-gray-200 transition-all duration-300 transform hover:scale-105 cursor-pointer flex items-center justify-center group"
            >
              <i className="ri-home-line mr-2 group-hover:animate-bounce"></i>
              Back to Home
            </button>
          </div>

          {/* Support Note */}
          <div className="text-center mt-6">
            <p className="text-gray-500 text-sm">
              Need help? Contact our support team
            </p>
            <div className="flex justify-center space-x-4 mt-2">
              <button className="text-primary-600 hover:text-primary-700 transition-colors duration-200 hover:scale-110 transform cursor-pointer">
                <i className="ri-phone-line mr-1"></i>
                Call
              </button>
              <button className="text-primary-600 hover:text-primary-700 transition-colors duration-200 hover:scale-110 transform cursor-pointer">
                <i className="ri-chat-1-line mr-1"></i>
                Chat
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Receipt Modal */}
      <PaymentReceiptModal />
    </>
  );
}
