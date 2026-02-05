import React, { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function ScrollToTop() {
    const { pathName, search } = useLocation();
    useEffect(() => {
        window.scrollTo({
            top: 0, left: 0, behavior: "smooth"
        });
        document.documentElement.scrollTo(0, 0);
        document.body.scrollTo(0, 0)
    }, [pathName, search])
    return null
}
