import { Outlet, useLocation, useNavigation } from 'react-router'
import { useEffect, useState } from 'react'
import Header from '../PageComponents/Header.jsx'

import Footer from '../PageComponents/Footer.jsx'
import Loader from '../../components/loader.jsx'

const AppLayout = () => {
    const location = useLocation();
    const navigation = useNavigation();
    const [isRouteLoading, setIsRouteLoading] = useState(true);

    useEffect(() => {
        const frame = window.requestAnimationFrame(() => setIsRouteLoading(true));
        const timer = window.setTimeout(() => setIsRouteLoading(false), 220);
        return () => {
            window.cancelAnimationFrame(frame);
            window.clearTimeout(timer);
        };
    }, [location.pathname]);

    if (isRouteLoading || navigation.state === 'loading') return <Loader />;

    return (
        <div>
            <Header />
            <main>
                <Outlet />
            </main>
            <Footer />
        </div>
    )
}

export default AppLayout
