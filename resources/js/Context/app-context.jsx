import React, { createContext, useContext, useEffect, useState } from "react";
import secureLocalStorage from "react-secure-storage";
import { googleLogout } from "@react-oauth/google";

export const AppContext = createContext();

export const AppContextProvider = ({ children }) => {
    const getStoredItem = (key, defaultValue = null) => {
        if (typeof window !== "undefined") {
            return secureLocalStorage.getItem(key) || defaultValue;
        }
        return defaultValue;
    };

    const [userData, setUserData] = useState(() => getStoredItem("userData"));
    const [notificationDropdown, setNotificationDropdown] = useState(false);
    const [postDropdown, setPostDropdown] = useState(false);
    const [storyModal, setStoryModal] = useState(false);
    const [postModal, setPostModal] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [googleLogin, setGoogleLogin] = useState(false);
    const [theme, setTheme] = useState("dark");
    const [nextRoute, setNextRoute] = useState(() =>
        getStoredItem("nextRoute")
    );
    const [searchContainer, setSearchContainer] = useState(false);
    const [paymentModal, setPaymentModal] = useState(false);
    const [cart, setCart] = useState(() => getStoredItem("cart", []));
    const [cartLength, setCartLength] = useState(() =>
        getStoredItem("cartLength", 0)
    );
    const [cartEdit, setCartEdit] = useState(false);
    const [lastLogin, setLastLogin] = useState(() =>
        getStoredItem("lastLogin")
    );
    const [activePath, setActivePath] = useState("");
    const [isProductPath, setIsProductPath] = useState(false);
    const [promoAlert, setPromoAlert] = useState(false);
    const [featuredPromo, setFeaturedPromo] = useState(() =>
        getStoredItem("featuredPromo")
    );
    const [locationsModal, setLocationsModal] = useState(true);
    const [selectedLocation, setSelectedLocation] = useState(null);
    const [selectedAgent, setSelectedAgent] = useState(null);
    const [total, setTotal] = useState(0);
    const [quantity, setQuantity] = useState(0);
    const [userFingerprint, setUserFingerprint] = useState(() =>
        getStoredItem("userFingerprint")
    );
    const [filterResults, setFilterResults] = useState([]);
    const [selectedMaterials, setSelectedMaterials] = useState([]);
    const [selectedSort, setSelectedSort] = useState("");
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedColors, setSelectedColors] = useState([]);
    const [selectedTeams, setSelectedTeams] = useState([]);

    useEffect(() => {
        if (lastLogin) {
            const currentTime = new Date();
            const timeDifference = currentTime - lastLogin;
            const hoursDifference = timeDifference / (1000 * 60 * 60);
            if (hoursDifference > 24) {
                setUserData(null);
                secureLocalStorage.setItem("userData", null);

                if (googleLogin) {
                    googleLogout();
                    setGoogleLogin(false);
                }
            }
        }
    }, [lastLogin, googleLogin]);

    return (
        <AppContext.Provider
            value={{
                userData,
                setUserData,
                notificationDropdown,
                setNotificationDropdown,
                postDropdown,
                setPostDropdown,
                storyModal,
                setStoryModal,
                postModal,
                setPostModal,
                menuOpen,
                setMenuOpen,
                googleLogin,
                setGoogleLogin,
                theme,
                setTheme,
                nextRoute,
                setNextRoute,
                searchContainer,
                setSearchContainer,
                paymentModal,
                setPaymentModal,
                cart,
                setCart,
                cartLength,
                setCartLength,
                cartEdit,
                setCartEdit,
                lastLogin,
                setLastLogin,
                activePath,
                setActivePath,
                isProductPath,
                setIsProductPath,
                promoAlert,
                setPromoAlert,
                featuredPromo,
                setFeaturedPromo,
                locationsModal,
                setLocationsModal,
                selectedLocation,
                setSelectedLocation,
                selectedAgent,
                setSelectedAgent,
                total,
                setTotal,
                quantity,
                setQuantity,
                userFingerprint,
                setUserFingerprint,
                filterResults,
                setFilterResults,
                selectedMaterials,
                setSelectedMaterials,
                selectedSort,
                setSelectedSort,
                selectedColors,
                setSelectedColors,
                selectedTeams,
                setSelectedTeams,
                searchTerm,
                setSearchTerm,
            }}
        >
            {children}
        </AppContext.Provider>
    );
};
