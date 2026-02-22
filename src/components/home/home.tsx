import { useEffect } from "react";
import Header from "./header/header";
import Main from "./main/main";

export default function Home() {

    useEffect(() => {
        document.title = 'Open Positions';
    }, []);

    return (
        <>
            <Header />
            <Main />
        </>
    )
}