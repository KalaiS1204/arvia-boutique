
import { Heart, Sparkles, ShoppingBag } from "lucide-react";
import SectionTitle from "../components/SectionTitle.jsx";

export default function About() {
  return (
    <main className="page-shell about-page">
      <SectionTitle
        eyebrow="OUR STORY"
        title="A little about ARVIA"
        text="YOUR STYLE YOUR STORY"
      />

      <div className="about-intro">

        {/* LEFT SIDE - ARVIA IMAGE */}
        <div className="about-monogram">
          <img
            src="/arvia-monogram.png"
            alt="ARVIA Boutique Monogram"
          />
        </div>

        {/* RIGHT SIDE - ORIGINAL CONTENT */}
        <div>
          <span className="eyebrow">HELLO FROM ARVIA</span>

          <h2>
            Fashion is personal.<br />
            <em>Your style should be too.</em>
          </h2>

          <p>
            ARVIA BOUTIQUE is an emerging online fashion boutique founded by Vani M in 2026.
            We aim to offer fashionable clothing and accessories for girls and women of different
            age groups.
          </p>

          <p>
            Our thought is simple: style is a way to express who you are. We want discovering
            fashion to feel convenient, welcoming and personal, wherever you are in Tamil Nadu
            and beyond.
          </p>

          <p>
            From clothing to accessories, our collection is presented with care, and we are here
            to help you with product enquiries and suggestions.
          </p>
        </div>
      </div>

      <div className="about-values">
        <div>
          <Heart />
          <h3>Individual expression</h3>
          <p>Find pieces that reflect your own sense of style.</p>
        </div>

        <div>
          <Sparkles />
          <h3>Everyday elegance</h3>
          <p>Explore fashionable options for different moments.</p>
        </div>

        <div>
          <ShoppingBag />
          <h3>Convenient shopping</h3>
          <p>Browse online and connect with us directly for enquiries.</p>
        </div>
      </div>
    </main>
  );
}
