import { NavLink} from "react-router-dom"
import { ShoppingBasket } from "lucide-react"
import { Search } from "lucide-react"
import LOGO from "../../assets/img/LOGO.webp"
import TextHeader from "../../assets/img/TextHeader.png"
import Button from "./Button"
export default function Navbar() {
    return(
        <nav className="flex justify-between px-8 sticky top-0 z-50
             bg-cream/80 backdrop-blur-md border-b border-white/40 shadow-sm h-[90px]">
            <NavLink className="flex gap-4">
                <img src={LOGO} alt="کیک خونگی هانا" className="h-23 w-23 items-center rounded-full self-center shrink-0" />
                <img src={TextHeader} className="h-35 w-auto object-contain items-center rounded-full self-center shrink-0" />
            </NavLink>
            <div className="flex gap-10 items-center text-text">
                <NavLink to="/"><Button>خانه</Button></NavLink>
                <NavLink to="/"><Button>کیک ها</Button></NavLink>
                <NavLink to="/"><Button>درباره ما</Button></NavLink>
                <NavLink to="/"><Button>تماس با ما</Button></NavLink>
            </div>
            <div className="flex gap-5">
                <NavLink className="self-center p-2 rounded-full hover:bg-white hover:transition-all hover:duration-300 "><ShoppingBasket className="" size="30px"/></NavLink>
                <NavLink className="self-center p-2 rounded-full hover:bg-white hover:transition-all hover:duration-300 "><Search className="" size="27px"/></NavLink>
            </div>
        </nav>
    )
}