"use client";

import { useState, useEffect } from "react";

export default function useLocalUser() {
    const [user, setUser] = useState(null);

    useEffect(() => {
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
            try {
                setUser(JSON.parse(storedUser));
            } catch (e) {
                console.error("Failed to parse user", e);
            }
        }
    }, []);

    const logout = () => {
        localStorage.removeItem("user");
        window.location.href = "login";
    };

    return { user, logout };
}
