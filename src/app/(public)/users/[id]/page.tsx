import {FC} from "react";
import {Metadata} from "next";

type Props = {
    params: {
        id: string;
    }
}

export const generateMetadata = async ({params}: Props):Promise<Metadata> => {
    let {id} = await params;
    return {
        title: `User page title ${id}`,
    }
}


const UserPage: FC<Props> = async ({params}) => {
    let result = await params
    console.log(result)
    return (
        <div>
            User Page
            {result.id}
        </div>
    )
}

export default UserPage;