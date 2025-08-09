import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAngleRight, faCheck } from '@fortawesome/free-solid-svg-icons';
import { useNavigate, useLocation } from "react-router-dom";
import { useState } from 'react';
import styles from "../cssFolder/overview.module.css";

function Overview() {
    const location = useLocation();
    const allData = location.state || {};
    const generalInfo = allData.generalInfo;
    let benifitsInfo = allData.benifitsInfo;
    let propertiesInfo = allData.propertiesInfo;
    let otherInfo = allData.otherInfo;



    return (
        <>
            <div className={styles.Genral_Info_Container}>
                <div className={styles.completion_level}>
                    <p className={styles.parent_label}>Ingredients</p>
                    <FontAwesomeIcon className={styles.arrow_icon} icon={faAngleRight} />
                    <p className={styles.child_label}>Add Ingredients</p>
                </div>

                <div className={styles.completion_level}>
                    <div className={styles.current_level}>
                        <FontAwesomeIcon className={styles.icon_after_saved} icon={faCheck} />
                        <p>General Information</p>
                    </div>
                    <hr />
                    <div className={styles.current_level}>
                        <FontAwesomeIcon className={styles.icon_after_saved} icon={faCheck} />
                        <p>Benifits</p>
                    </div>
                    <hr />
                    <div className={styles.current_level}>
                        <FontAwesomeIcon className={styles.icon_after_saved} icon={faCheck} />
                        <p>Properties</p>
                    </div>
                    <hr />
                    <div className={styles.current_level}>
                        <FontAwesomeIcon className={styles.icon_after_saved} icon={faCheck} />
                        <p>Other</p>
                    </div>
                    <hr />
                    <div className={styles.current_level}>
                        <p className={styles.index}>05</p>
                        <p>Overview</p>
                    </div>
                </div>

                <div>
                    <div className={styles.General_info_body}>
                        <h3>General Information</h3>
                        <img className={styles.gen_image} src={URL.createObjectURL(generalInfo.image)} />
                        <h2>{generalInfo.ingredient_name} - {generalInfo.scientific_name} (Sanskrit - {generalInfo.sanskrit_name})</h2>
                        <h3>Description</h3>
                        <p className={styles.description}>{generalInfo.description}</p>

                        <h3>Why Chitrak?</h3>
                        <ul>
                            <li>{benifitsInfo.use1}</li>
                            <li>{benifitsInfo.use2}</li>
                            <li>{benifitsInfo.use3}</li>
                        </ul>

                        <h3>Prakrati Impact</h3>
                        <ul>
                            <li> Vata &middot; {benifitsInfo.vata} &middot; {benifitsInfo.vata_reason} </li>
                            <li> Kapha &middot; {benifitsInfo.kapha} &middot; {benifitsInfo.kapha_reason} </li>
                            <li> Pitta &middot; {benifitsInfo.pitta} &middot; {benifitsInfo.pitta_reason} </li>
                        </ul>

                        <h3>Benifits</h3>
                        <p className={styles.para_gap}>{benifitsInfo.emoji1} {benifitsInfo.benifit1}</p>
                        <p className={styles.para_gap}>{benifitsInfo.emoji2} {benifitsInfo.benifit2}</p>
                        <p className={styles.para_gap}>{benifitsInfo.emoji3} {benifitsInfo.benifit3}</p>
                        <p className={styles.para_gap}>{benifitsInfo.emoji4} {benifitsInfo.benifit4}</p>

                        <h3>Ayurvedic Properties</h3>
                        <ul>
                            <li>Rasa &middot; {propertiesInfo.rasa}</li>
                            <li>Veerya &middot; {propertiesInfo.veerya}</li>
                            <li>Guna &middot; {propertiesInfo.guna}</li>
                            <li>Vipaka &middot; {propertiesInfo.vipaka}</li>
                        </ul>

                        <h3>Important Formulations</h3>
                        <div className={styles.div_formulation}>
                            <img style={{ width: "150px", height: "50px", objectFit: "cover" }} src={URL.createObjectURL(propertiesInfo.image1)} />
                            <p className={styles.para_gap} >{propertiesInfo.formulations[0]}</p>
                        </div>
                        <div className={styles.div_formulation}>
                            <img style={{ width: "150px", height: "50px", objectFit: "cover" }} src={URL.createObjectURL(propertiesInfo.image2)} />
                            <p className={styles.para_gap} >{propertiesInfo.formulations[1]}</p>
                        </div>
                        <div className={styles.div_formulation}>
                            <img style={{ width: "150px", height: "50px", objectFit: "cover" }} src={URL.createObjectURL(propertiesInfo.image3)} />
                            <p className={styles.para_gap} >{propertiesInfo.formulations[2]}</p>
                        </div>

                        <h3>Therapeutic Uses</h3>
                        <p className={styles.para_gap}>{propertiesInfo.therapeutic_uses}</p>

                        <h3>Plants Parts and its Purpose</h3>
                        <p className={styles.para_gap} >{otherInfo.part}-{otherInfo.part_desc}</p>
                        <p className={styles.para_gap} >{otherInfo.types[0].type} - {otherInfo.types[0].description}</p>
                        <p className={styles.para_gap} >{otherInfo.types[1].type} - {otherInfo.types[1].description}</p>
                        <p className={styles.para_gap} >{otherInfo.types[2].type} - {otherInfo.types[2].description}</p>

                        <h3>Best Combined With</h3>
                        <p className={styles.para_gap} >{otherInfo.combination}</p>

                        <h3>Geographical Locations</h3>
                        <p className={styles.para_gap} >{otherInfo.location}</p>

                    </div>


                        <button type="submit" className={styles.save}>Submit</button>
                </div>
            </div>
        </>
    );
}

export default Overview;
