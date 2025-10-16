import {Metadata} from "next";
import React from "react";

export const metadata: Metadata = {
    title: "User metadata",
}

type Props = {children: React.ReactNode};
const UserLayout = ({children}: Props) => {
    return (
        <div>
            {children}
        </div>
    )
}

export default UserLayout;