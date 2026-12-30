import "../Styling/Authenticity.css";

function AuthenticityForm({ sneaker = {} }) {
    return (
        <section className="authenticityForm">
            <h2>Echtheidscheck</h2>

            <p>
                Geef extra informatie over de echtheid
                van jouw sneakers.
            </p>

            <label>
                Extra foto's (maximaal 5)
            </label>

            <input
                type="file"
                name="extra_images"
                accept="image/jpeg,image/png,image/webp"
                multiple
            />

            <h3>Accessoires en aankoopbewijs</h3>

            <label>
                <input
                    type="checkbox"
                    name="original_box"
                    defaultChecked={sneaker.original_box}
                />
                Originele doos aanwezig
            </label>

            <label>
                <input
                    type="checkbox"
                    name="proof_of_purchase"
                    defaultChecked={sneaker.proof_of_purchase}
                />
                Aankoopbewijs aanwezig
            </label>

            <h3>Checklist</h3>

            <label>
                <input
                    type="checkbox"
                    name="label_checked"
                    defaultChecked={sneaker.label_checked}
                />
                Label gecontroleerd
            </label>

            <label>
                <input
                    type="checkbox"
                    name="stitching_checked"
                    defaultChecked={sneaker.stitching_checked}
                />
                Stiksels gecontroleerd
            </label>

            <label>
                <input
                    type="checkbox"
                    name="logo_checked"
                    defaultChecked={sneaker.logo_checked}
                />
                Logo gecontroleerd
            </label>

            <label>
                <input
                    type="checkbox"
                    name="sole_checked"
                    defaultChecked={sneaker.sole_checked}
                />
                Zool gecontroleerd
            </label>
        </section>
    );
}

export default AuthenticityForm;