import styles from './body.module.css';

function Body(){
    return(
        <>
        <main className={styles.introBox}>
            <section className={styles.promNews}></section>
            <section className={styles.marcas}></section>
            <section className={styles.productBox}>
                    <div className={styles.product1}></div>
                    <div className={styles.product2}></div>
                    <div className={styles.product3}></div>
                    <div className={styles.product4}></div>
                    <div className={styles.product5}></div> 
            </section>
            <section className={styles.mercado}></section>
        </main> 
        </>
    )
}

export default Body;