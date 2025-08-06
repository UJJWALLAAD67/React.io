import { NavLink } from "react-router-dom";

export default function Header() {
    return (
        <header className="bg-slate-800 ">
            <nav className="container mx-auto py-3 px-2 flex gap-4 text-xl text-white">
                <NavLink to={"/"}>Home</NavLink>
                <NavLink to={"/trad"}>FetchOld</NavLink>
                <NavLink to={"/rq"}>FetchRQ</NavLink>
            </nav>
        </header>
    );
}
