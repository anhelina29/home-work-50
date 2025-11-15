import { useState, useMemo } from "react";

const calculation = (num: number) => {
    console.log('Виконаємо складну обчислювальну операцію');
    let value = num
    for (let i = 1; i <= 1000000000; i++) {
        value += num
    }

    console.log('Завершення обчислювальної операції')
    return value
}

export const OptimizedMemo = () => {
    const [count, setCount] = useState(0);
    const [value, setValue] = useState(10);

    const complexValue = useMemo(() => calculation(count), [count]);

    return (
        <div>
            <h2>Optimized method</h2>
            <p>Складно-обчислювальне значення: {complexValue}</p>
            <p>Просте значення: {value}</p>
            <div className='buttons'>
            <button onClick={() => setCount(count + 1)}>Збільшити complexValue</button>
            <button onClick={() => setValue(value + 1)}>Збільшити value (не буде залежати від complexValue)</button>
            </div>
        </div>
    )
}