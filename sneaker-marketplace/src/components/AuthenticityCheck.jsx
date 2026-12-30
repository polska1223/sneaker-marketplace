import "../Styling/Authenticity.css";

function AuthenticityCheck({ sneaker }) {

    function showAnswer(value) {
        if (value == null) return "Niet opgegeven";
        return value ? "Ja" : "Nee";
    }

    function showCheck(value) {
        if (value == null) return "Niet opgegeven";
        return value ? "Gecontroleerd" : "Niet gecontroleerd";
    }

    return (
        <section className="authenticityCheck">
            <h2>ECHTHEIDSCHECK</h2>

            <h3>Accessoires en aankoopbewijs</h3>

            <p>Originele doos: {showAnswer(sneaker.original_box)}</p>

            <p>Aankoopbewijs: {showAnswer(sneaker.proof_of_purchase)}</p>

            <h3>Checklist</h3>

            <ul className="authenticityList">
                <li>Label: {showCheck(sneaker.label_checked)}</li>
                <li>Stiksels: {showCheck(sneaker.stitching_checked)}</li>
                <li>Logo: {showCheck(sneaker.logo_checked)}</li>
                <li>Zool: {showCheck(sneaker.sole_checked)}</li>
            </ul>

            <h3>Extra foto's</h3>

            <div className="authenticityImages">
                {sneaker.extra_images?.map((image, index) => (
                    <a
                        href={image}
                        target="_blank"
                        rel="noopener noreferrer"
                        key={index}
                    >
                        <img
                            src={image}
                            alt={`Sneakerfoto ${index + 1}`}
                        />
                    </a>
                ))}
            </div>

            {!sneaker.extra_images?.length && (
                <p>Geen extra foto's toegevoegd.</p>
            )}

            <p className="authenticityWarning">
                Deze informatie is opgegeven door de verkoper
                en biedt geen garantie op echtheid.
            </p>
        </section>
    );
}

export default AuthenticityCheck;