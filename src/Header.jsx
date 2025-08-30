import trollFace from "./assets/trollFace.png"
export default function Header(){
    return (
        <header className="header">
            <img src={trollFace}/>
            <h2>Meme Generator</h2>
        </header>
    )
}