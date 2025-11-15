import { useState, useEffect } from "react";

export const ProblemCallback = () => {
    const [count, setCount] = useState(0);

    const handleClick = () => {
        console.log('Викликаємо функцію "handleClick"');
        setCount(count + 1);
    }

    useEffect(() => {
        console.log("Функція handleClick створюється заново при кожному рендері, тому ефект виконується кожного разу. Відбувається це через відсутність мемоізації у handleClick");
    }, [handleClick]);

    return (
        <div>
            <p>Count (problematic): {count}</p>
            <button onClick={handleClick}>Count</button>
        </div>
    )
}