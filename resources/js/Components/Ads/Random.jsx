import React, { useEffect } from 'react';

const Random = () => {
    useEffect(() => {
        // Load the Google script asynchronously if not already present
        const scriptId = 'google-adsense-script';
        if (!document.getElementById(scriptId)) {
            const script = document.createElement('script');
            script.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8844802609039472';
            script.async = true;
            script.crossOrigin = 'anonymous';
            script.id = scriptId;
            document.head.appendChild(script);
        }

        // Initialize the ad after the component is mounted
        try {
            (window.adsbygoogle = window.adsbygoogle || []).push({});
        } catch (e) {
            console.error('AdSense error:', e);
        }
    }, []);

    return (
        <ins
            className="adsbygoogle"
            style={{ display: 'block' }}
            data-ad-client="ca-pub-8844802609039472"
            data-ad-slot="4325152224"
            data-ad-format="auto"
            data-full-width-responsive="true">
        </ins>
    );
};

export default Random;