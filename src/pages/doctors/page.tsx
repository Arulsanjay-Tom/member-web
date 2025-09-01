import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import SearchBar from '../../components/base/SearchBar';
import Card from '../../components/base/Card';
import Button from '../../components/base/Button';
import { doctors } from '../../mocks/doctors';
import { specialties } from '../../mocks/specialties';
import icons from "../../assects/images/tom_excel_logo.png";

export default function Doctors() {
  const { specialtyId } = useParams();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [doctorsList, setDoctorsList] = useState(doctors);

  const specialty = specialties.find(s => s.id === Number(specialtyId));
  
  const filteredDoctors = doctorsList.filter(doctor => {
    const matchesSpecialty = doctor.specialtyId === Number(specialtyId);
    const matchesSearch = doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         doctor.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSpecialty && matchesSearch;
  });

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleLike = (doctorId: number) => {
    setDoctorsList(prev => prev.map(doctor => 
      doctor.id === doctorId 
        ? { 
            ...doctor, 
            isLiked: !doctor.isLiked,
            likes: doctor.isLiked ? doctor.likes - 1 : doctor.likes + 1
          }
        : doctor
    ));
  };

  const handleViewDoctor = (doctorId: number) => {
    navigate(`/doctor/${doctorId}`);
  };

  if (!specialty) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Specialty Not Found</h2>
          <Button onClick={() => navigate('/')}>Back to Home</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-secondary-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <button 
                onClick={() => navigate('/')}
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

      {/* Specialty Header */}
      <div className="bg-primary-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">{specialty.name} Specialists</h2>
            <p className="text-secondary-100 text-lg mb-8">{specialty.description}</p>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <SearchBar
                placeholder="Search doctors by name or location..."
                onSearch={handleSearch}
                className="w-full"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Doctors List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-2xl font-bold text-gray-900">
            Available Doctors ({filteredDoctors.length})
          </h3>
          <div className="flex items-center space-x-4">
            <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-secondary-50 cursor-pointer">
              <i className="ri-filter-line"></i>
              <span>Filter</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-secondary-50 cursor-pointer">
              <i className="ri-sort-asc"></i>
              <span>Sort by Rating</span>
            </button>
          </div>
        </div>

        {filteredDoctors.length === 0 ? (
          <div className="text-center py-12">
            <i className="ri-user-search-line text-6xl text-gray-400 mb-4"></i>
            <h3 className="text-xl font-medium text-gray-900 mb-2">No doctors found</h3>
            <p className="text-gray-600">Try adjusting your search criteria</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredDoctors.map((doctor) => (
              <Card key={doctor.id} className="overflow-hidden">
                <div className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <img
                        src={doctor.image}
                        alt={doctor.name}
                        className="w-20 h-20 rounded-full object-cover object-top"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-xl font-bold text-gray-900">{doctor.name}</h4>
                        <button
                          onClick={() => handleLike(doctor.id)}
                          className={`p-2 rounded-full transition-colors cursor-pointer ${
                            doctor.isLiked 
                              ? 'text-red-600 bg-red-50' 
                              : 'text-gray-400 hover:text-red-600 hover:bg-red-50'
                          }`}
                        >
                          <i className={`${doctor.isLiked ? 'ri-heart-fill' : 'ri-heart-line'} text-xl`}></i>
                        </button>
                      </div>
                      
                      <div className="flex items-center space-x-4 mb-3">
                        <div className="flex items-center">
                          <i className="ri-star-fill text-yellow-400 text-sm mr-1"></i>
                          <span className="text-sm font-medium text-gray-900">{doctor.rating}</span>
                          <span className="text-sm text-gray-500 ml-1">({doctor.reviews} reviews)</span>
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                          <i className="ri-heart-line mr-1"></i>
                          <span>{doctor.likes} likes</span>
                        </div>
                      </div>

                      <div className="space-y-2 mb-4">
                        <div className="flex items-center text-sm text-gray-600">
                          <i className="ri-hospital-line mr-2 w-4 h-4 flex items-center justify-center"></i>
                          <span>{doctor.location}</span>
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                          <i className="ri-map-pin-line mr-2 w-4 h-4 flex items-center justify-center"></i>
                          <span>{doctor.address}</span>
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                          <i className="ri-time-line mr-2 w-4 h-4 flex items-center justify-center"></i>
                          <span>{doctor.experience} experience</span>
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                          <i className="ri-money-dollar-circle-line mr-2 w-4 h-4 flex items-center justify-center"></i>
                          <span>{doctor.consultationFee} KWD consultation fee</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                          <span className="text-sm text-green-600 font-medium">Available Today</span>
                        </div>
                        <Button 
                          onClick={() => handleViewDoctor(doctor.id)}
                          size="sm"
                          className="bg-primary-600 hover:bg-primary-700 text-white"
                        >
                          View Availability
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}