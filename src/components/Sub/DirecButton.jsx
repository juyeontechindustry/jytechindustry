import "./DirecButton.css";
const DirecButton = ({direction, onClick}) => {
    
    const className = `circle-arrow-btn ${direction === "left" ? "left" : "right"}`;
    return (
    <button class={className} onClick={onClick}>
        {direction === "left" ? "❮" : "❯"}
    </button>);
}

export default DirecButton;