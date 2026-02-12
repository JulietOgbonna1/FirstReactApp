import juliet from "../assets/bg1.jpg"
import bg from "../assets/palms.jpg"



export default function Navbar(){
    return(
        <nav>
            My Nav Bar
            <img src="/palms wallpaper.jpg" alt="wp" />
            <img src={juliet} alt="img" />
            <img src={bg} alt="img" />
        </nav>
    )
}