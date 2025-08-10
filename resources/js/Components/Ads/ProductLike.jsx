import React, { useEffect } from 'react';

const ProductLike = () => {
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
            data-ad-format="fluid"
            data-ad-layout-key="+22+s2-10-1k+6v"
            data-ad-client="ca-pub-8844802609039472"
            data-ad-slot="8021558929"
        ></ins>
    );
};

export default ProductLike;
