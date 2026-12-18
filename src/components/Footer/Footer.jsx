import logo from '../../assets/logo.svg';
import send from '../../assets/send.svg';
import visa from '../../assets/visa.svg';
import paypal from '../../assets/paypal.svg';
import payoneer from '../../assets/payoneer.svg';
import mastercard from '../../assets/mastercard.svg';
import styles from './Footer.module.scss';

function Footer() {
    return (
        <footer className={styles.footer}>
            <div className="container">
                <div className={styles.footerInfo}>
                    <div className={`${styles.column} ${styles.column1}`}>
                        <div className={styles.logo}>
                            <img src={logo} alt="Fashionee Logo"/>
                        </div>
                        <div className={styles.aboutUs}>
                            Cillum eu id enim aliquip aute ullamco anim. Culpa deserunt nostrud excepteur voluptate.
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
                    <div className={`${styles.column} ${styles.column2}`}>
                        <div className={styles.title}>About</div>
                        <ul className={`custom-list ${styles.customList}`}>
                            <li className={`item ${styles.item}`}><a href="">About us</a></li>
                            <li className={`item ${styles.item}`}><a href="">Collections</a></li>
                            <li className={`item ${styles.item}`}><a href="">Shop</a></li>
                            <li className={`item ${styles.item}`}><a href="">Blog</a></li>
                            <li className={`item ${styles.item}`}><a href="">Contact us</a></li>
                        </ul>
                    </div>
                    <div className={`${styles.column} ${styles.column3}`}>
                        <div className={styles.title}>Useful links</div>
                        <ul className={`custom-list ${styles.customList}`}>
                            <li className={`item ${styles.item}`}><a href="">Privacy Policy</a></li>
                            <li className={`item ${styles.item}`}><a href="">Terms of use</a></li>
                            <li className={`item ${styles.item}`}><a href="">Support</a></li>
                            <li className={`item ${styles.item}`}><a href="">Shipping details</a></li>
                            <li className={`item ${styles.item}`}><a href="">FAQs</a></li>
                        </ul>
                    </div>
                    <div className={`${styles.column} ${styles.column4}`}>
                        <div className={styles.title}>Newsletter</div>
                        <div className={styles.newsletterText}>
                            Subscribe to be the first to hear about deals, offers and upcoming collections.
                        </div>
                        <div className={styles.newsletterForm}>
                            <form action="">
                                <label>
                                    <input type="text" placeholder="Enter your email" className="input"/>
                                    <img src={send} alt="send icon" className={styles.sendIcon}/>
                                </label>
                            </form>
                        </div>
                    </div>
                </div>
                <div className={styles.copyright}>
                    <div>
                        © All right reserved. Fashionee 2020
                    </div>
                    <div className={styles.paymentMethodsContainer}>
                        <div>
                            Payment methods:
                        </div>
                        <div className={styles.paymentMethods}>
                            <div className="payment-method">
                                <img src={visa} alt="Visa Card Icon"/>
                            </div>
                            <div className="payment-method">
                                <img src={mastercard} alt="MasterCard Icon"/>
                            </div>
                            <div className="payment-method">
                                <img src={paypal} alt="PayPal Icon"/>
                            </div>
                            <div className="payment-method">
                                <img src={payoneer} alt="Payoneer Icon"/>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
