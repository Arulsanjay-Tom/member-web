import { useState, useEffect } from "react";
import { useParams, useNavigate, useSearchParams } from "react-router-dom";
import Button from "../../components/base/Button";
import Card from "../../components/base/Card";
import { doctors } from "../../mocks/doctors";
import icons from "../../assects/images/tom_excel_logo.png";

export default function Payment() {
  const { doctorId } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [paymentMethod, setPaymentMethod] = useState<"now" | "clinic" | null>(
    null
  );
  const [processing, setProcessing] = useState(false);
  const [bookingData, setBookingData] = useState<any>(null);

  const doctor = doctors.find((d) => d.id === Number(doctorId));

  // Get booking data from URL params or sessionStorage
  useEffect(() => {
    const urlData = {
      date: searchParams.get("date"),
      time: searchParams.get("time"),
      patientName: searchParams.get("patientName"),
      phone: searchParams.get("phone"),
      email: searchParams.get("email"),
      appointmentType: searchParams.get("appointmentType"),
      notes: searchParams.get("notes"),
      promoCode: searchParams.get("promoCode"),
    };

    // Check if we have data from URL params
    if (urlData.date && urlData.time && urlData.patientName) {
      setBookingData(urlData);
      // Store in sessionStorage for future reference
      sessionStorage.setItem(
        "bookingData",
        JSON.stringify({
          ...urlData,
          doctorId,
        })
      );
    } else {
      // Try to get from sessionStorage
      const storedData = sessionStorage.getItem("bookingData");
      if (storedData) {
        const parsed = JSON.parse(storedData);
        if (parsed.doctorId === doctorId) {
          setBookingData(parsed);
        }
      }
    }
  }, [searchParams, doctorId]);

  // If no booking data is available, redirect to booking page
  if (!doctor) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Doctor Not Found
          </h2>
          <Button onClick={() => navigate("/")}>Back to Home</Button>
        </div>
      </div>
    );
  }

  if (
    !bookingData ||
    !bookingData.date ||
    !bookingData.time ||
    !bookingData.patientName
  ) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <i className="ri-error-warning-line text-red-600 text-2xl"></i>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Missing Booking Information
          </h2>
          <p className="text-gray-600 mb-6">
            Please complete the booking form first to proceed with payment.
          </p>
          <Button onClick={() => navigate(`/booking/${doctorId}`)}>
            Complete Booking Form
          </Button>
        </div>
      </div>
    );
  }

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const handlePayment = async () => {
    setProcessing(true);

    // Simulate payment processing for both methods
    setTimeout(() => {
      const orderId = "BK-" + Date.now().toString().slice(-6);

      // Clear booking data from sessionStorage after successful payment
      sessionStorage.removeItem("bookingData");

      navigate(
        `/booking-success?${new URLSearchParams({
          orderId,
          doctorId: doctorId!,
          date: bookingData.date,
          time: bookingData.time,
          patientName: bookingData.patientName,
          phone: bookingData.phone || "",
          email: bookingData.email || "",
          appointmentType: bookingData.appointmentType || "clinic",
          location: doctor.location,
          fee: doctor.consultationFee.toString(),
          paymentMethod: paymentMethod || "clinic",
        }).toString()}`
      );
    }, 1500);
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
              <div className="w-20 h-10 bg-primary-600 flex items-center justify-center">
                {/* <i className="ri-hospital-line text-white text-xl"></i> */}
                <img src={icons} alt="Hadi Clinic" className="h-10 w-auto" />
              </div>
              <h1
                className="text-2xl font-bold text-gray-900"
                style={{ fontFamily: '"Pacifico", serif' }}
              >
                {/* MediBook */}
              </h1>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Booking Details */}
          <div className="lg:col-span-1">
            <Card className="sticky top-8">
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Booking Details
                </h3>

                <div className="flex items-center space-x-3 mb-4">
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="w-12 h-12 rounded-full object-cover object-top"
                  />
                  <div>
                    <h4 className="font-medium text-gray-900">{doctor.name}</h4>
                    <p className="text-sm text-primary-600">
                      {doctor.specialty}
                    </p>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center text-sm text-gray-600">
                    <i className="ri-user-line mr-3 w-4 h-4 flex items-center justify-center"></i>
                    <span>{bookingData.patientName}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <i className="ri-calendar-line mr-3 w-4 h-4 flex items-center justify-center"></i>
                    <span>{formatDate(bookingData.date)}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <i className="ri-time-line mr-3 w-4 h-4 flex items-center justify-center"></i>
                    <span>{bookingData.time}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <i className="ri-hospital-line mr-3 w-4 h-4 flex items-center justify-center"></i>
                    <span>{doctor.location}</span>
                  </div>
                  {bookingData.phone && (
                    <div className="flex items-center text-sm text-gray-600">
                      <i className="ri-phone-line mr-3 w-4 h-4 flex items-center justify-center"></i>
                      <span>{bookingData.phone}</span>
                    </div>
                  )}
                  {bookingData.email && (
                    <div className="flex items-center text-sm text-gray-600">
                      <i className="ri-mail-line mr-3 w-4 h-4 flex items-center justify-center"></i>
                      <span>{bookingData.email}</span>
                    </div>
                  )}
                  <div className="flex items-center text-sm text-gray-600">
                    <i className="ri-service-line mr-3 w-4 h-4 flex items-center justify-center"></i>
                    <span>
                      {bookingData.appointmentType === "clinic"
                        ? "Clinic Visit"
                        : "Video Call"}
                    </span>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Consultation Fee</span>
                      <span>{doctor.consultationFee} KWD</span>
                    </div>
                    {bookingData.promoCode && (
                      <div className="flex justify-between text-sm text-green-600">
                        <span>Promo Discount</span>
                        <span>-2 KWD</span>
                      </div>
                    )}
                    <div className="border-t border-gray-200 pt-2">
                      <div className="flex justify-between font-bold text-lg">
                        <span>Total</span>
                        <span>
                          {bookingData.promoCode
                            ? doctor.consultationFee - 2
                            : doctor.consultationFee}{" "}
                          KWD
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Payment Options */}
          <div className="lg:col-span-2">
            <Card>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Choose Payment Method
                </h3>

                <div className="space-y-4 mb-8">
                  {/* Pay Now */}
                  <button
                    onClick={() => setPaymentMethod("now")}
                    className={`w-full p-6 border-2 rounded-xl text-left transition-all cursor-pointer ${
                      paymentMethod === "now"
                        ? "border-primary-500 bg-primary-50 shadow-lg"
                        : "border-gray-200 hover:border-primary-300 hover:shadow-md"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div
                          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                            paymentMethod === "now"
                              ? "border-primary-500 bg-primary-500"
                              : "border-gray-300"
                          }`}
                        >
                          {paymentMethod === "now" && (
                            <i className="ri-check-line text-white text-sm"></i>
                          )}
                        </div>
                        <div>
                          <h4 className="text-lg font-bold text-gray-900">
                            Pay Online Now
                          </h4>
                          <p className="text-gray-600">
                            Secure payment with instant confirmation
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="flex items-center space-x-2">
                          <div className="w-8 h-5 bg-blue-600 rounded text-white text-xs flex items-center justify-center font-bold">
                            VISA
                          </div>
                          <div className="w-8 h-5 bg-red-500 rounded text-white text-xs flex items-center justify-center font-bold">
                            MC
                          </div>
                          <div className="w-8 h-5 bg-gray-800 rounded text-white text-xs flex items-center justify-center font-bold">
                            KNET
                          </div>
                        </div>
                      </div>
                    </div>
                    {paymentMethod === "now" && (
                      <div className="mt-4 pt-4 border-t border-primary-200">
                        <div className="grid grid-cols-2 gap-4 text-sm text-primary-700">
                          <div className="flex items-center">
                            <i className="ri-shield-check-line mr-2 text-green-600"></i>
                            <span>Secure Payment</span>
                          </div>
                          <div className="flex items-center">
                            <i className="ri-time-line mr-2 text-blue-600"></i>
                            <span>Instant Confirmation</span>
                          </div>
                          <div className="flex items-center">
                            <i className="ri-refund-line mr-2 text-purple-600"></i>
                            <span>Easy Refunds</span>
                          </div>
                          <div className="flex items-center">
                            <i className="ri-mail-line mr-2 text-orange-600"></i>
                            <span>Email Receipt</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </button>

                  {/* Pay at Clinic */}
                  <button
                    onClick={() => setPaymentMethod("clinic")}
                    className={`w-full p-6 border-2 rounded-xl text-left transition-all cursor-pointer ${
                      paymentMethod === "clinic"
                        ? "border-green-500 bg-green-50 shadow-lg"
                        : "border-gray-200 hover:border-green-300 hover:shadow-md"
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <div
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                          paymentMethod === "clinic"
                            ? "border-green-500 bg-green-500"
                            : "border-gray-300"
                        }`}
                      >
                        {paymentMethod === "clinic" && (
                          <i className="ri-check-line text-white text-sm"></i>
                        )}
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-gray-900">
                          Pay at Clinic
                        </h4>
                        <p className="text-gray-600">
                          Pay when you arrive for your appointment
                        </p>
                      </div>
                    </div>
                    {paymentMethod === "clinic" && (
                      <div className="mt-4 pt-4 border-t border-green-200">
                        <div className="grid grid-cols-2 gap-4 text-sm text-green-700">
                          <div className="flex items-center">
                            <i className="ri-hand-coin-line mr-2 text-green-600"></i>
                            <span>Cash or Card</span>
                          </div>
                          <div className="flex items-center">
                            <i className="ri-calendar-check-line mr-2 text-blue-600"></i>
                            <span>Booking Reserved</span>
                          </div>
                          <div className="flex items-center">
                            <i className="ri-phone-line mr-2 text-purple-600"></i>
                            <span>SMS Reminder</span>
                          </div>
                          <div className="flex items-center">
                            <i className="ri-close-circle-line mr-2 text-red-600"></i>
                            <span>Free Cancellation</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </button>
                </div>

                {/* Continue Button */}
                {paymentMethod && (
                  <div className="flex justify-end">
                    <Button
                      onClick={handlePayment}
                      disabled={processing}
                      className={`px-8 py-4 text-lg font-semibold text-white ${
                        paymentMethod === "now"
                          ? "bg-[#510f30] hover:bg-[#F9E1D9] hover:text-[#510f30]"
                          : "bg-[#F9E1D9] text-[#510f30] hover:bg-[#510f30] hover:text-white"
                      }`} 
                    >
                      {processing ? (
                        <>
                          <i className="ri-loader-4-line mr-2 animate-spin"></i>
                          Processing...
                        </>
                      ) : paymentMethod === "now" ? (
                        <>
                          <i className="ri-secure-payment-line mr-2"></i>
                          Pay Now -{" "}
                          {bookingData.promoCode
                            ? doctor.consultationFee - 2
                            : doctor.consultationFee}{" "}
                          KWD
                        </>
                      ) : (
                        <>
                          {/* <i className="ri-bookmark-line mr-2"></i> */}
                          Continue
                        </>
                      )}
                    </Button>
                  </div>
                )}

                {/* Payment Selection Prompt */}
                {!paymentMethod && (
                  <div className="text-center py-8">
                    <i className="ri-arrow-up-line text-4xl text-gray-400 mb-2"></i>
                    <p className="text-gray-500 font-medium">
                      Please select a payment method to continue
                    </p>
                  </div>
                )}

                {/* Security Notice */}
                <div className="mt-6 p-4 bg-secondary-50 rounded-lg">
                  <div className="flex items-start space-x-3">
                    <i className="ri-shield-check-line text-green-600 text-xl mt-0.5"></i>
                    <div className="text-sm text-gray-600">
                      <p className="font-medium text-gray-900 mb-1">
                        Your information is secure
                      </p>
                      <p>
                        We use industry-standard encryption to protect your
                        personal and payment information. Your booking details
                        will be sent via SMS and email.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
