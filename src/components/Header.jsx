import {Link} from "react-router-dom";

export default function Header() {
    return (
        <header>
            <h1>Which Element Are You?</h1>
            <h2>(based on completely random things)</h2>
            <nav>
                <Link to="/">Home</Link>
                <Link to="/quiz">Quiz</Link>
            </nav>
        </header>
    );
}