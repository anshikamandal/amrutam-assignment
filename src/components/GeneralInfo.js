import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAngleRight, faCheck } from '@fortawesome/free-solid-svg-icons';
import { useNavigate } from "react-router-dom";
import { useState } from 'react';
import styles from "../cssFolder/generalInfo.module.css";

function GeneralInfo() {
    const [imgSelected, setImgSelected] = useState(false);
    const [image, setImage] = useState(null);
    const [saved, setSaved] = useState(false);
    const [prop, setprop] = useState({});
    const navigate = useNavigate();

    function handleSubmit(e) {
        e.preventDefault();
        setSaved(true);
        alert("General Information Submitted");

        const form = e.target;
        const data = {
            ingredient_name: form.ingredient.value,
            scientific_name: form.scientific_name.value,
            sanskrit_name: form.sanskrit_name.value,
            description: form.description.value,
            image: image
        };
        setprop(data);
    }

    function nextHandeler() {
        if (saved) {
            navigate('/add-ingredients/benifits', { state: prop });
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
                        {
                            saved
                                ? <FontAwesomeIcon className={styles.icon_after_saved} icon={faCheck} />
                                : <p className={styles.index}>01</p>
                        }
                        <p>General Information</p>
                    </div>
                    <hr />
                    <div className={styles.child_completion_level}>
                        <p className={styles.index}>02</p>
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

                <form onSubmit={handleSubmit}>
                    <div className={styles.General_info_body}>
                        <h4>General Information</h4>
                        <div className={styles.names_entry_div}>
                            <div>
                                <label className={styles.input_label} htmlFor="ingredient">
                                    Ingredient Name <span style={{ color: 'red' }}>*</span>
                                </label>
                                <input className={styles.input_names} type="text" name="ingredient" placeholder="Ingredient Name"  />
                            </div>
                            <div>
                                <label className={styles.input_label} htmlFor="scientific_name">
                                    Scientific Name <span style={{ color: 'red' }}>*</span>
                                </label>
                                <input className={styles.input_names} type="text" name="scientific_name" placeholder="Scientific Name"  />
                            </div>
                            <div>
                                <label className={styles.input_label} htmlFor="sanskrit_name">
                                    Sanskrit Name <span style={{ color: 'red' }}>*</span>
                                </label>
                                <input className={styles.input_names} type="text" name="sanskrit_name" placeholder="Sanskrit Name"  />
                            </div>
                        </div>

                        <div className={styles.description}>
                            <label className={styles.desc_label} htmlFor="description">
                                Description <span style={{ color: 'red' }}>*</span>
                            </label>
                            <input className={styles.input_desc} type="text" name="description" placeholder="Description"  />
                        </div>

                        {
                            !imgSelected ? (
                                <label className={styles.image_div}>
                                    Upload Image
                                    <input className={styles.image_input} type="file" accept="image/*" onChange={handleImageSelection}  />
                                </label>
                            ) : (
                                <img className={styles.image_div} src={URL.createObjectURL(image)} alt="Preview" />
                            )
                        }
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

export default GeneralInfo;
