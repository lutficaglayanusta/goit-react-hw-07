import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

axios.defaults.baseURL = "https://68dbcc0d445fdb39dc269efa.mockapi.io";

export const fetchContacts = createAsyncThunk('contacts/fetchAll', async (_,thunkAPI) => {
    try {
        const response = await axios.get("/contacts")
        return response.data
    } catch (error) {
        return thunkAPI.rejectWithValue(error.message)
    }
})
export const addContact = createAsyncThunk("contacts/addContact", async (text,thunkAPI) => {
    try {
        console.log(text)
        const response = await axios.post("/contacts",text)
        console.log(response)
        return response.data
    } catch (error) {
        return thunkAPI.rejectWithValue(error.message)
    }
});
export const deleteContact = createAsyncThunk("contacts/deleteContact", async(contactId, thunkAPI)=> {
    try {
        const response = await axios.delete(`/contacts/${contactId}`);
        return response.data
    } catch (error) {
        return thunkAPI.rejectWithValue(error.message)
    }
});