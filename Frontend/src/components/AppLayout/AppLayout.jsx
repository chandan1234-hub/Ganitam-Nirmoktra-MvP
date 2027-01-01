"use client";

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import Header from '../PageComponents/Header.jsx';
import Footer from '../PageComponents/Footer.jsx';
import Loader from '../../components/loader.jsx';

const AppLayout = ({ children }) => {
    const pathname = usePathname();
    const [isRouteLoading, setIsRouteLoading] = useState(true);

    useEffect(() => {
        const frame = window.requestAnimationFrame(() => setIsRouteLoading(true));
        const timer = window.setTimeout(() => setIsRouteLoading(false), 220);
        return () => {
            window.cancelAnimationFrame(frame);
            window.clearTimeout(timer);
        };
    }, [pathname]);

    if (isRouteLoading) return <Loader />;

    return (
        <div>
            <Header />
            <main>{children}</main>
            <Footer />
        </div>
    );
};

export default AppLayout;
