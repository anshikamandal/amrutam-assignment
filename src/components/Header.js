import logo from '../images/Amrutam_logo.jpeg';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons';
import pfp from '../images/ryan dhal.jpeg';
import { useNavigate } from 'react-router-dom';
import styles from "../cssFolder/header.module.css";

function Header() {
    const navigate = useNavigate();
    return (
        <>
            <div className={styles.header_div}>

                {/* left part of header - logo and text  */}
                <div className={styles.header_left}>
                    <FontAwesomeIcon icon={faArrowLeft} onClick={() => { navigate(-1); }} />
                    <img src={logo} alt="amrutam logo here" className={styles.logo} />
                    <p className={styles.logo_text}>AMRUTAM</p>
                </div>

                {/* right part of header - name, pfp and department name */}
                <div className={styles.header_right}>
                    <div>
                        <p className={styles.user_name}>Ryan Dahl</p>
                        <p className={styles.user_department}>Department</p>
                    </div>
                    <div>
                        <img src={pfp} className={styles.pfp} alt='Pfp goes here...' />
                    </div>
                </div>
            </div>
        </>
    );
}

export default Header;
