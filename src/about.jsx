import Navbar from "./navbar";
import "./about.css";
function About() {
    return (
    <div>
        <Navbar />
        <h1>About Us</h1>
        <b>"We believe ice cream isn't just a treat—it's an experience. Our mission is to bring happiness, one scoop at a time, by creating unique flavors with the freshest, highest-quality ingredients available."
       </b>
       <br/>
       <p> <b>Our Ingredients: </b>"All our ice cream is made with [locally sourced/organic/natural] ingredients. No artificial flavors or colors—just pure, creamy goodness."<br/>
       <b>Our Process: </b>"Each batch is handcrafted in small quantities to ensure maximum flavor and freshness. We change our seasonal flavors regularly to keep things exciting."<br/>
       <b>Our Commitment: </b>"We're committed to sustainability, fair-trade sourcing, and supporting local farmers and producers."</p>
    </div>
    );
}
export default About;