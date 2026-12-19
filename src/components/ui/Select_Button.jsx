import { MoveRight } from "lucide-react"

const colors = {
  strawberry: "bg-hover-button-strawberry",
  chocolate: "bg-hover-button-chocolate",
  caramel: "bg-hover-button-caramel",
}

export default function SelectButton({ value, img, color, id, onClick }) {
  return (
    <div
      onClick={() => onClick(id)}
      className="group relative overflow-hidden flex justify-between px-4 items-center h-18 w-80 bg-cream rounded-full cursor-pointer"
    >
      <span
        className={`absolute inset-0 origin-right scale-x-0 z-auto ${colors[color]} transition-transform duration-500 group-hover:scale-x-100`}
      />
      <img src={img} className="h-13 z-1" />
      <h3 className="z-10">{value}</h3>
      <button>
        <MoveRight className="rotate-180 bg-text text-cream rounded-full p-1" />
      </button>
    </div>
  )
}