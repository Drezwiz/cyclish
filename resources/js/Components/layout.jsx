import Footer from "./footer";
import Header from "./header";
import Whatsapp from "./whatsapp";
import { useContext, useEffect } from "react";
import { AppContext } from "@/Context/app-context";
import PromoAlert from "./promo-alert";
import toast, { Toaster } from "react-hot-toast";


export default function Layout({ children }) {
  const { promoAlert, setPromoAlert, featuredPromo, setFeaturedPromo } =
    useContext(AppContext);
  const router = useRouter();
  const excludedPages = ["/signup", "/login", "/admin", "/forgot-password"];

  const shouldUseLayout = !excludedPages.some((route) =>
    router.pathname.startsWith(route)
  );

  useEffect(() => {
    // const timeout = setTimeout(() => {
    //   getFeaturedPromoCode();
    // }, 30000);
    // return () => clearTimeout(timeout);
  }, []);

  // async function getFeaturedPromoCode() {
  //   try {
  //     const response = await axios.get(
  //       `/api/promo-code/get-featured`
  //     );
  //     if (response.data.status == "Success") {
  //       setFeaturedPromo(response.data.data);
  //       secureLocalStorage.setItem("featuredPromo", response.data.data);
  //       if (response.data.data) {
  //         setPromoAlert(true);
  //       }
  //     } else {
  //       // toast.error(response.data.message);
  //     }
  //   } catch (error) {
  //     // toast.error("An error occured while getting featured promo code");
  //   }
  // }
  return (
    <>
      {shouldUseLayout && (
        <>
          <Header />
          <Toaster />
          {promoAlert && featuredPromo && <PromoAlert data={featuredPromo} />}
          <main className="min-h-screen">{children}</main>

          <Whatsapp />

          <Footer />
        </>
      )}

      {!shouldUseLayout && children}
    </>
  );
}
