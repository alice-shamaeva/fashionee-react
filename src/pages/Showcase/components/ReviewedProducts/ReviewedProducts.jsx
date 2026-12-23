import styles from "../../Showcase.module.scss";

function ReviewedProducts() {
    return (
        <div className={`${styles.sidebarItem} ${styles.reviewedSection}`}>
            <div className={styles.sidebarTitle}>Reviewed by you</div>
            <div className={styles.sidebarContent}>
                <div className={styles.reviewedProducts}>
                    <div className={styles.product}>
                        <div className={styles.image}></div>
                        <div className={styles.info}>
                            <div className={styles.name}>Retro style handbag</div>
                            <div className="price">
                                <div className="current-price">$35.99</div>
                                <div className="old-price">$52.99</div>
                            </div>
                        </div>
                    </div>
                    <div className={styles.product}>
                        <div className={styles.image}></div>
                        <div className={styles.info}>
                            <div className={styles.name}>Warm casual sweater</div>
                            <div className="price">
                                <div className="current-price">$35.99</div>
                            </div>
                        </div>
                    </div>
                    <div className={styles.product}>
                        <div className={styles.image}></div>
                        <div className={styles.info}>
                            <div className={styles.name}>Textured turtleneck with zip</div>
                            <div className="price">
                                <div className="current-price">$35.99</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ReviewedProducts;
