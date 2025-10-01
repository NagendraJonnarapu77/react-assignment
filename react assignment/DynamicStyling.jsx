import { useState } from 'react'

const DynamicStyling = () => {
    const [isBlue, setIsBlue] = useState(true);
    const handleClick = () => {
        setIsBlue(!isBlue);
    };

    return (
        <button
            onClick={handleClick}
            style={{
                backgroundColor: isBlue ? "yellow" : "tomato",
                color: "black",
                padding: "12px 24px",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
                fontSize: "16px",
                position:"relative",
                left:"30rem",
                height:"5rem"
            }}
        >
            {isBlue ? "Blue Button" : "Red Button"}
        </button>
    )
}

export default DynamicStyling