import {ProblemCallback} from "./ProblemCallback";
import {OptimizedCallback} from "./OptimizedCallback";
import {MemoProblem} from "./MemoProblem";
import {OptimizedMemo} from "./OptimizedMemo";
import '../styles.css'

export const Examples = () => {
    return (
        <div className="main-container">
            <div className="border">
                <h2>Example using useCallback</h2>
            <div className="container">
            <ProblemCallback />
            <OptimizedCallback />
        </div>
            </div>

            <div className="border">
            <h2>Example using useMemo</h2>
        <div className="container">
            <MemoProblem />
            <OptimizedMemo />
        </div>
            </div>
        </div>
    )
}