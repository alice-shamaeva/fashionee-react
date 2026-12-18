import styles from './ContentBlock.module.scss';

function ContentBlock({ title, breadcrumbs, onPageChange }) {
    return (
      <div className={styles.pageBanner}>
          <div className={styles.pageBannerInfo}>
              <h1>{title}</h1>

              <div className={styles.navigation}>
                  {breadcrumbs.map((item) => (
                      <span key={item} className={title === item ? `${styles.navItem} ${styles.active || ''}` : styles.navItem} onClick={() => onPageChange(item.toLowerCase())}>
                          {item}
                      </span>
                  ))}
              </div>
          </div>

          <div className={styles.pageBannerImage}></div>
      </div>
    );
}

export default ContentBlock;
