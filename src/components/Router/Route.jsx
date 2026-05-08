import { createBrowserRouter } from "react-router-dom";
/*import AboutUs from "../../Pages/AboutUs/AboutUs";*/
import Articles from "../../Pages/Articles/Articles";
import ContactUs from "../../Pages/ContactUs/ContactUs";
/*import Faq from "../../Pages/FAQ/Faq";*/
import ContactPage from "../../Pages/ContactPage/ContactPage";


import Home from "../../Pages/Home";
import Shop from "../../Pages/Shop/Shop";
import Yogasuthra from "../../Pages/Yogasuthra/Yogasuthra";
import Login from "../Login/Login";
import Register from "../Login/Register/Register";
import Root from "../Root/Root";
import ServiceDetail from "../ServiceDetail/ServiceDetail";
import Services from "../Services/Services";
import Class from "../../Pages/Classes/Class";
import BookingCalendar from "../../Pages/BookingCalendar/BookingCalendar";

import PrivateRoute from "./PrivateRoute";
import ArticleDetail from "../../Pages/Articles/ArticleDetail";
import Trainer from "../../Pages/Trainer/Trainer";
import TrainerDetails from "../../Pages/Trainer/TrainerDetails";
import ChatbotPage from "../../Pages/ChatbotPage/ChatbotPage";

// ✅ NEW: membership page (file name member.jsx)
import Member from "../../Pages/Member/member";
import Profile from "../../Pages/Profile/Profile";
import Treatments from "../Treatments/Treatments";
import TreatmentDetail from "../Treatments/TreatmentDetail";
import AdminDashboard from "../../Pages/Admin/AdminDashboard";
import AdminRoute from "./AdminRoute";
import Checkout from "../../Pages/Checkout/Checkout";
import JobApplication from "../../Pages/Jobs/JobApplication";

const myCreateRoute = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    children: [
      {
        path: "/",
        element: <Home></Home>,
      },
      {
        path: "/shop",
        element: <Shop></Shop>,
      },
      {
        path: "/contact",
        element: <ContactPage></ContactPage>,
      },

      // ADDED: Trainer
      {
        path: "/trainer",
        element: <Trainer></Trainer>,
      },
      {
        path: "/trainer/:id",
        element: <TrainerDetails></TrainerDetails>,
      },
      /*{
        path:'/aboutus',
        element:<AboutUs></AboutUs>,
      },*/
      {
        path: "/yogasuthra",
        element: <Yogasuthra></Yogasuthra>,
      },
      {
        path: "/contactus",
        element: <ContactUs></ContactUs>,
      },
      /*{
        path:'/faq',
        element:<Faq></Faq>,
      },*/
      {
        path: "/login",
        element: <Login></Login>,
      },
      {
        path: "/register",
        element: <Register></Register>,
      },
      {
        path: "/services",
        element: <Services></Services>,
        loader: () => fetch("/services.json"),
      },
      {
        path: "/serviceDetail/:id",
        element: <ServiceDetail></ServiceDetail>,
      },
      {
        path: "/classes",
        element: <Class></Class>,
      },
      {
        path: "/booking",
        element: <BookingCalendar></BookingCalendar>,
      },
      {
        path: "/articles",
        element: <Articles></Articles>,
      },
      {
        path: "/articles/:slug",
        element: <ArticleDetail></ArticleDetail>,
      },


      // ✅ NEW route for membership
      {
        path: "/membership",
        element: <Member></Member>,
      },
      {
        path: "/profile",
        element: (
          <PrivateRoute>
            <Profile></Profile>
          </PrivateRoute>
        ),
      },
      {
        path: "/admin",
        element: <AdminRoute><AdminDashboard></AdminDashboard></AdminRoute>,
      },
      {
        path: "/treatments",
        element: <Treatments></Treatments>,
      },
      {
        path: "/treatmentDetail/:id",
        element: <TreatmentDetail></TreatmentDetail>,
      },
      {
        path: "/checkout",
        element: <Checkout></Checkout>,
      },
      {
        path: "/jobs",
        element: <JobApplication></JobApplication>,
      },
      {
        path: "/chat",
        element: <ChatbotPage></ChatbotPage>,
      },
    ],
  },
]);

export default myCreateRoute;
