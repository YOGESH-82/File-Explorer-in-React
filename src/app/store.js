import {configureStore} from '@reduxjs/toolkit'
import fileReducer from '../features/files/fileSlice'

export const store = configureStore({
    reducer : {files: fileReducer}
});