
import { RouteObject } from 'react-router-dom';
import Home from '../pages/home/page';
import Doctors from '../pages/doctors/page';
import DoctorDetail from '../pages/doctor-detail/page';
import Booking from '../pages/booking/page';
import Payment from '../pages/payment/page';
import BookingSuccess from '../pages/booking-success/page';
import NotFound from '../pages/NotFound';

const routes: RouteObject[] = [
  {
    path: '/',
    element: <Home />,
  },
  {
    path: '/doctors/:specialtyId',
    element: <Doctors />,
  },
  {
    path: '/doctor/:doctorId',
    element: <DoctorDetail />,
  },
  {
    path: '/booking/:doctorId',
    element: <Booking />,
  },
  {
    path: '/payment/:doctorId',
    element: <Payment />,
  },
  {
    path: '/booking-success',
    element: <BookingSuccess />,
  },
  {
    path: '*',
    element: <NotFound />,
  },
];

export default routes;
