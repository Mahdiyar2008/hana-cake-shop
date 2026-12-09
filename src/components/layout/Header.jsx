import SelectButton from "../ui/Select_Button"
import TextHero from "../../assets/img/Text_Hero.png"
export default function Header() {
  return (
    <header className="bg-linear-to-r from-cream  via-mid to-end  h-[800px] flex">
      <div>
        <img src={TextHero} alt="هر برش ، یک لحظه شیرین" className="h-76"/>
        <SelectButton />
      </div>
      <div></div>
      <div></div>
    </header>
  )
}