import { Link } from "react-router-dom";

function Home() {
    return (
        <div>
            <h1>Welcome to the MINI GAMES ARCADE</h1>
            <p>Pick a game and start playing!</p>
            <p><Link to="/memorymatch"> Memory Match</Link></p>
            <p><Link to="/typingtest"> Typing Test</Link></p>
            <p><Link to="/leaderboard">View Leaderboard</Link></p>  
        </div>
    );

}
export default Home;