import Link from "next/link";

export const MenuComponent = () => {
    return (
        <div>
            <nav>
                <ul>
                    <li>
                        <Link href="/">
                            Home
                        </Link>
                    </li>
                    <li>
                        <Link href="/about">
                            About
                        </Link>
                    </li>
                    <li>
                        <Link href="/contacts">
                            Contacts
                        </Link>
                    </li>
                    <li>
                        <Link href="/users">
                            Users
                        </Link>
                    </li>
                </ul>
            </nav>
            <hr/>
        </div>
    );
};