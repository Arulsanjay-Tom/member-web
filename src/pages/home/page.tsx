import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import SearchBar from "../../components/base/SearchBar";
import Card from "../../components/base/Card";
import { specialties } from "../../mocks/specialties";
import icons from "../../assects/images/tom_excel_logo.png";
import { useMotionValue, useTransform, animate, motion } from "framer-motion";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const filteredSpecialties = specialties.filter(
    (specialty) =>
      specialty.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      specialty.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };
  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
    hover: {
      scale: 1.05,
      boxShadow: "0px 10px 25px rgba(0,0,0,0.15)",
    },
  };
  const handleSpecialtyClick = (specialtyId: number) => {
    navigate(`/doctors/${specialtyId}`);
  };
  interface CounterProps {
    from?: number;
    to: number;
    duration?: number;
  }
  const stats = [
    {
      icon: "ri-user-heart-line",
      to: 200,
      duration: 2,
      label: "Expert Doctors",
    },
    {
      icon: "ri-hospital-line",
      to: 50,
      duration: 2,
      label: "Medical Centers",
    },
    {
      icon: "ri-calendar-check-line",
      to: 10000,
      duration: 3,
      label: "Appointments Booked",
    },
  ];

  const Counter: React.FC<CounterProps> = ({ from = 0, to, duration = 2 }) => {
    const count = useMotionValue(from);
    const rounded = useTransform(count, (latest) => Math.floor(latest));

    useEffect(() => {
      const controls = animate(count, to, {
        duration,
        ease: "easeOut",
      });
      return controls.stop;
    }, [count, to, duration]);

    return <motion.span>{rounded}</motion.span>;
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary-50 to-white">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-20 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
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
            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-600 hover:text-primary-600 cursor-pointer">
                <i className="ri-notification-line text-xl"></i>
              </button>
              <button className="p-2 text-gray-600 hover:text-primary-600 cursor-pointer">
                <i className="ri-user-line text-xl"></i>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-[900] text-[#510f30] mb-4">
            Find Your Perfect Doctor
          </h2>
          <p className="text-xl text-[#510f30] mb-8">
            Book appointments with top specialists in Kuwait
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <SearchBar
              placeholder="Search for specialists, doctors, or treatments..."
              onSearch={handleSearch}
              className="w-full"
            />
          </div>
        </div>

        {/* Quick Stats */}
        {/* <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="text-center p-6 bg-white rounded-xl shadow-md">
            <div className="w-12 h-12 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-user-heart-line text-primary-600 text-2xl"></i>
            </div>
            <h3 className="text-2xl font-bold text-gray-900">200+</h3>
            <p className="text-gray-600">Expert Doctors</p>
          </div>
          <div className="text-center p-6 bg-white rounded-xl shadow-md">
            <div className="w-12 h-12 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-hospital-line text-primary-600 text-2xl"></i>
            </div>
            <h3 className="text-2xl font-bold text-gray-900">50+</h3>
            <p className="text-gray-600">Medical Centers</p>
          </div>
          <div className="text-center p-6 bg-white rounded-xl shadow-md">
            <div className="w-12 h-12 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-calendar-check-line text-primary-600 text-2xl"></i>
            </div>
            <h3 className="text-2xl font-bold text-gray-900">10k+</h3>
            <p className="text-gray-600">Appointments Booked</p>
          </div>
        </div> */}

        {/* <section className="py-12 bg-gray-50"> */}
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {/* Doctors */}
          <motion.div
            // variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            whileHover="hover"
            viewport={{ once: true }}
            className="text-center p-6 bg-white rounded-2xl shadow-md cursor-pointer"
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-12 h-12 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4"
            >
              <i className="ri-user-heart-line text-primary-600 text-2xl"></i>
            </motion.div>
            <h3 className="text-2xl font-bold text-gray-900">
              <Counter from={0} to={200} duration={2} />+
            </h3>
            <p className="text-gray-600">Expert Doctors</p>
          </motion.div>

          {/* Medical Centers */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            whileHover="hover"
            viewport={{ once: true }}
            className="text-center p-6 bg-white rounded-2xl shadow-md cursor-pointer"
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2, delay: 0.3 }}
              className="w-12 h-12 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4"
            >
              <i className="ri-hospital-line text-primary-600 text-2xl"></i>
            </motion.div>
            <h3 className="text-2xl font-bold text-gray-900">
              <Counter from={0} to={50} duration={2} />+
            </h3>
            <p className="text-gray-600">Medical Centers</p>
          </motion.div>

          {/* Appointments */}
          <motion.div
            // variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            whileHover="hover"
            viewport={{ once: true }}
            className="text-center p-6 bg-white rounded-2xl shadow-md cursor-pointer"
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2, delay: 0.6 }}
              className="w-12 h-12 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4"
            >
              <i className="ri-calendar-check-line text-primary-600 text-2xl"></i>
            </motion.div>
            <h3 className="text-2xl font-bold text-gray-900">
              <Counter from={0} to={10000} duration={3} />+
            </h3>
            <p className="text-gray-600">Appointments Booked</p>
          </motion.div>
        </div>
        {/* </section> */}

        {/* Specialties Section */}
        <div className="mb-8">
          <h3 className="text-2xl font-[900] text-[#510f30] mb-6">
            Choose Your Specialty
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSpecialties.map((specialty) => (
              <Card
                key={specialty.id}
                hover3d={true}
                onClick={() => handleSpecialtyClick(specialty.id)}
                className="overflow-hidden"
              >
                <div className="relative">
                  <img
                    src={specialty.image}
                    alt={specialty.name}
                    className="w-full h-48 object-cover object-top"
                  />
                  <div className="absolute top-4 right-4 bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {specialty.doctorCount} doctors
                  </div>
                </div>
                <div className="p-6">
                  <h4 className="text-xl font-bold text-gray-900 mb-2">
                    {specialty.name}
                  </h4>
                  <p className="text-gray-600 mb-4">{specialty.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-primary-600 font-medium">
                      View Doctors
                    </span>
                    <i className="ri-arrow-right-line text-primary-600"></i>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        {/* <div className="bg-primary-600 rounded-2xl p-8 text-center text-white mt-12">
          <h3 className="text-2xl font-bold mb-4">
            Need Help Finding the Right Doctor?
          </h3>
          <p className="text-secondary-100 mb-6">
            Our medical consultants are here to help you choose the best specialist for your needs
          </p>
          <button className="bg-white text-primary-600 px-6 py-3 rounded-lg font-medium hover:bg-secondary-50 transition-colors whitespace-nowrap cursor-pointer">
            <i className="ri-phone-line mr-2"></i>
            Contact Support
          </button>
        </div> */}
      </div>
    </div>
  );
}
