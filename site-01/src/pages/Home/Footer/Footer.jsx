import styles from './Footer.module.css';

function Footer(){
    return(
        <>
        <footer>
            <section className={styles.linksBox}>
                <h4 className={styles.useful}>Useful Links</h4>
                <h4 className={styles.customer}>Customer Service </h4>
                <h4 className={styles.legal}>Legal</h4>
                <h4 className={styles.account}>Account</h4>

                <ul className={styles.column1}>
                    <li><a href="">About us</a></li>
                    <li><a href="">Prodct warranty</a></li>
                    <li><a href="">Blog</a></li>
                    <li><a href="">All products</a></li>
                </ul>
                
                <ul className={styles.column2}>
                    <li><a href="">Support</a></li>
                    <li><a href="">Contact us</a></li>
                    <li><a href="">Shipping</a></li>
                    <li><a href="">Loyalty rewards</a></li>
                </ul>
                
                <ul className={styles.column3}>
                    <li><a href="">Terms and conditions</a></li>
                    <li><a href="">Cookies and privacy</a></li>
                    <li><a href="">Terms of use</a></li>
                    <li><a href="">Medical information disclaimer</a></li>
                </ul>

                <ul className={styles.column4}>
                    <li><a href="">Sing in</a></li>
                    <li><a href="">View cart</a></li>
                </ul>
            </section>
           
        </footer>
        </>
    )
}

export default Footer;