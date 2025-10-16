import {Metadata} from "next";
import React from "react";

export const metadata: Metadata = {
    title: "Users metadata",
    description: "This is a description",
}

type Props = {children: React.ReactNode};
const UsersLayout = ({children}: Props) => {
    return (
        <div>
            {children}
        </div>
    )
}

export default UsersLayout;