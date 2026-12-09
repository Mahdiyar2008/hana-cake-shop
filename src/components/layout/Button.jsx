function Button({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className="relative px-5 py-2.5 cursor-pointer
                 after:absolute after:bottom-0 after:left-1/2
                 after:h-0.5 after:w-0 after:bg-text-big
                 after:transition-all after:duration-300
                 hover:after:left-0 hover:after:w-full
                 focus-visible:after:left-0 focus-visible:after:w-full"
    >
      {children}
    </button>
  );
}

export default Button;