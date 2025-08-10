import "./bootstrap";
import "../css/app.css";
import "../css/ck-content-styles.css";

import { createRoot, hydrateRoot } from "react-dom/client";
import { createInertiaApp } from "@inertiajs/react";
import { resolvePageComponent } from "laravel-vite-plugin/inertia-helpers";
import { AppContextProvider } from "./Context/app-context";
import { GoogleOAuthProvider } from "@react-oauth/google";
import ReactGA from "react-ga4";

const appName = import.meta.env.VITE_APP_NAME || "Cyclish";

createInertiaApp({
    title: (title) => `${title} - ${appName}`,
    resolve: (name) =>
        resolvePageComponent(
            `./Pages/${name}.jsx`,
            import.meta.glob("./Pages/**/*.jsx")
        ),
    setup({ el, App, props }) {
        ReactGA.initialize("G-D96FD6WJ44");
        const app = (
            <GoogleOAuthProvider clientId="752079479459-i19lvpns2b3ili9kcvr2ltau7ud3ck9h.apps.googleusercontent.com">
                <AppContextProvider>
                    <App {...props} />
                </AppContextProvider>
            </GoogleOAuthProvider>
        );

        if (import.meta.env.DEV) {
            createRoot(el).render(app);
            return;
        }

        hydrateRoot(el, app);
    },
    progress: {
        color: "#3D5A98",
        delay: 0,
        includeCSS: true,
        showSpinner: false,
    },
});
