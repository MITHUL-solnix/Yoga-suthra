import { createBrowserRouter } from "react-router-dom";
/*import AboutUs from "../../Pages/AboutUs/AboutUs";*/
// REMOVED: import Articles from "../../Pages/Blog/Blog";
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

/*import PrivateRoute from "./PrivateRoute";*/
// REMOVED: import ArticleDetail from "../../Pages/Articles/ArticleDetail";
import Trainer from "../../Pages/Trainer/Trainer";

// ✅ NEW: membership page (file name member.jsx)
import Member from "../../Pages/Member/member";
import Treatments from "../Treatments/Treatments";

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
        loader: () => fetch("/services.json"),
      },
      {
        path: "/classes",
        element: <Class></Class>,
      },
      {
        path: "/booking",
        element: <BookingCalendar></BookingCalendar>,
      },


      // ✅ NEW route for membership
      {
        path: "/membership",
        element: <Member></Member>,
      },
      {
        path: "/treatments",
        element: <Treatments></Treatments>,
      },
    ],
  },
]);

export default myCreateRoute;
