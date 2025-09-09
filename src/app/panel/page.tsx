'use client';

import {useEffect} from "react";
import {useRouter} from "next/navigation";

const PanelPage = () => {

    const router = useRouter();

    useEffect(() => {
        router.push('/panel/home')
    }, [router])

    return (<></>)
}

export default PanelPage;