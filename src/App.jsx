import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider} from "react-router";
import Homeindex from "./Pages/Home/Homeindex";
import Shopindex from "./Pages/shop/Shopindex";
import Contactsindex from "./Pages/contacts/Contactsindex";
import Journalindex from "./Pages/journal/Journalindex";
import Aboutindex from "./Pages/about/Aboutindex";
import Rootlayouts from "./Components/layout/Rootlayouts";
import CustomError from "./Components/common/CustomError";
import LoginIndex from "./Pages/Login/LoginIndex";
import SignUpIndex from "./Pages/SignUp/SignUpIndex";
import Checkoutindex from "./Pages/Checkout/Checkoutindex";

const routes = createRoutesFromElements(
  <Route element ={<Rootlayouts/>}>
    <Route index element={<Homeindex/>} />
    <Route path="/about" element={<Aboutindex/>} />
    <Route path="/shop" element={<Shopindex/>} />
    <Route path="/contacts" element={<Contactsindex/>} />
    <Route path="/journal" element={<Journalindex/>} />
    <Route path="/login" element={<LoginIndex/>} />
    <Route path="/signup" element={<SignUpIndex/>} />
    <Route path="/checkout" element={<Checkoutindex/>} />
    <Route path="*" element={<CustomError/>} />


  </Route>
);

const Router= createBrowserRouter(routes);

function App() {

  return (
     <RouterProvider router={Router} />
  )
}

export default App
