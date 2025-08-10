import { useContext, useEffect } from "react";
import { usePage } from "@inertiajs/react";
import Header from "@/Components/header";
import Whatsapp from "@/Components/whatsapp";
import Footer from "@/Components/footer";


export default function AppLayout({ children }) {

    const excludedPages = ["/signup", "/login", "/admin", "/forgot-password"];
    const nonWhatsApp = ["/delivery-location"];

    const { url } = usePage()

    const shouldUseLayout = !excludedPages.some((route) =>
        url.startsWith(route)
    );

    const showWhatsAppIcon = !nonWhatsApp.some((route) =>
        url.startsWith(route)
    );

    return (
        <>
            {shouldUseLayout && (
                <>
                    <Header />
                    {/* {promoAlert && featuredPromo && <PromoAlert data={featuredPromo} />} */}
                    <main className="min-h-screen">{children}</main>

                    {
                        showWhatsAppIcon && (
                            <Whatsapp />

                        )
                    }

                    <Footer />
                </>
            )}

            {!shouldUseLayout && children}
        </>
    );
}
