import Button from "../../../../components/Button/Button.jsx";
import buttonArrow from "../../../../assets/button-arrow.svg";
import { useState } from "react";
import styles from "../../Cart.module.scss";

function PromoCode({ applyPromoCode }) {
    const [promoCode, setPromoCode] = useState("");

    return (
        <div className={styles.promoCodeWrapper}>
            <div className={styles.info}>
                <div className={styles.title}>You Have A Promo Code?</div>
                <div className={styles.description}>
                    To receive up-to-date promotional codes, subscribe to us on social networks.
                </div>
            </div>
            <div className={styles.promoCode}>
                <input type="text" name="promo-code" className="input" placeholder="Enter promo code" value={promoCode} onChange={(event) => setPromoCode(event.target.value)}/>
                <Button variant="promo" onClick={() => applyPromoCode(promoCode)}>
                    <img src={buttonArrow} alt="Apply promo code"/>
                </Button>
            </div>
            <div className="find-us">
                <div className="find-us-text">Find us here:</div>
                <div className="find-us-links">
                    <div className="find-us-link">
                        <a href="">FB</a>
                    </div>
                    <div className="line"></div>
                    <div className="find-us-link">
                        <a href="">TW</a>
                    </div>
                    <div className="line"></div>
                    <div className="find-us-link">
                        <a href="">INS</a>
                    </div>
                    <div className="line"></div>
                    <div className="find-us-link">
                        <a href="">PT</a>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default PromoCode;
