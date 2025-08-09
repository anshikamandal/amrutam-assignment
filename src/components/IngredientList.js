import styles from "../cssFolder/Ingredient_List.module.css";
import { faPlus, faMagnifyingGlass, faDownload, faRotateRight } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useState } from "react";
import khuskhus from '../images/khuskhus.jpg';
import giloy from '../images/giloy.jpeg';
import raktachandan from '../images/raktachandan.jpg';
import swarnabhasma from '../images/swarnbhasma.jpg';

function IngredientList() {
  let [ingredients, updateIngredients] = useState([
    {
      name: "Khus Khus",
      description: "A versatile herb that enhances fertility and aids in treating insomnia. It has a calming effect and is often used for its sedative properties.",
      status: "Active",
      img: khuskhus
    },
    {
      name: "Rakta Chandan",
      description: "Also known as Red Sandalwood, this herb is prized for its skin-enhancing properties. It helps reduce inflammation and promotes clear skin.",
      status: "Active",
      img: raktachandan
    },
    {
      name: "Swarn Bhashm",
      description: "A metallic preparation in Ayurveda, believed to enhance stamina, strength, and overall vitality. It is used to rejuvenate and boost energy.",
      status: "Active",
      img: swarnabhasma
    },
    {
      name: "Giloy",
      description: "A powerful immunomodulator that boosts overall immunity. It also aids in digestion and helps combat chronic fever and stress.",
      status: "Active",
      img: giloy
    },
  ]);

  return (
    <>
      <div className={styles.Ingredient_List_Body}>
        <p className={styles.label}>Ingredients</p>

        <div className={styles.Ingredient_list_content}>

          <div className={styles.nav}>
            <div className={styles.nav_left}>
              <label htmlFor="search">Ingredients List</label>
              <div className={styles.search_bar}>
                <FontAwesomeIcon className={styles.magnifier} icon={faMagnifyingGlass} style={{ marginRight: "10px" }} />
                <input className={styles.input_search} type="String" name="search" placeholder="Search here" />
              </div>

              <FontAwesomeIcon className={styles.icon} icon={faPlus} />
            </div>

            <div className={styles.nav_right}>
              <FontAwesomeIcon className={styles.icon} icon={faDownload} />
              <FontAwesomeIcon className={styles.icon} icon={faRotateRight} />
            </div>
          </div>

          <div className={styles.list_box}>
            <div className={styles.list_schema}>
              <p>Ingredients</p>
              <p>Description</p>
              <p style={{ marginLeft: "310px" }}>Status</p>
            </div>
            <hr />
          </div>

          {ingredients.map((item, index) => {
            const desc = item.description.substring(0, 88);
            return (
              <div key={index} className={styles.item_div}>
                <input className={styles.checkbox} type="checkbox" />
                <img src={item.img} className={styles.img} alt="err" />
                <p className={styles.item_name}>{item.name}</p>
                <p className={styles.description}>{desc}...</p>
                <p className={styles.status}>{item.status}</p>
              </div>
            );
          })}

        </div>
      </div>
    </>
  );
}

export default IngredientList;
