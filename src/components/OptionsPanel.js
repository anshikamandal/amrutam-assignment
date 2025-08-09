import styles from "../cssFolder/optionPanel.module.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronRight, faChevronDown } from '@fortawesome/free-solid-svg-icons';
import {
  faChartPie, faUserDoctor, faUserInjured, faCalendarCheck,
  faStethoscope, faLeaf, faList, faPlusSquare, faTags,
  faCommentDots, faShareNodes, faSliders, faWallet, faRotateLeft
} from '@fortawesome/free-solid-svg-icons';
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function OptionsPanel() {
  const navigate = useNavigate();

  const [click_sub_item, set_click_sub_item] = useState([
    { name: "Ingredients List", clicked: false, icon: faList, path: "ingredient-list" },
    { name: "Add Ingredients", clicked: false, icon: faPlusSquare, path: "add-ingredients" }
  ]);

  const [ingredients_list_clicked, set_ingredients_list_clicked] = useState(false);

  function updateClickSubItem(subItem) {
    const array = click_sub_item.map((i) => {
      return i.name === subItem.name ? { ...i, clicked: true } : { ...i, clicked: false };
    });
    set_click_sub_item(array);
    navigate(`/${subItem.path}`);
  }

  const sidebarItems = [
    { name: "Dashboard", icon: faChartPie },
    { name: "Doctor", icon: faUserDoctor },
    { name: "Patients", icon: faUserInjured },
    { name: "Appointment", icon: faCalendarCheck },
    { name: "Specialties", icon: faStethoscope },
    { name: "Ingredients", icon: faLeaf },
    { name: "Coupons", icon: faTags },
    { name: "Concerns", icon: faCommentDots },
    { name: "Referral", icon: faShareNodes },
    { name: "Customizations", icon: faSliders },
    { name: "Wallet", icon: faWallet },
    { name: "Refund", icon: faRotateLeft },
  ];

  return (
    <div className={styles.body}>
      {sidebarItems.map((item) => (
        <div key={item.name}>
          <div
            className={`${styles.list_div} ${
              ingredients_list_clicked && item.name === 'Ingredients' ? styles.ingredients_list_active : ''
            }`}
            onClick={() => {
              if (item.name === 'Ingredients') {
                set_ingredients_list_clicked(!ingredients_list_clicked);
              }
            }}
          >
            <div className={styles.list_items}>
              <FontAwesomeIcon icon={item.icon} />
              <p style={{ marginLeft: '15px' }}>{item.name}</p>
            </div>
            <div>
              {ingredients_list_clicked && item.name === 'Ingredients' ? (
                <FontAwesomeIcon className={styles.arrow} icon={faChevronDown} style={{ marginLeft: '10px' }} />
              ) : (
                <FontAwesomeIcon className={styles.arrow} icon={faChevronRight} style={{ marginLeft: '10px' }} />
              )}
            </div>
          </div>

          {/* Render sub items if 'Ingredients' is clicked */}
          {ingredients_list_clicked && item.name === "Ingredients" && (
            click_sub_item.map((subItem) => (
              <div
                className={`${styles.sub_list_items} ${subItem.clicked ? styles.sub_item_clicked : ''}`}
                key={subItem.name}
                onClick={() => updateClickSubItem(subItem)}
              >
                <FontAwesomeIcon icon={subItem.icon} />
                <p style={{ marginLeft: '13px' }}>{subItem.name}</p>
              </div>
            ))
          )}
        </div>
      ))}
    </div>
  );
}

export default OptionsPanel;
