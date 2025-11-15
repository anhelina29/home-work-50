import { useState, useEffect, useCallback } from "react";

export const OptimizedCallback = () => {
    const [count, setCount] = useState(0);

    const handleClick = useCallback(() => {
        console.log('Викликаємо функцію "handleClick"');
        setCount((prevCount) => prevCount + 1);
    }, [])

    useEffect(() => {
        console.log("Функція handleClick не створюватиметься заново при кожному рендері, адже зараз handleClick є мемоізованим");
    }, [handleClick]);

    return (
        <div>
            <p>Count (optimized using "useCallback"): {count}</p>
            <button onClick={handleClick}>Count</button>
        </div>
    )
}