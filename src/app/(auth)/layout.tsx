'use client';

import {Suspense} from "react";

const PortalLayout= ({ children }: {
    children: React.ReactNode;
}) => {

    return (
        <Suspense>
            <div>
                {children}
            </div>
        </Suspense>
    )
}

export default PortalLayout;