import { useDispatch } from "react-redux";
import { deleteContact } from "../../redux/contactsOps";

const Contact = ({ contact }) => {
  const dispatch = useDispatch();

  return (
    <>
      <li>
        <div>
          <p>{contact.name}</p>
          <p>{contact.number}</p>
        </div>

        <button onClick={()=> dispatch(deleteContact(contact.id))}>
          Delete
        </button>
      </li>
    </>
  );
};

export default Contact;