import React from "react";
import {Metadata} from "next";
import {allowedDisplayValues} from "next/dist/compiled/@next/font/dist/constants";

export const metadata: Metadata = {
    title: "AboutLayout metadata",
}

type Props = {
    children: React.ReactNode;
}
const AboutLayout = ({children}: Props) => {
    return (
        <div>
            About Layout
            {
                children
            }
        </div>
    )
}

export default AboutLayout;