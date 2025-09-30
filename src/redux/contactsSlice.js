import { createSlice,createSelector } from "@reduxjs/toolkit";
import { fetchContacts, addContact, deleteContact } from "./contactsOps";
import { selectNameFilter } from "./filtersSlice";

export const slice = createSlice({
  name: "contact",
  initialState: {
    items: [],
    loading: false,
    error:null
  },

  extraReducers: builder => {
    builder.addCase(fetchContacts.pending, (state) => {
      state.loading = true
    })
    builder.addCase(fetchContacts.fulfilled, (state, action) => {
      state.loading = false
      state.error = null
      state.items = action.payload
    })
    builder.addCase(fetchContacts.rejected, (state, action) => {
      state.loading = false
      state.error = action.payload
    })
    builder.addCase(addContact.pending, (state) => {
      state.loading = true
    })
    builder.addCase(addContact.fulfilled, (state, action) => {
      state.loading = false
      state.error = null
      state.items.push(action.payload)
    })
    builder.addCase(addContact.rejected, (state, action) => {
      state.loading = false
      state.error = action.payload
    })
    builder.addCase(deleteContact.pending, state => {
      state.loading = true
    })
    builder.addCase(deleteContact.fulfilled, (state, action) => {
      state.loading = false
      state.error = null
      const index = state.items.indexOf(action.payload)
      state.items.splice(index,1)
    })
    builder.addCase(deleteContact.rejected, (state, action) => {
      state.loading = false
      state.error =  action.payload
    })
  }
});

export const selectContacts = (state) => state.contacts.items;

export const selectLoading = state => state.contacts.loading

export const selectError = state => state.contacts.error

export const selectFilteredContacts = createSelector(
  [selectContacts, selectNameFilter],
  (contacts, nameFilter) =>
    contacts.filter((contact) =>
      contact.name.toLowerCase().includes(nameFilter.toLowerCase())
    )
);

export default slice.reducer;
