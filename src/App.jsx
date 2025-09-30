import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"

import ContactList from "./components/ContactList/ContactList"
import ContactsForm from "./components/ContactsForm/ContactsForm"
import SearchBox from "./components/SearchBox/SearchBox"

import { fetchContacts } from "./redux/contactsOps"

import { selectLoading,selectError } from "./redux/contactsSlice"


function App() {
  const dispatch = useDispatch()
  const isLoading = useSelector(selectLoading)
  const error = useSelector(selectError)

  useEffect(() => {
   dispatch(fetchContacts()) 
  },[dispatch])

  return (
    <>
      <ContactsForm />
      <SearchBox />
      {isLoading && !error && <b>Request in progress...</b>}
      <ContactList/>
    </>
  )
}

export default App
