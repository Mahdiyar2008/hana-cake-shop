import SelectButton from "../ui/Select_Button"
import Untit from "../../assets/img/Untit-1-optimized.webp"
import TextHero from "../../assets/img/Text_Hero.png"
import SubTextHeader from "../../assets/img/sub-text-header.png"
import { Product } from "../../data/products"
import { useState } from "react"
import {AnimatePresence ,  motion } from "motion/react"
export default function Header() {
  const [selectedId, setselectedId] = useState(1)

  function handelSelect(id) {
    setselectedId(id)
  }

  const selectedCake = Product.find((cake) => cake.id === selectedId)

  return (
    <header className="bg-linear-to-r from-cream via-mid to-end h-[800px] flex overflow-hidden">
      <div>
        <img src={TextHero} alt="هر برش ، یک لحظه شیرین" className="h-70" />
        <img src={SubTextHeader} className="h-52" />

        <div className="flex flex-col gap-5 items-center h-80 w-auto object-contain">
          {Product.map((cake) => (
            <SelectButton
              key={cake.id}
              id={cake.id}
              onClick={handelSelect}
              value={cake.name}
              img={cake.image}
              color={cake.color}
            />
          ))}
        </div>
      </div>
      <div className="flex">
        <AnimatePresence mode="wait">
          {selectedCake && (
            <motion.img
              key={selectedCake.id}
              className="h-90 self-center z-0 w-auto object-contain"
              src={selectedCake.image}
              alt={selectedCake.name}
              initial={{ y: 400, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1 }}
              exit={{ y: 400, opacity: 0 }}
            />
          )}
        </AnimatePresence>
      </div>
      <div className="w-3xl">
          <img src={Untit} className="w-auto h-auto"/>
      </div>
    </header>
  )
}