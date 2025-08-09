import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faImages } from '@fortawesome/free-solid-svg-icons';
import { faAngleRight, faCheck } from '@fortawesome/free-solid-svg-icons';
import { useNavigate, useLocation } from "react-router-dom";
import { useState } from 'react';
import styles from "../cssFolder/properties.module.css";

function Properties() {
    const [imgSelected, setImgSelected] = useState(false);
    const [image, setImage] = useState(null);
    const [imgSelected2, setImgSelected2] = useState(false);
    const [image2, setImage2] = useState(null);
    const [imgSelected3, setImgSelected3] = useState(false);
    const [image3, setImage3] = useState(null);
    const [saved, setSaved] = useState(false);
    const [prop, setprop] = useState({});
    const navigate = useNavigate();

    const location = useLocation();
    const receivedData = location.state || {};
    let generalInfo = receivedData.generalInfo;
    let benifitsInfo = receivedData.benifitsInfo;



    function handleSubmit(e) {
        e.preventDefault();
        const form = e.target;

        const propertiesData = {
            rasa: form.rasa.value,
            veerya: form.veerya.value,
            guna: form.guna.value,
            vipaka: form.vipaka.value,
            therapeutic_uses: form.therapeutic_uses.value,
            image1: image,
            image2: image2,
            image3: image3,
            formulations: [
                form.querySelectorAll(`input[placeholder='Formulation']`)[0]?.value || "",
                form.querySelectorAll(`input[placeholder='Formulation']`)[1]?.value || "",
                form.querySelectorAll(`input[placeholder='Formulation']`)[2]?.value || "",
            ],
        };

        const combinedData = {
            "generalInfo": generalInfo,
            "benifitsInfo": benifitsInfo,
            "propertiesInfo": propertiesData,
        };

        setprop(combinedData);
        setSaved(true);
        alert("Information Submitted");
    }

    function nextHandeler() {
        if (saved) {
            navigate('/add-ingredients/benifits/properties/other', { state: prop });
        } else {
            alert("Save the information first!!!");
        }
    }

    function handleImageSelection(e, fun, fun2) {
        const img = e.target.files[0];
        if (img) {
            fun(true);
            fun2(img);
        }
    }

    return (
        <>
            <div className={styles.Properties_Container}>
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
                        {
                            (saved) ? <FontAwesomeIcon className={styles.icon_after_saved} icon={faCheck} /> : <p className={styles.index}>03</p>
                        }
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

                <form onSubmit={handleSubmit}>
                    <div className={styles.Properties_body}>

                        <h3>Ayurvedic Properties</h3>

                        <div className={styles.properties_div}>
                            <div >
                                <p className={styles.label}>Rasa<span style={{ color: "Red" }}>*</span></p>
                                <input className={styles.label_input} type='text' name='rasa' placeholder='Type Here...' />
                            </div>
                            <div>
                                <p className={styles.label}>Veerya<span style={{ color: "Red" }}>*</span></p>
                                <input className={styles.label_input} type='text' name='veerya' placeholder='Type Here...' />
                            </div>
                        </div>

                        <div className={styles.properties_div}>
                            <div >
                                <p className={styles.label}>Guna<span style={{ color: "Red" }}>*</span></p>
                                <input className={styles.label_input} type='text' name='guna' placeholder='Type Here...' />
                            </div>
                            <div>
                                <p className={styles.label}>Vipaka<span style={{ color: "Red" }}>*</span></p>
                                <input className={styles.label_input} type='text' name='vipaka' placeholder='Type Here...' />
                            </div>
                        </div>

                        <h3>Important Formulations</h3>

                        <div className={styles.formulation}>
                            {
                                !imgSelected ? (
                                    <label className={styles.image_div}>
                                        <FontAwesomeIcon icon={faImages} />
                                        Upload Image
                                        <input className={styles.image_input} type="file" accept="image/*" onChange={(e) => handleImageSelection(e, setImgSelected, setImage)} />
                                    </label>
                                ) : (
                                    <img className={styles.image_preview} src={URL.createObjectURL(image)} alt="Preview" />
                                )
                            }
                            <input className={styles.formulation_input} placeholder='Formulation' />
                        </div>

                        <div className={styles.formulation}>
                            {
                                !imgSelected2 ? (
                                    <label className={styles.image_div}>
                                        <FontAwesomeIcon icon={faImages} />
                                        Upload Image
                                        <input className={styles.image_input} type="file" accept="image/*" onChange={(e) => handleImageSelection(e, setImgSelected2, setImage2)} />
                                    </label>
                                ) : (
                                    <img className={styles.image_preview} src={URL.createObjectURL(image2)} alt="Preview" />
                                )
                            }
                            <input className={styles.formulation_input} placeholder='Formulation' />
                        </div>
                        <div className={styles.formulation}>
                            {
                                !imgSelected3 ? (
                                    <label className={styles.image_div}>
                                        <FontAwesomeIcon icon={faImages} />
                                        Upload Image
                                        <input className={styles.image_input} type="file" accept="image/*" onChange={(e) => handleImageSelection(e, setImgSelected3, setImage3)} />
                                    </label>
                                ) : (
                                    <img className={styles.image_preview} src={URL.createObjectURL(image3)} alt="Preview" />
                                )
                            }
                            <input className={styles.formulation_input} placeholder='Formulation' />
                        </div>

                        <label htmlFor="therapeutic_uses" ><h3>Therapeutic Uses</h3></label>
                        <input className={styles.therapeutic_uses} type="text" name="therapeutic_uses" placeholder='Add Uses' />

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

export default Properties;
