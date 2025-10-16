import React from "react";
import {Metadata} from "next";
import {allowedDisplayValues} from "next/dist/compiled/@next/font/dist/constants";

export const metadata: Metadata = {
    title: "ContactsLayout metadata",
}

type Props = {
    children: React.ReactNode;
}
const AboutLayout = ({children}: Props) => {
    return (
        <div>
            Contacts Layout
            {
                children
            }
        </div>
    )
}

export default AboutLayout;