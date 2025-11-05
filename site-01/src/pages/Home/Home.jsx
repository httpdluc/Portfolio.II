import styles from './Home.module.css';
import Header from './Header/Header.jsx';
import Body from './Body/Body.jsx';
import Footer from './Footer/Footer.jsx';

function Home(){
    return(
        <div className={styles.home}>
        <Header className={styles.header}></Header>
        <Body className={styles.body}></Body>
        <Footer className={styles.footer}></Footer>
        </div>
    )
}


export default Home;