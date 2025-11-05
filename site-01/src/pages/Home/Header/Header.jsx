import styles from './Header.module.css';
import {useState, useEffect} from 'react';
import Login from './Login/Login.jsx';
import Home from '../Home';

function Header(){

    const [pagina, setPagina] = useState(0);

    useEffect(
        () => {
            const url = window.location.href
            const res = url.split('?')
            setPagina(res[1])
        }
    )

    const LinkPagina = (p) => {
        if(p==1){
            window.open('?Login','_self')
        }else if(p==2){
            window.open('?Cart')
        }
    }

    const retornarPagina = () => {
        if(pagina == 1){
            return <Login/>
        }else if(pagina == 2){
            return <Home/>
        }else{
            return <div>
                <button className={styles.login} onClick={() => LinkPagina(1)}>Login</button>
                <button className={styles.cart} onClick={() => LinkPagina(2)}>Cart</button> 
            </div>
        }
    }

    return(
        <>
        <header className={styles.headerBox}>

            <a className={styles.logoBox}  href="">
                <img className={styles.logo} src='./src/assets/logo-icon.png' alt='logo'/>
            </a>
            
            <nav className={styles.navBox}>
                <ul className={styles.listBox}>
                    <li className={styles.listInternal} ><a href="">Vape</a>
                        <ul className={styles.dropdown}>
                            <h5 className={styles.categoryTitle}>Best Sellers</h5>
                                <li><a href="">Aspire Gotek X</a></li>
                                <li><a href="">GeekVape Sonder Q</a></li>
                                <li><a href="">Lost Mary Nera 30k</a></li>
                                <li><a href="">OXVA Xlim Classic Edition</a></li>
                                <li><a href="">OXVA Xlim Pro 2</a></li>
                                <li><a href="">Titan X 50k</a></li>
                                <li><a href="">Vaporesso Xros</a></li>
                                <li><a href="">Vaporesso Xros Mini</a></li>
                        </ul>
                        <ul className={styles.dropdown}>
                            <h5 className={styles.categoryTitle}>Vape by Type</h5>
                                <li><a href="">Bundle Vape</a></li>
                                <li><a href="">Disposable Alternatives</a></li>
                        </ul>
                       <ul className={styles.dropdown}>
                            <h5 className={styles.categoryTitle}>Vape by Brand</h5>
                                <li><a href="">Aspire</a></li>
                                <li><a href="">Elf Bar</a></li>
                                <li><a href="">GeekVape</a></li>
                                <li><a href="">OXVA</a></li>
                                <li><a href="">SMOK</a></li>
                                <li><a href="">Uwell</a></li>
                                <li><a href="">Vaporesso</a></li>
                                <li><a href="">VooPoo</a></li>
                                <li><a href="">Shop All Vapes</a></li>
                        </ul>
                    </li>
                <li className={styles.listInternal}><a href="">Pods & Refills</a>
                        <ul className={styles.dropdown}>
                            <h5 className={styles.categoryTitle}>Pods & Refills by Type</h5>
                                <li><a href="">View All Prefilled Pods</a></li>
                                <li><a href="">View All Refillable Pods</a></li>
                        </ul>
                        <ul className={styles.dropdown}>
                            <h5 className={styles.categoryTitle}>Pods & Refills by Brand</h5>
                                <li><a href="">Aspire</a></li>
                                <li><a href="">Avomi</a></li>
                                <li><a href="">Dojo Blast</a></li>
                                <li><a href="">Drifter</a></li>
                                <li><a href="">Elf Bar</a></li>
                                <li><a href="">Freemax</a></li>
                                <li><a href="">GeekVape</a></li>
                                <li><a href="">Gold Bar</a></li>
                                <li><a href="">Hayati</a></li>
                                <li><a href="">Hula</a></li>
                                <li><a href="">Innokin</a></li>
                                <li><a href="">IVG</a></li>
                                <li><a href="">Lost Mary</a></li>
                                <li><a href="">OXVA</a></li>
                                <li><a href="">Pixl</a></li>
                                <li><a href="">Pyne</a></li>
                                <li><a href="">Riot</a></li>
                                <li><a href="">SMOK</a></li>
                                <li><a href="">Titan X</a></li>
                                <li><a href="">Uwell</a></li>
                                <li><a href="">Vaporesso</a></li>
                                <li><a href="">VooPoo</a></li>
                                <li><a href="">View All Pods & Refills</a></li>
                        </ul>
                    </li>
                    <li className={styles.listInternal}><a href="">E-Liquid</a>
                       <ul className={styles.dropdown}>
                            <h5 className={styles.categoryTitle}>E-Liquid By Type</h5>
                                <li><a href="">Shortfill</a></li>
                                <li><a href="">Shortfill - 50/50</a></li>
                                <li><a href="">Nic Salts</a></li>
                                <li><a href="">Nicotine Shots</a></li>
                                <li><a href="">10ml 50/50</a></li>
                                <li><a href="">10ml & Multipacks</a></li>
                        </ul>
                        <ul className={styles.dropdown}>
                            <h5 className={styles.categoryTitle}>E-Liquid By Flavour</h5>
                                <li><a href="">Fruits</a></li>
                                <li><a href="">Chocolate & Sweets</a></li>
                                <li><a href="">Drinks</a></li>
                                <li><a href="">Spices, Nuts & Herbs</a></li>
                                <li><a href="">Tabacco & Menthol</a></li>
                        </ul>
                        <ul className={styles.dropdown}>
                            <h5 className={styles.categoryTitle}>E-Liquid By Brand</h5>
                                <li><a href="">Doozy Vape</a></li>
                                <li><a href="">Dr Frost</a></li>
                                <li><a href="">Fantasi</a></li>
                                <li><a href="">Kingston</a></li>
                                <li><a href="">Riot Squad</a></li>
                                <li><a href="">Signature</a></li>
                                <li><a href="">Ultmate</a></li>
                                <li><a href="">Vampire Vape</a></li>
                                <li><a href="">Wick Liquor</a></li>
                                <li><a href="">Zeus Juice</a></li>
                        </ul>
                    </li>
                    <li className={styles.listInternal}><a href="">Coils</a>
                       <ul className={styles.dropdown}>
                            <h5 className={styles.categoryTitle}>Coils by Type</h5>
                                <li>Standard Coils</li>
                                <li>Sub Ohm Coils</li>
                                <li>Wires, Coils + Cotton</li>
                        </ul>
                        <ul className={styles.dropdown}>
                            <h5 className={styles.categoryTitle}>Coils by Brand</h5>
                                <li><a href="">Aspire</a></li>
                                <li><a href="">GeekVape</a></li>
                                <li><a href="">Innokin</a></li>
                                <li><a href="">OXVA</a></li>
                                <li><a href="">SMOK</a></li>
                                <li><a href="">Uwell</a></li>
                                <li><a href="">Vaporesso</a></li>
                                <li><a href="">VooPoo</a></li>
                                <li><a href="">Shop All Coils</a></li>
                        </ul>
                    </li>
                    <li className={styles.listInternal}><a href="">Tanks</a>
                        <ul className={styles.dropdown}>
                            <h5 className={styles.categoryTitle}>Tanks by Type</h5>
                                <li><a href="">Classic Tanks</a></li>
                                <li><a href="">Clearomizers</a></li>
                                <li><a href="">Replacement Pods</a></li>
                                <li><a href="">Sub-Ohm Tanks</a></li>
                                <li><a href="">View All Tanks</a></li>
                        </ul>
                        <ul className={styles.dropdown}>
                            <h5 className={styles.categoryTitle}>Tanks by Brand</h5>
                                <li><a href="">Aspire</a></li>
                                <li><a href="">Elf Bar</a></li>
                                <li><a href="">GeekVape</a></li>
                                <li><a href="">Innokin</a></li>
                                <li><a href="">Lost Vape</a></li>
                                <li><a href="">OXVA</a></li>
                                <li><a href="">SMOK</a></li>
                                <li><a href="">Uwell</a></li>
                                <li><a href="">Vaporesso</a></li>
                                <li><a href="">Vapouriz</a></li>
                                <li><a href="">VooPoo</a></li>
                        </ul>
                    </li>
                    <li className={styles.listInternal}><a href="">Accessories</a></li>
                </ul>
                
            </nav>

            <section className={styles.buttonBox}>
                {retornarPagina()}
            </section>
              
        </header>
        </>
    )
}

export default Header;