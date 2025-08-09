import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAngleRight, faCheck } from '@fortawesome/free-solid-svg-icons';
import { useNavigate, useLocation } from "react-router-dom";
import { useState } from 'react';
import styles from "../cssFolder/other.module.css";

function Other() {
    const [imgSelected, setImgSelected] = useState(false);
    const [image, setImage] = useState(null);
    const [saved, setSaved] = useState(false);
    const [prop, setprop] = useState({});
    const navigate = useNavigate();

    const location = useLocation();
    const receivedData = location.state || {};
    let generalInfo = receivedData.generalInfo;
    let benifitsInfo = receivedData.benifitsInfo;
    let propertiesInfo = receivedData.propertiesInfo;


    function handleSubmit(e) {
        e.preventDefault();
        setSaved(true);
        alert("Information Submitted");

        const form = e.target;

        const otherData = {
            part: form.part.value,
            part_desc: form.part_desc.value,
            types: [
                { type: form.type1.value, description: form.description1.value },
                { type: form.type2.value, description: form.description2.value },
                { type: form.type3.value, description: form.description3.value },
            ],
            combination: form.combination.value,
            location: form.location.value,
            image: image,
        };

        const combinedData = {
            "generalInfo": generalInfo,
            "benifitsInfo": benifitsInfo,
            "propertiesInfo": propertiesInfo,
            "otherInfo": otherData
        };

        setprop(combinedData);
    }

    function nextHandeler() {
        if (saved) {
            navigate('/add-ingredients/benifits/properties/other/overview', { state: prop });
        } else {
            alert("Save the information first!!!");
        }
    }

    function handleImageSelection(e) {
        const img = e.target.files[0];
        if (img) {
            setImgSelected(true);
            setImage(img);
        }
    }

    return (
        <>
            <div className={styles.Genral_Info_Container}>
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
                        {
                            (saved) ? <FontAwesomeIcon className={styles.icon_after_saved} icon={faCheck} /> : <p className={styles.index}>04</p>
                        }
                        <p>Others</p>
                    </div>
                    <hr />
                    <div className={styles.child_completion_level}>
                        <p className={styles.index}>05</p>
                        <p>Overview</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className={styles.General_info_body}>
                        <h3>Parts and its Purpose</h3>
                        <div className={styles.impact_container}>
                            <div className={styles.child_impact_container}>
                                <label className={styles.label_impact} htmlFor="part">Plant Part</label>
                                <select className={styles.input_label_part} id="part" name="part" >
                                    <option value="">-- Select Impact --</option>
                                    <option value="Leaf">Leaf</option>
                                    <option value="Root">Root</option>
                                    <option value="Bark">Bark</option>
                                    <option value="Root Bark">Root Bark</option>
                                    <option value="Juice/Extract">Juice/Extract</option>
                                    <option value="Fruits">Fruits</option>
                                </select>
                            </div>
                            <div className={styles.child_impact_container}>
                                <label className={styles.label_impact} htmlFor="part_desc" >Description</label>
                                <input className={styles.input_label} type="text" id="part_desc" name="part_desc" placeholder='Description' />
                            </div>
                        </div>
                        <button className={styles.add_btn} type='button'>+ Add</button>

                        <div className={styles.labels}>
                            <h3>Type</h3>
                            <h3>Description</h3>
                        </div>
                        <div>
                            <div >
                                <input className={styles.type_label} type='text' name='type1' placeholder='Type...' />
                                <input className={styles.type_description} type='text' name='description1' placeholder='Description...' />
                            </div>
                            <div >
                                <input className={styles.type_label} type='text' name='type2' placeholder='Type...' />
                                <input className={styles.type_description} type='text' name='description2' placeholder='Description...' />
                            </div>
                            <div >
                                <input className={styles.type_label} type='text' name='type3' placeholder='Type...' />
                                <input className={styles.type_description} type='text' name='description3' placeholder='Description...' />
                            </div>
                        </div>

                        <div >
                            <label className={styles.combination_label} htmlFor="combination">Best combined with <span style={{ color: "red" }}>*</span></label>
                            <input className={styles.combination_input} name='combination' />
                        </div>

                        <div>
                            <label className={styles.location_label} htmlFor="location">Geographical Locations <span style={{ color: "red" }}>*</span></label>
                            <input className={styles.location_input} name='location' />
                        </div>

                    </div>

                    <div className={styles.buttons}>
                        <button type="submit" className={styles.save}>Save</button>
                        <button type="button" className={styles.next} onClick={nextHandeler}>Next</button>
                    </div>
                </form>
            </div>
        </>
    );
}

export default Other;
