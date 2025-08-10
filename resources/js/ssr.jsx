import ReactDOMServer from 'react-dom/server';
import { createInertiaApp } from '@inertiajs/react';
import createServer from '@inertiajs/react/server';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { route } from '../../vendor/tightenco/ziggy';
import { AppContextProvider } from './Context/app-context';
import { GoogleOAuthProvider } from '@react-oauth/google';
// import ReactGA from 'react-ga4';

const appName = import.meta.env.VITE_APP_NAME || 'Cyclish';

createServer((page) =>
    createInertiaApp({
        page,
        render: ReactDOMServer.renderToString,
        title: (title) => `${title} - ${appName}`,
        resolve: name => {
            const pages = import.meta.glob('./Pages/**/*.jsx', { eager: true })
            return pages[`./Pages/${name}.jsx`]
        },
        setup: ({ App, props }) => {
            // ReactGA.initialize("G-D96FD6WJ44");
            global.route = (name, params, absolute) =>
                route(name, params, absolute, {
                    ...page.props.ziggy,
                    location: new URL(page.props.ziggy.location),
                });

            return (
                <GoogleOAuthProvider clientId="752079479459-i19lvpns2b3ili9kcvr2ltau7ud3ck9h.apps.googleusercontent.com">
                    <AppContextProvider>
                        <App {...props} />
                    </AppContextProvider>
                </GoogleOAuthProvider>
            );
        },
    })
);
