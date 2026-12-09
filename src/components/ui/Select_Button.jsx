import { MoveRight } from "lucide-react"
import Streawberry from "../../assets/img/Strawberry.png"
export default function SelectButton(props) {
    return(
            <div className="flex justify-between px-4 items-center h-18 w-80 bg-cream rounded-full">
                <img src={Streawberry} className="h-13"/>
                <h3>شکلاتی</h3>
                <button>
                    <MoveRight color="" className="rotate-180 bg-text text-cream  rounded-full"/>
                </button>
            </div>
    )
}