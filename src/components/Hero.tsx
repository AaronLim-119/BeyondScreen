import {Play, Ticket} from "lucide-react";
import "./Hero.css";

function Hero() {
    return(
        <section className="hero"> {/* section represents a meaningful section of a webpage */}
            <div className="hero-content"> {/* groups all the movie info together */}

                {/* featured movie label*/}
                <span className="hero-label">Featured Movie</span> {/* span groups small portion of content w/o creating a new block */}

                {/* movie title */}
                <h1 className="hero-title">Beyond
                    <span> the Stars</span>
                </h1>

                {/* movie information */}
                <div className="hero-info">
                    <span>2026</span>
                    <span>Sci-Fi</span>
                    <span>Adventure</span>
                    <span>PG13</span>
                    <span>2h 28m</span>
                </div>

                {/* movie description */}
                <p className="hero-description">
                    An extraordinary journey into the unknown.
                    Discover what lies beyond the boundaries of space.
                </p>

                {/* movie action buttons */}
                <div className="hero-actions">
                    <button className="btn-primary"> {/* main action button */}
                        <Ticket size={20}/>
                        Book Now
                    </button>

                    <button className="btn-secondary"> {/* alt action button */}
                        <Play size={20}/>
                        Watch Trailer
                    </button>
                </div>

            </div>
        </section>
    );
}

export default Hero;

// semantic HTML is why use <section> instead of <div>?
// bcs <div> is a general container that doesn't describe the purpose of its content
// whereas <section> represents a meaningful section of the website
// which helps with accessibility and makes website structure easier to understand 