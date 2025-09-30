import { useSelector } from "react-redux";
import Contact from "../Contact/Contact";
import css from "./ContactList.module.css"

import { selectFilteredContacts } from "../../redux/contactsSlice";

const ContactList = () => {
  let contacts = useSelector(selectFilteredContacts);
  

  
  
  return (
    <div>
      <ul className={css.contactlist}>
        {contacts.map((contact) => (
          <Contact key={contact.id} contact={contact} />
        ))}
      </ul>
    </div>
  )
}

export default ContactList