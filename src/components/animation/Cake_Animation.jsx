import {AnimatePresence ,  motion } from "motion/react"
import CakeChocolate from "../../assets/img/CakeChocolate.webp"
import { useState } from "react"
export default function CakeAnimation() {
    const [show , setShow ] = useState(true);
    const [shows , setShows ] = useState(false);
    return (
        <div className="flex">
            <AnimatePresence>
                {show && (
            <motion.img
                className="h-90 self-center z-0"
                src={CakeChocolate}
                alt="کیک شکلاتی"
                initial={{ y: 400, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1 }}
                exit={{ y: 400, opacity: 0 }}
            />
            )}
            </AnimatePresence>
                        <AnimatePresence>
                {shows && (
            <motion.img
                className="h-90 self-center z-0"
                src={CakeChocolate}
                alt="کیک شکلاتی"
                initial={{ y: 400, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1 }}
                exit={{ y: 400, opacity: 0 }}
            />
            )}
            </AnimatePresence>
        </div>
    )
}