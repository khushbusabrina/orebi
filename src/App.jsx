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
import Myaccountlayouts from "./Components/layout/Myaccountlayouts";
import CartIndex from "./Pages/cart/CartIndex";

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
    <Route path="/cart" element={<CartIndex/>} />
    <Route path="*" element={<CustomError/>} />
    <Route   element={<Myaccountlayouts/>}>
        <Route path="/dashboard" element={"eita dashboard"} />
        <Route path="/others" element={"eita others"} />
        <Route path="/downloads" element={"eita downloads"} />
        <Route path="/address" element={"eita address"} />
        <Route path="/accountdetails" element={"ata account details"} />
    </Route>



  </Route>
);

const Router= createBrowserRouter(routes);

function App() {

  return (
     <RouterProvider router={Router} />
  )
}

export default App
