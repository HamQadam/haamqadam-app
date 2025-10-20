'use client';

import {useAppContext} from "@/context/AppContext";

const PortalLayout= ({ children }: {
    children: React.ReactNode;
}) => {

    const {state} = useAppContext();

    return (<div className={`min-h-screen ${state.showBgBalls? 'bg-transparent' : ''} bg-background`}>
        {children}
    </div>)
}

export default PortalLayout;