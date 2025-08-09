import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAngleRight } from '@fortawesome/free-solid-svg-icons';
import { faCheck } from "@fortawesome/free-solid-svg-icons";
import styles from "../cssFolder/benifits.module.css";
import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

function Benifits() {
    let [saved, setSaved] = useState(false);
    let location = useLocation();
    let generalInfo = location.state;
    let [benifits, setBenifits] = useState([]);
    let navigate = useNavigate();

    function handleNext(e) {
        if (saved) {
            navigate("/add-ingredients/benifits/properties", {
                state: {
                    "generalInfo": generalInfo,
                    "benifitsInfo": benifits
                }
            });
        }
        else {
            alert("Save Data First");
        }

    }
    function handleSubmit(e) {
        e.preventDefault();
        setSaved(true);
        alert("Data Saved");

        let form = e.target;

        setBenifits(
            {
                "use1": form.use1.value,
                "use2": form.use2.value,
                "use3": form.use3.value,
                "vata": form.vata.value,
                "vata_reason": form.vata_reason.value,
                "kapha": form.kapha.value,
                "kapha_reason": form.kapha_reason.value,
                "pitta": form.pitta.value,
                "pitta_reason": form.pitta_reason.value,
                "emoji1": form.emoji1.value,
                "benifit1": form.benifit1.value,
                "emoji2": form.emoji2.value,
                "benifit2": form.benifit2.value,
                "emoji3": form.emoji3.value,
                "benifit3": form.benifit3.value,
                "emoji4": form.emoji4.value,
                "benifit4": form.benifit4.value
            }
        );
    }

    return (
        <>
            <div className={styles.Benifits_Container}>
                <div className={`${saved ? styles.save_clicked : ""} ${styles.label_container}`}>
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
                        {
                            (saved) ? <FontAwesomeIcon className={styles.icon_after_saved} icon={faCheck} /> : <p className={styles.index}>02</p>
                        }
                        <p>Benifits</p>
                    </div>
                    <hr />
                    <div className={styles.child_completion_level}>
                        <p className={styles.index}>03</p>
                        <p>Properties</p>
                    </div>
                    <hr />
                    <div className={styles.child_completion_level}>
                        <p className={styles.index}>04</p>
                        <p>Other</p>
                    </div>
                    <hr />
                    <div className={styles.child_completion_level}>
                        <p className={styles.index}>05</p>
                        <p>Overview</p>
                    </div>
                </div>
                <form onSubmit={(e) => handleSubmit(e)}>
                    <div className={styles.form_content}>
                        <h3>Why To Use?</h3>
                        <div>
                            <input type="text" className={styles.uses} name="use1" placeholder="Enter Uses"  />
                            <input type="text" className={styles.uses} name="use2" placeholder="Enter Uses"  />
                            <input type="text" className={styles.uses} name="use3" placeholder="Enter Uses"  />
                            <p className={styles.add_new_label}>Add Another Items +</p>
                        </div>

                        <h3>Prakriti Impact</h3>
                        <div className={styles.impact_container}>
                            <div className={styles.child_impact_container}>
                                <label className={styles.label_impact} htmlFor="vata">Vata</label>
                                <select className={styles.input_label} id="vata" name="vata" >
                                    <option value="">-- Select Impact --</option>
                                    <option value="Increases">Increases</option>
                                    <option value="Decreases">Decreases</option>
                                    <option value="Balances">Balances</option>
                                </select>
                            </div>
                            <div className={styles.child_impact_container}>
                                <label className={styles.label_impact} htmlFor="kapha">Kapha</label>
                                <select className={styles.input_label} id="kapha" name="kapha">
                                    <option value="">-- Select Impact --</option>
                                    <option value="Increases">Increases</option>
                                    <option value="Decreases">Decreases</option>
                                    <option value="Balances">Balances</option>
                                </select>
                            </div>
                            <div className={styles.child_impact_container}>
                                <label className={styles.label_impact} htmlFor="pitta">Pitta</label>
                                <select className={styles.input_label} id="pitta" name="pitta" >
                                    <option value="">-- Select Impact --</option>
                                    <option value="Increases">Increases</option>
                                    <option value="Decreases">Decreases</option>
                                    <option value="Balances">Balances</option>
                                </select>                            </div>
                        </div>

                        <div className={styles.impact_container}>
                            <div className={styles.child_impact_container}>
                                <label className={styles.label_impact} htmlFor="vata_reason">Vata Reason</label>
                                <input className={styles.input_label} type="text" id="vata_reason" name="vata_reason" placeholder="Type Here..."  />
                            </div>
                            <div className={styles.child_impact_container}>
                                <label className={styles.label_impact} htmlFor="kapha_reason">Kapha Reason</label>
                                <input className={styles.input_label} type="text" id="kapha_reason" name="kapha_reason" placeholder="Type Here..."  />
                            </div>
                            <div className={styles.child_impact_container}>
                                <label className={styles.label_impact} htmlFor="pitta_reason">Pitta Reason</label>
                                <input className={styles.input_label} type="text" id="pitta_reason" name="pitta_reason" placeholder="Type Here..."  />
                            </div>
                        </div>

                        <h3>Benifits</h3>
                        <div>
                            <div className={styles.benifit_div}>
                                <input className={styles.add_emoji} type="text" name='emoji1' placeholder="🙂 Add Emoji"  />
                                <input className={styles.benifit_input} name="benifit1" placeholder="Enter Benifit"  />
                            </div>
                            <div className={styles.benifit_div}>
                                <input className={styles.add_emoji} type="text" name='emoji2' placeholder="🙂 Add Emoji"  />
                                <input className={styles.benifit_input} name="benifit2" placeholder="Enter Benifit"  />
                            </div>
                            <div className={styles.benifit_div}>
                                <input className={styles.add_emoji} type="text" name='emoji3' placeholder="🙂 Add Emoji"  />
                                <input className={styles.benifit_input} name="benifit3" placeholder="Enter Benifit"  />
                            </div>
                            <div className={styles.benifit_div}>
                                <input className={styles.add_emoji} type="text" name='emoji4' placeholder="🙂 Add Emoji"  />
                                <input className={styles.benifit_input} name="benifit4" placeholder="Enter Benifit"  />
                            </div>
                            <p className={styles.add_new_label} >Add Another Items +</p>
                        </div>
                        
                    </div>
                    
                    <div className={styles.buttons}>
                        <button type='submit' className={styles.save}>Save</button>
                        <button type='button' className={styles.next} onClick={(e) => handleNext(e)}>Next</button>
                    </div>

                </form>
            </div>
        </>
    );
}

export default Benifits;
